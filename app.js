const input = document.querySelector('#rom-file');
const drop = document.querySelector('#drop-zone');
const status = document.querySelector('#status');
const progress = document.querySelector('#progress');
const download = document.querySelector('#download');
const cancel = document.querySelector('#cancel');

let worker;
let busy = false;
let downloadUrl;

function showStatus(text, tone) {
  status.textContent = text;
  status.toggleAttribute('data-error', tone === 'error');
  status.toggleAttribute('data-success', tone === 'success');
}

function endJob() {
  busy = false;
  input.disabled = false;
  input.value = '';
  drop.removeAttribute('data-busy');
  cancel.hidden = true;
  cancel.disabled = false;
  progress.hidden = true;
}

function startJob(file) {
  if (!file || busy) return;
  if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  downloadUrl = undefined;
  download.hidden = true;
  download.removeAttribute('href');
  busy = true;
  input.disabled = true;
  drop.toggleAttribute('data-busy', true);
  cancel.hidden = false;
  progress.value = 0;
  progress.hidden = false;
  showStatus('Checking source ROM…');

  try {
    if (!worker) {
      const workerUrl = new URL('./patch-worker.js', import.meta.url);
      workerUrl.search = new URL(import.meta.url).search;
      worker = new Worker(workerUrl, { type: 'module' });
    }
    worker.onmessage = ({ data }) => {
      switch (data.kind) {
        case 'progress':
          showStatus(`${data.phase}… ${data.percent}%`);
          progress.value = data.percent;
          break;
        case 'status':
          showStatus(data.text);
          progress.removeAttribute('value');
          break;
        case 'ready': {
          endJob();
          // Storage-backed .nds files can arrive without a MIME type. Keep
          // the suggested name and the underlying file metadata consistent.
          const rom = new File([data.file], 'Boundless Black 2 - Background_Border_33 Definitive Edition.nds', {
            type: 'application/octet-stream',
          });
          downloadUrl = URL.createObjectURL(rom);
          download.href = downloadUrl;
          download.download = rom.name;
          download.hidden = false;
          showStatus(`Patch complete. Output CRC32 ${data.crc32} verified.`, 'success');
          download.focus();
          break;
        }
        case 'cancelled':
          endJob();
          showStatus('Cancelled. Choose a ROM to try again.');
          break;
        case 'error':
          endJob();
          showStatus(data.text, 'error');
          break;
      }
    };
    worker.onerror = () => {
      endJob();
      worker.terminate();
      worker = undefined;
      showStatus('The patching worker could not run. Reload the page or try a desktop browser.', 'error');
    };
    worker.postMessage({ kind: 'patch', file });
  } catch {
    endJob();
    showStatus('This browser could not start the patcher. Open the hosted page in a current browser.', 'error');
  }
}

input.addEventListener('change', () => startJob(input.files[0]));
cancel.addEventListener('click', () => {
  cancel.disabled = true;
  showStatus('Cancelling…');
  worker?.postMessage({ kind: 'cancel' });
});
for (const event of ['dragenter', 'dragover']) {
  drop.addEventListener(event, (e) => {
    e.preventDefault();
    if (!busy) drop.toggleAttribute('data-active', true);
  });
}
drop.addEventListener('dragleave', (e) => {
  if (!drop.contains(e.relatedTarget)) drop.removeAttribute('data-active');
});
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  drop.removeAttribute('data-active');
  startJob(e.dataTransfer.files[0]);
});
