/* ==========================================================================
   OFFICIAL PERSONAL WEBSITE OF PROFESSOR AHMED FARAG - Book Detail JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- LANGUAGE SWITCHER ---
  const langSwitchBtn = document.getElementById('lang-switch');
  const htmlNode = document.documentElement;

  // Initialize Language
  let currentLang = localStorage.getItem('site-lang') || 'en';
  setLanguage(currentLang);

  langSwitchBtn.addEventListener('click', () => {
    currentLang = (currentLang === 'en') ? 'ar' : 'en';
    setLanguage(currentLang);
  });

  function setLanguage(lang) {
    htmlNode.setAttribute('lang', lang);
    localStorage.setItem('site-lang', lang);
  }


  // --- THEME TOGGLE (DARK / LIGHT MODE) ---
  const themeSwitchBtn = document.getElementById('theme-switch');
  const themeIcon = themeSwitchBtn.querySelector('i');

  // Initialize Theme
  let currentTheme = localStorage.getItem('site-theme') || 'light';
  setTheme(currentTheme);

  themeSwitchBtn.addEventListener('click', () => {
    currentTheme = (currentTheme === 'light') ? 'dark' : 'light';
    setTheme(currentTheme);
  });

  function setTheme(theme) {
    if (theme === 'dark') {
      htmlNode.setAttribute('data-theme', 'dark');
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      htmlNode.removeAttribute('data-theme');
      themeIcon.className = 'fa-solid fa-moon';
    }
    localStorage.setItem('site-theme', theme);
  }


  // --- DYNAMIC BOOK DISPLAY ---
  const urlParams = new URLSearchParams(window.location.search);
  const selectedBook = urlParams.get('book');

  const coloproctologyBlock = document.getElementById('book-coloproctology');
  const methodologyBlock = document.getElementById('book-methodology');

  if (selectedBook === 'methodology') {
    if (coloproctologyBlock) coloproctologyBlock.style.display = 'none';
    if (methodologyBlock) methodologyBlock.style.display = 'grid';
  } else {
    // Default to coloproctology if parameter is missing or other
    if (coloproctologyBlock) coloproctologyBlock.style.display = 'grid';
    if (methodologyBlock) methodologyBlock.style.display = 'none';
  }

});
