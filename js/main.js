document.addEventListener('DOMContentLoaded', () => {
  ME.router.register('dashboard', el => ME.modules.dashboard.render(el));
  ME.router.register('items', el => ME.modules.items.render(el));
  ME.router.register('logs', el => ME.modules.logs.render(el));
  ME.router.register('settings', el => ME.modules.settings.render(el));
  ME.app.init();
});
