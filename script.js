// Menu mobile
const btnMobile = document.getElementById('btn-mobile');
const nav = document.getElementById('nav');

function toggleMenu() {
  const active = nav.classList.toggle('active');
  btnMobile.setAttribute('aria-expanded', String(active));
  btnMobile.setAttribute('aria-label', active ? 'Fechar menu' : 'Abrir menu');
}

btnMobile.addEventListener('click', toggleMenu);

// Fecha o menu ao escolher um item ou apertar Esc
nav.addEventListener('click', (event) => {
  if (event.target.closest('.menu a') && nav.classList.contains('active')) {
    toggleMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('active')) {
    toggleMenu();
    btnMobile.focus();
  }
});

// Tema claro e escuro
const themeToggle = document.getElementById('theme-toggle');

function reflectTheme() {
  const isLight = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute(
    'aria-label',
    isLight ? 'Alternar para o tema escuro' : 'Alternar para o tema claro'
  );
}

themeToggle.addEventListener('click', () => {
  const next =
    document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch (e) {
    /* localStorage indisponível: o tema vale só nesta visita */
  }
  reflectTheme();
});

reflectTheme();
