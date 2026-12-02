/**
 * E-MENTOR - Onlayn ta'lim platformasi (2-amaliy)
 * Asosiy interaktiv JavaScript moduli
 * Mavzu almashinuvi, taymer, jonli filtrlar, saralash, modallar, akkordeon va bildirishnomalar
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initCountdownTimer();
  initStickyHeader();
  initMobileDrawer();
  initCourseFilters();
  initFAQAccordion();
  initSyllabusAccordion();
  initModals();
  initLegalModals();
  initForms();
  initCatalogSearch();
  initBackToTop();
});

/* ==========================================================================
   1. Theme Toggle (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (!themeToggleBtn) return;

  const savedTheme = localStorage.getItem('e-mentor-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  setTheme(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    showToast(`Mavzu o'zgartirildi: ${newTheme === 'dark' ? 'Tungi rejim 🌙' : 'Kunduzgi rejim ☀️'}`);
  });

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('e-mentor-theme', theme);
    themeToggleBtn.innerHTML = theme === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  }
}

/* ==========================================================================
   2. Promotional Flash Sale Countdown Timer (7h 40m)
   ========================================================================== */
function initCountdownTimer() {
  const hoursEl = document.getElementById('timerHours');
  const minsEl = document.getElementById('timerMins');
  const secsEl = document.getElementById('timerSecs');

  if (!hoursEl || !minsEl || !secsEl) return;

  // 7 soat 40 daqiqa (27600 soniya)
  let totalSeconds = 7 * 3600 + 40 * 60;

  function updateTimer() {
    if (totalSeconds <= 0) {
      totalSeconds = 24 * 3600;
    }

    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');

    totalSeconds--;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   3. Sticky Navbar with Blur
   ========================================================================== */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  const stickyBar = document.getElementById('stickyEnrollBar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    if (stickyBar) {
      if (window.scrollY > 500) {
        stickyBar.classList.add('active');
      } else {
        stickyBar.classList.remove('active');
      }
    }
  });
}

/* ==========================================================================
   4. Mobile Navigation Drawer
   ========================================================================== */
function initMobileDrawer() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (!hamburgerBtn || !mobileDrawer) return;

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    hamburgerBtn.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  const mobileLinks = mobileDrawer.querySelectorAll('a, button[data-open-modal]');
  mobileLinks.forEach(el => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      hamburgerBtn.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   5. Interactive Course Category Filters (index.html)
   ========================================================================== */
function initCourseFilters() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const courseCards = document.querySelectorAll('[data-category]');

  if (!filterBtns.length || !courseCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      courseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. FAQ Accordion
   ========================================================================== */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   7. Syllabus Accordion (Course Page)
   ========================================================================== */
function initSyllabusAccordion() {
  const syllabusItems = document.querySelectorAll('.syllabus-item');
  if (!syllabusItems.length) return;

  syllabusItems.forEach(item => {
    const header = item.querySelector('.syllabus-header');
    header?.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });
}

/* ==========================================================================
   8. Modal Dialog Management
   ========================================================================== */
function initModals() {
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const modalOverlay = document.getElementById('enrollModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalCourseNameInput = document.getElementById('modalCourseName');

  if (!modalOverlay) return;

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const courseName = btn.getAttribute('data-course-title') || 'Tanlangan kurs';
      if (modalCourseNameInput) {
        modalCourseNameInput.value = courseName;
      }
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn?.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   8b. Legal / Policy Info Modals & Fallback Dead Link Guard
   ========================================================================== */
function initLegalModals() {
  const legalContents = {
    privacy: {
      title: 'Maxfiylik siyosati',
      body: 'E-Mentor ta’lim platformasi foydalanuvchilarning shaxsiy ma’lumotlarini (ism, telefon raqami va elektron pochta) O‘zbekiston Respublikasining «Shaxsga doir ma’lumotlar to‘g‘risida»gi qonuniga muvofiq himoya qiladi. Ma’lumotlar faqat kursga yozilish, maslahat berish va ta’lim jarayonini tashkil etish uchun ishlatiladi hamda uchinchi shaxslarga berilmaydi.'
    },
    terms: {
      title: 'Foydalanuvchi kelishuvi',
      body: 'Ushbu platformadan foydalanish orqali siz E-Mentor o‘quv materiallari, video darsliklari va amaliy topshiriqlaridan shaxsiy ta’lim maqsadlarida foydalanishga rozilik bildirasiz. Barcha o‘quv materiallari mualliflik huquqi bilan himoyalangan. Rasmiy shartnoma va muddatli to‘lov shartlari menejer bilan tasdiqlanganidan so‘ng kuchga kiradi.'
    }
  };

  const legalLinks = document.querySelectorAll('[data-legal]');
  if (legalLinks.length) {
    let legalOverlay = document.getElementById('legalInfoModal');
    if (!legalOverlay) {
      legalOverlay = document.createElement('div');
      legalOverlay.id = 'legalInfoModal';
      legalOverlay.className = 'modal-overlay';
      legalOverlay.innerHTML = `
        <div class="modal-card">
          <button class="modal-close-btn" id="legalCloseBtn" aria-label="Oynani yopish">✕</button>
          <h3 class="form-title" id="legalModalTitle" style="margin-top: 10px;"></h3>
          <p id="legalModalBody" style="color: var(--text-secondary); line-height: 1.7; margin: 16px 0 24px;"></p>
          <button type="button" class="btn btn-primary" id="legalConfirmBtn" style="width: 100%;">Tushunarli</button>
        </div>
      `;
      document.body.appendChild(legalOverlay);
    }

    const titleEl = legalOverlay.querySelector('#legalModalTitle');
    const bodyEl = legalOverlay.querySelector('#legalModalBody');
    const closeLegalModal = () => {
      legalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    legalOverlay.querySelector('#legalCloseBtn')?.addEventListener('click', closeLegalModal);
    legalOverlay.querySelector('#legalConfirmBtn')?.addEventListener('click', closeLegalModal);
    legalOverlay.addEventListener('click', (e) => {
      if (e.target === legalOverlay) closeLegalModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && legalOverlay.classList.contains('active')) {
        closeLegalModal();
      }
    });

    legalLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const key = link.getAttribute('data-legal');
        const info = legalContents[key];
        if (!info) return;
        titleEl.textContent = info.title;
        bodyEl.textContent = info.body;
        legalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  // Fallback guard so no href="#" ever jumps to the top unexpectedly
  document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('ℹ️ Bo‘lim tez orada to‘liq ishga tushiriladi.');
    });
  });
}

/* ==========================================================================
   9. Form Handlers & Validation
   ========================================================================== */
function initForms() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Yuborilmoqda... ⏳';
      }

      setTimeout(() => {
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }

        const modalOverlay = document.getElementById('enrollModal');
        if (modalOverlay) {
          modalOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }

        showToast('🎉 Arizangiz muvaffaqiyatli qabul qilindi! Menejerimiz 10 daqiqa ichida siz bilan bog‘lanadi.');
      }, 900);
    });
  });
}

