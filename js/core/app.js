const ME = window.ME || {};
ME.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    ME.router.init();
  },
  applyTheme() {
    let t = ME.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = ME.storage.getSettings(); s.theme = theme; ME.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    ME.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for Meditate' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    ME.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    ME.utils.toast('Sample data loaded', 'success');
    ME.router.navigate('dashboard');
  }
};
window.ME = ME;
