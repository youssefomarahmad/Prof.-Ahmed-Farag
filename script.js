/* ==========================================================================
   OFFICIAL PERSONAL WEBSITE OF PROFESSOR AHMED FARAG - Main JavaScript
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


  // --- SCROLL PROGRESS & SCROLL-TO-TOP BUTTON ---
  const scrollProgress = document.getElementById('scroll-progress');
  const btnScrollTop = document.getElementById('btn-scroll-top');

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Scroll progress bar width
    if (height > 0) {
      const scrolledPercent = (windowScroll / height) * 100;
      scrollProgress.style.width = scrolledPercent + '%';
    } else {
      scrollProgress.style.width = '0%';
    }

    // Scroll to top button visibility
    if (windowScroll > 300) {
      btnScrollTop.classList.add('show');
    } else {
      btnScrollTop.classList.remove('show');
    }
  });

  btnScrollTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  // --- MOBILE NAVIGATION MENU ---
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.style.display = (navMenu.style.display === 'flex') ? 'none' : 'flex';
      if (navMenu.style.display === 'flex') {
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '80px';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.backgroundColor = 'var(--bg-card)';
        navMenu.style.padding = '20px';
        navMenu.style.borderBottom = '1px solid var(--border)';
      }
    });
    
    // Close menu when clicking nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.style.display = 'none';
        }
      });
    });
  }


  // --- REVEAL ON SCROLL ANIMATION ---
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });


  // --- METRICS / COUNTERS ANIMATION ---
  const metrics = document.querySelectorAll('.metric-number');
  let metricsAnimated = false;

  const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !metricsAnimated) {
        animateMetrics();
        metricsAnimated = true;
      }
    });
  }, { threshold: 0.5 });

  const metricsGrid = document.querySelector('.metrics-grid');
  if (metricsGrid) {
    metricsObserver.observe(metricsGrid);
  }

  function animateMetrics() {
    metrics.forEach(metric => {
      const target = +metric.getAttribute('data-count');
      const duration = 2000; // 2 seconds
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;

      const timer = setInterval(() => {
        current += 1;
        metric.textContent = current;
        if (current >= target) {
          metric.textContent = target; // Ensure exact final value
          clearInterval(timer);
        }
      }, stepTime);
    });
  }


  // --- PUBLICATIONS SEARCH & FILTER ---
  const searchInput = document.getElementById('pub-search');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const pubItems = document.querySelectorAll('.publication-item');

  if (searchInput && filterTabs.length > 0) {
    searchInput.addEventListener('input', filterPublications);

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        filterPublications();
      });
    });
  }

  function filterPublications() {
    const query = searchInput.value.toLowerCase().trim();
    const activeTab = document.querySelector('.filter-tab.active');
    const selectedCategory = activeTab ? activeTab.getAttribute('data-filter') : 'all';

    pubItems.forEach(item => {
      const title = item.querySelector('.pub-title').textContent.toLowerCase();
      const authors = item.querySelector('.pub-authors').textContent.toLowerCase();
      const journal = item.querySelector('.pub-journal').textContent.toLowerCase();
      const category = item.getAttribute('data-category');

      const matchesSearch = title.includes(query) || authors.includes(query) || journal.includes(query);
      const matchesCategory = (selectedCategory === 'all') || (category === selectedCategory);

      if (matchesSearch && matchesCategory) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }


  // --- PUBLICATION ABSTRACT TOGGLE ---
  const toggleAbstractBtns = document.querySelectorAll('.toggle-abstract-btn');
  toggleAbstractBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const pubItem = e.target.closest('.publication-item');
      const abstractBlock = pubItem.querySelector('.pub-abstract');
      abstractBlock.classList.toggle('show');
      
      const isShowing = abstractBlock.classList.contains('show');
      const enText = isShowing ? 'Hide Abstract' : 'Show Abstract';
      const arText = isShowing ? 'إخفاء الملخص' : 'عرض الملخص';
      
      btn.innerHTML = `<i class="fa-solid fa-file-text"></i> <span class="lang-en">${enText}</span><span class="lang-ar">${arText}</span>`;
    });
  });


  // --- FAQ ACCORDION ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      // Close other open questions
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = '0';
        }
      });

      item.classList.toggle('active');
      const answer = item.querySelector('.faq-answer');
      if (item.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = '0';
      }
    });
  });


  // --- IMAGE LIGHTBOX ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-img');
        const imgCaption = item.getAttribute('data-caption');
        
        lightboxImg.src = imgSrc;
        lightboxCaption.textContent = imgCaption;
        lightbox.classList.add('show');
      });
    });

    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('show');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lightboxClose) {
        lightbox.classList.remove('show');
      }
    });
  }


  // --- CONTACT FORM MOCK SUBMIT ---
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const content = document.getElementById('form-content').value.trim();

      if (!name || !email || !subject || !content) {
        showFeedback('error', 'All fields are required. / جميع الحقول مطلوبة.');
        return;
      }

      // Mock success response
      showFeedback('success', 'Thank you! Your academic inquiry has been sent successfully. / تم إرسال رسالتكم العلمية بنجاح. شكراً لك.');
      contactForm.reset();
    });

    function showFeedback(type, message) {
      formFeedback.className = `form-feedback ${type}`;
      formFeedback.textContent = message;
      formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
      setTimeout(() => {
        formFeedback.style.display = 'none';
      }, 5000);
    }
  }

});
