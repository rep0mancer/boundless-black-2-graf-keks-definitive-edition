(() => {
  const target = Date.parse(document.querySelector('#update-target').dateTime);
  const status = document.querySelector('#update-status');
  const clock = document.querySelector('#update-clock');

  function render() {
    const remaining = target - Date.now();
    status.hidden = false;
    if (remaining <= 0) {
      status.textContent = 'Check back for the 3D background fixes.';
      return;
    }
    const seconds = Math.ceil(remaining / 1000);
    clock.textContent = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
      .map(value => String(value).padStart(2, '0')).join(':');
    setTimeout(render, remaining % 1000 || 1000);
  }
  render();
})();
