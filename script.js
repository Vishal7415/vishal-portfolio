(function(){
  const body = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const YEAR_EL = document.getElementById('year');

  const stored = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (stored === 'light' || (!stored && prefersLight)) body.classList.add('light');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('light');
      localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
      toggleBtn.textContent = body.classList.contains('light') ? '☀️' : '🌙';
    });
    toggleBtn.textContent = body.classList.contains('light') ? '☀️' : '🌙';
  }

  if (YEAR_EL) YEAR_EL.textContent = new Date().getFullYear();
})();
