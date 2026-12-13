const release = {
  sourceSize: 536870912,
  targetSize: 536870912,
  sourceCrc: 0xedd59d15,
  targetCrc: 0x7374b69c,
  patchSha: '0347045f0062189df027b7f39ac77c100cc0f408d3a2de1fc1b69d69bab0209e',
};
const blockSize = 4 * 1024 * 1024;
const outputPrefix = 'bb2-definitive-output-';
const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit++) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  return value;
});

let currentJob;
function updateCrc(state, bytes) {
  for (let index = 0; index < bytes.length; index++) {
    state = (state >>> 8) ^ crcTable[(state ^ bytes[index]) & 255];
  }
  return state;
}
const finishCrc = (state) => (state ^ 0xffffffff) >>> 0;
const hex = (value) => value.toString(16).padStart(8, '0').toUpperCase();
const nextTurn = () => new Promise((resolve) => setTimeout(resolve, 0));
function progress(phase, completed, total) {
  postMessage({ kind: 'progress', phase, percent: Math.floor(completed / total * 100) });
}

async function checkRom(file, signal) {
  if (file.size !== release.sourceSize) {
    throw new Error('Wrong file size. Select the clean English Boundless Black 2 v1.1.0 .nds file (512 MiB).');
  }
  let state = 0xffffffff;
  for (let start = 0; start < file.size; start += blockSize) {
    signal.throwIfAborted();
    const bytes = new Uint8Array(await file.slice(start, start + blockSize).arrayBuffer());
    state = updateCrc(state, bytes);
    progress('Checking source ROM', start + bytes.length, file.size);
  }
  const crc = finishCrc(state);
  if (crc === release.targetCrc) throw new Error('This ROM already has the Definitive patch. Select the clean English v1.1.0 ROM.');
  if ([0xca26ce43, 0xe068889c, 0x84807d08, 0x4c233ccd, 0x4b6f09c4, 0x67dc8c0c, 0xac6506fc, 0xad3c1924, 0xaf686e89, 0x477667dd, 0x791b5bd5, 0xe33976a5, 0xa946d64b, 0x2b939a50, 0x1a050d6d, 0x9be12de0, 0xcd915e8e, 0x5e71d0df, 0x8439c6f9, 0x38a81322].includes(crc)) throw new Error('This is an earlier Definitive Edition. Select the clean English v1.1.0 ROM to build the updated edition.');
  if (crc === 0x244b8704) throw new Error('You selected Boundless Black 2 v1.0.10. Use the original patcher below to create a clean English v1.1.0 ROM first.');
  if (crc === 0x362b6cc1) throw new Error('You selected Boundless Black 2 v1.0.9. Use the original patcher below to create a clean English v1.1.0 ROM first.');
  if (crc !== release.sourceCrc) {
    throw new Error(`Wrong source ROM (CRC32 ${hex(crc)}). Use clean English Boundless Black 2 v1.1.0 (CRC32 ${hex(release.sourceCrc)}).`);
  }
}