/* ==========================================================================
   10. Catalog Live Search, Filters, URL Category & Sorting (courses.html)
   ========================================================================== */
function initCatalogSearch() {
  const searchField = document.getElementById('catalogSearchInput');
  const catalogGrid = document.getElementById('catalogGrid');
  const sortSelect = document.getElementById('sortSelect');
  const cards = Array.from(document.querySelectorAll('.catalog-course-item'));
  const resultsCounter = document.getElementById('resultsCount');
  const emptyState = document.getElementById('catalogEmptyState');
  const pills = document.querySelectorAll('.filter-pill');

  if (!searchField && !cards.length) return;

  // Preserve original popularity index on each card
  cards.forEach((card, index) => {
    if (!card.hasAttribute('data-order')) {
      card.setAttribute('data-order', String(index));
    }
  });

  function getNumericPrice(card) {
    const attrPrice = Number(card.getAttribute('data-price'));
    if (!Number.isNaN(attrPrice) && attrPrice > 0) return attrPrice;
    const priceText = card.querySelector('.price-current')?.textContent || '0';
    return Number(priceText.replace(/\D/g, '')) || 0;
  }

  function getNumericDuration(card) {
    const attrDuration = Number(card.getAttribute('data-duration'));
    if (!Number.isNaN(attrDuration) && attrDuration > 0) return attrDuration;
    const durationText = card.querySelector('.course-duration-pill')?.textContent || '0';
    return Number(durationText.replace(/\D/g, '')) || 0;
  }

  function sortCatalog() {
    if (!catalogGrid || !sortSelect) return;
    const sortBy = sortSelect.value;

    const sortedCards = [...cards].sort((a, b) => {
      if (sortBy === 'price-asc') {
        return getNumericPrice(a) - getNumericPrice(b);
      }
      if (sortBy === 'price-desc') {
        return getNumericPrice(b) - getNumericPrice(a);
      }
      if (sortBy === 'duration') {
        return getNumericDuration(a) - getNumericDuration(b);
      }
      // default: 'popular'
      return Number(a.getAttribute('data-order')) - Number(b.getAttribute('data-order'));
    });

    sortedCards.forEach(card => catalogGrid.appendChild(card));
  }

  function filterCatalog() {
    const query = searchField ? searchField.value.trim().toLowerCase() : '';
    const activePill = document.querySelector('.filter-pill.active');
    const selectedCategory = activePill ? activePill.getAttribute('data-cat') : 'all';

    let count = 0;

    cards.forEach(card => {
      const title = card.querySelector('.course-title')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('.course-desc')?.textContent.toLowerCase() || '';
      const category = card.getAttribute('data-cat') || '';

      const matchesQuery = !query || title.includes(query) || desc.includes(query);
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;

      if (matchesQuery && matchesCategory) {
        card.style.display = 'flex';
        count++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultsCounter) {
      resultsCounter.textContent = count;
    }

    if (emptyState) {
      emptyState.classList.toggle('show', count === 0);
    }
  }

  searchField?.addEventListener('input', filterCatalog);

  sortSelect?.addEventListener('change', () => {
    sortCatalog();
    filterCatalog();
  });

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      filterCatalog();
    });
  });

  // Support ?cat=... query parameter from index/course links
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('cat');
  if (urlCat) {
    const normalizedCat = urlCat === 'dev' ? 'code' : urlCat;
    const targetPill = document.querySelector(`.filter-pill[data-cat="${normalizedCat}"]`);
    if (targetPill) {
      pills.forEach(p => p.classList.remove('active'));
      targetPill.classList.add('active');
    }
  }

  sortCatalog();
  filterCatalog();
}

/* ==========================================================================
   11. Back to Top Button
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   Toast Notification Utility
   ========================================================================== */
function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}