async function fetchPatch(signal) {
  const url = new URL('./assets/definitive-v1.1.0.5.bps', self.location.href);
  url.searchParams.set('v', release.patchSha.slice(0, 12));
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('The Definitive patch could not be downloaded. Try again.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const digest = Array.from(hash, (byte) => byte.toString(16).padStart(2, '0')).join('');
  if (digest !== release.patchSha) throw new Error('The downloaded patch failed its SHA-256 integrity check.');
  return bytes;
}

function decodePatch(patch) {
  const footer = patch.length - 12;
  const view = new DataView(patch.buffer, patch.byteOffset, patch.byteLength);
  if (footer < 4 || view.getUint32(0) !== 0x42505331) throw new Error('Invalid BPS header.');
  if (view.getUint32(footer, true) !== release.sourceCrc || view.getUint32(footer + 4, true) !== release.targetCrc ||
      view.getUint32(footer + 8, true) !== finishCrc(updateCrc(0xffffffff, patch.subarray(0, -4)))) {
    throw new Error('The BPS checksum does not match this release.');
  }
  let cursor = 4;
  function readNumber() {
    let value = 0;
    for (let unit = 1; cursor < footer && unit <= 128 ** 6; unit *= 128) {
      const digit = patch[cursor++];
      value += (digit & 127) * unit;
      if (digit & 128) return value;
      value += unit * 128;
    }
    throw new Error('Invalid BPS number.');
  }
  const sourceSize = readNumber();
  const targetSize = readNumber();
  const metadataLength = readNumber();
  cursor += metadataLength;
  if (sourceSize !== release.sourceSize || targetSize !== release.targetSize || cursor > footer) {
    throw new Error('The BPS ROM sizes do not match this release.');
  }
  return {
    get done() { return cursor === footer; },
    readNumber,
    readBytes(length) {
      if (cursor + length > footer) throw new Error('Truncated BPS data.');
      const bytes = patch.subarray(cursor, cursor + length);
      cursor += length;
      return bytes;
    },
  };
}

class TemporaryFileError extends Error {}

function memoryOutput() {
  const chunks = [];
  return {
    mode: 'memory',
    async write(bytes) { chunks.push(bytes.slice()); },
    async finish() { return new Blob(chunks, { type: 'application/octet-stream' }); },
    async abort() { chunks.length = 0; },
  };
}

async function createOutput() {
  let root, name;
  try {
    root = await navigator.storage.getDirectory();
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    if (root.keys) {
      for await (const key of root.keys()) {
        if (key.startsWith(outputPrefix) && Number(key.slice(outputPrefix.length).split('-')[0]) < cutoff) {
          await root.removeEntry(key).catch(() => {});
        }
      }
    }
    name = `${outputPrefix}${Date.now()}-${crypto.randomUUID()}.nds`;
    const entry = await root.getFileHandle(name, { create: true });
    const access = await entry.createSyncAccessHandle();
    let closed = false;
    function close() {
      if (!closed) {
        closed = true;
        access.close();
      }
    }
    return {
      mode: 'storage',
      async write(bytes, offset) {
        let written;
        try {
          written = access.write(bytes, { at: offset });
        } catch (cause) {
          throw new TemporaryFileError('Could not write the temporary ROM.', { cause });
        }
        if (written !== bytes.length) throw new TemporaryFileError('The temporary ROM write was incomplete.');
      },
      async finish() {
        try {
          close();
          return await entry.getFile();
        } catch (cause) {
          throw new TemporaryFileError('Could not finish the temporary ROM.', { cause });
        }
      },
      async abort() {
        try { close(); } catch { /* The failed handle may already be closed. */ }
        await root.removeEntry(name).catch(() => {});
      },
    };
  } catch {
    if (root && name) await root.removeEntry(name).catch(() => {});
    return memoryOutput();
  }
}

async function applyPatch(source, patch, output, signal) {
  const actions = decodePatch(patch);
  const buffer = new Uint8Array(blockSize);
  const cache = new Map();
  let written = 0;
  let head = 0;
  let relative = 0;
  let state = 0xffffffff;

  async function flush() {
    signal.throwIfAborted();
    const data = buffer.subarray(0, head);
    state = updateCrc(state, data);
    await output.write(data, written);
    written += head;
    head = 0;
    progress('Applying Definitive patch', written, release.targetSize);
    await nextTurn();
  }

  async function append(data) {
    let offset = 0;
    while (offset < data.length) {
      const length = Math.min(buffer.length - head, data.length - offset);
      buffer.set(data.subarray(offset, offset + length), head);
      head += length;
      offset += length;
      if (head === buffer.length) await flush();
    }
  }

  async function copyFromSource(start, length) {
    if (start < 0 || start + length > source.size) throw new Error('Invalid BPS source range.');
    while (length) {
      const block = Math.floor(start / blockSize) * blockSize;
      let data = cache.get(block);
      if (data) {
        cache.delete(block);
      } else {
        signal.throwIfAborted();
        data = new Uint8Array(await source.slice(block, block + blockSize).arrayBuffer());
        if (cache.size === 3) cache.delete(cache.keys().next().value);
      }
      cache.set(block, data);
      const offset = start - block;
      const count = Math.min(length, data.length - offset);
      await append(data.subarray(offset, offset + count));
      start += count;
      length -= count;
    }
  }

  while (!actions.done) {
    signal.throwIfAborted();
    const command = actions.readNumber();
    const size = Math.floor(command / 4) + 1;
    const position = written + head;
    if (position + size > release.targetSize) throw new Error('Invalid BPS output range.');
    switch (command % 4) {
      case 0: await copyFromSource(position, size); break;
      case 1: await append(actions.readBytes(size)); break;
      case 2: {
        const link = actions.readNumber();
        relative += (link % 2 ? -1 : 1) * Math.floor(link / 2);
        await copyFromSource(relative, size);
        relative += size;
        break;
      }
      default: throw new Error('Unexpected BPS action in this release.');
    }
  }
  if (head) await flush();
  signal.throwIfAborted();
  if (written !== release.targetSize || finishCrc(state) !== release.targetCrc) {
    throw new Error('The patched ROM failed its CRC32 check. No download was generated.');
  }
}

async function buildDownload(source, patch, signal) {
  let output = await createOutput();
  for (;;) {
    try {
      await applyPatch(source, patch, output, signal);
      const file = await output.finish();
      signal.throwIfAborted();
      if (file.size !== release.targetSize) throw new Error('The generated download has the wrong size.');
      return { file, mode: output.mode };
    } catch (error) {
      await output.abort();
      signal.throwIfAborted();
      if (output.mode !== 'storage' || !(error instanceof TemporaryFileError)) throw error;
      // WebKit can grant a file handle and run out of writable space midway through the ROM.
      postMessage({ kind: 'status', text: 'Temporary storage is unavailable. Reapplying the verified patch in memory…' });
      output = memoryOutput();
    }
  }
}

self.onmessage = async ({ data }) => {
  if (data.kind === 'cancel') {
    currentJob?.abort();
    return;
  }
  if (data.kind !== 'patch' || currentJob) return;
  currentJob = new AbortController();
  const { signal } = currentJob;
  try {
    await checkRom(data.file, signal);
    postMessage({ kind: 'status', text: 'Source CRC32 verified. Downloading the Definitive patch…' });
    const patch = await fetchPatch(signal);
    const { file, mode } = await buildDownload(data.file, patch, signal);
    postMessage({ kind: 'ready', file, mode, crc32: hex(release.targetCrc) });
  } catch (error) {
    postMessage({ kind: signal.aborted ? 'cancelled' : 'error', text: error.message });
  } finally {
    currentJob = undefined;
  }
};
