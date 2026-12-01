import { navigate } from 'astro:transitions/client';

let currentObserver = null;
let pageAbortController = null;
let lastFocusedBeforeLightbox = null;

// ========== MOBILE MENU (PERSISTED) ==========
function setMenuOpen(isOpen, restoreFocus = false) {
  const menuBtn = document.getElementById('menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');
  if (!mobileMenu || !menuOverlay) return;

  mobileMenu.classList.toggle('open', isOpen);
  menuOverlay.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  if (menuBtn) menuBtn.setAttribute('aria-expanded', String(isOpen));

  if (isOpen && closeMenuBtn) {
    closeMenuBtn.focus({ preventScroll: true });
  } else if (!isOpen && restoreFocus && menuBtn) {
    menuBtn.focus({ preventScroll: true });
  }
}

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (!mobileMenu) return;
      const willOpen = !mobileMenu.classList.contains('open');
      setMenuOpen(willOpen, !willOpen);
    });
  }
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => setMenuOpen(false, true));
  if (menuOverlay) menuOverlay.addEventListener('click', () => setMenuOpen(false, false));
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenuOpen(false, false);
    });
  }
}

// ========== IMAGE & VIDEO LIGHTBOX (PERSISTED) ==========
function openLightbox(mediaEl) {
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.querySelector('.lightbox-close');
  if (!lightbox || !mediaEl) return;

  const isVideo = mediaEl.tagName === 'VIDEO';
  const src = isVideo
    ? mediaEl.currentSrc || mediaEl.src || mediaEl.querySelector('source')?.src
    : mediaEl.currentSrc || mediaEl.src;

  if (!src) return;

  lastFocusedBeforeLightbox = document.activeElement;

  if (isVideo && lightboxVideo && lightboxImg) {
    lightboxImg.hidden = true;
    lightboxImg.src = '';
    lightboxVideo.hidden = false;
    lightboxVideo.src = src;
    lightboxVideo.load();
    lightboxVideo.play().catch(() => {});
  } else if (lightboxImg) {
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.hidden = true;
      lightboxVideo.removeAttribute('src');
    }
    lightboxImg.hidden = false;
    lightboxImg.src = src;
    lightboxImg.alt = mediaEl.alt || 'Vista ampliada';
  }

  if (lightboxCaption) {
    const captionText = mediaEl.alt || mediaEl.getAttribute('aria-label') || '';
    if (captionText.trim() !== '') {
      lightboxCaption.textContent = captionText;
      lightboxCaption.classList.add('has-text');
    } else {
      lightboxCaption.textContent = '';
      lightboxCaption.classList.remove('has-text');
    }
  }

  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  if (lightboxCloseBtn) lightboxCloseBtn.focus({ preventScroll: true });
}

function closeLightbox() {
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  if (!lightbox || !lightbox.classList.contains('active')) return;

  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  if (lightboxVideo) lightboxVideo.pause();

  setTimeout(() => {
    if (!lightbox.classList.contains('active')) {
      if (lightboxImg) lightboxImg.src = '';
      if (lightboxVideo) {
        lightboxVideo.removeAttribute('src');
        lightboxVideo.load();
      }
    }
  }, 300);

  if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
    lastFocusedBeforeLightbox.focus({ preventScroll: true });
    lastFocusedBeforeLightbox = null;
  }
}

function initGlobalListeners() {
  initMobileMenu();

  const lightboxCloseBtn = document.querySelector('.lightbox-close');
  const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
  const lightboxImgWrapper = document.querySelector('.lightbox-image-wrapper');

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxImgWrapper) {
    lightboxImgWrapper.addEventListener('click', (e) => {
      if (e.target.tagName === 'VIDEO') return;
      closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const lightbox = document.getElementById('image-lightbox');
    const mobileMenu = document.getElementById('mobile-menu');
    if (lightbox && lightbox.classList.contains('active')) {
      closeLightbox();
    } else if (mobileMenu && mobileMenu.classList.contains('open')) {
      setMenuOpen(false, true);
    }
  });

  document.addEventListener('click', (e) => {
    const targetMedia = e.target.closest(
      '.pdetail-image img, .pdetail-image video, .pdetail-image-card img, .pdetail-tutorial-image img, .pdetail-tutorial-image video, .pdetail-images-2col img, img.zoomable'
    );
    if (targetMedia) {
      e.preventDefault();
      openLightbox(targetMedia);
    }
  });
}

// ========== NAV HIGHLIGHT SYNC (PERSISTED NAVBAR) ==========
function syncNavHighlights() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  let navHighlight = '';
  if (pathname === '/') navHighlight = 'home';
  else if (pathname === '/sobre-mi') navHighlight = 'sobre-mi';
  else if (pathname === '/servicios' || pathname.startsWith('/servicios/')) navHighlight = 'servicios';
  else if (pathname === '/proyectos' || pathname.startsWith('/proyectos/')) navHighlight = 'proyectos';

  document.querySelectorAll('.nav-item[data-nav]').forEach((item) => {
    item.classList.toggle('active', item.dataset.nav === navHighlight);
  });
}

// ========== SCROLL REVEAL & COUNTERS ==========
function animateCounter(el) {
  const target = +el.getAttribute('data-target');
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      el.innerText = prefix + Math.ceil(current) + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      el.innerText = prefix + target + suffix;
    }
  };
  updateCounter();
}

function initAnimations() {
  if (currentObserver) {
    currentObserver.disconnect();
    currentObserver = null;
  }

  const revealElements = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
  );
  if (!revealElements.length) return;

  currentObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');

        if (entry.target.classList.contains('stat-card')) {
          entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
        }

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px 20px 0px',
    }
  );

  revealElements.forEach((el) => currentObserver.observe(el));
}

// ========== DRAG TO SCROLL HELPER ==========
function initDragToScroll(sliderEl, signal) {
  if (!sliderEl) return;
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let hasDragged = false;

  sliderEl.style.cursor = 'grab';

  const stopDrag = () => {
    if (!isDown) return;
    isDown = false;
    sliderEl.style.cursor = 'grab';
    sliderEl.style.scrollSnapType = 'x mandatory';
    sliderEl.style.scrollBehavior = '';

    if (hasDragged) {
      sliderEl.dataset.justDragged = 'true';
      setTimeout(() => {
        delete sliderEl.dataset.justDragged;
      }, 0);
    }
    hasDragged = false;
  };

  sliderEl.addEventListener(
    'mousedown',
    (e) => {
      isDown = true;
      hasDragged = false;
      sliderEl.style.cursor = 'grabbing';
      startX = e.pageX - sliderEl.offsetLeft;
      startScrollLeft = sliderEl.scrollLeft;
      sliderEl.style.scrollSnapType = 'none';
      sliderEl.style.scrollBehavior = 'auto';
    },
    { signal }
  );

  sliderEl.addEventListener('mouseleave', stopDrag, { signal });
  window.addEventListener('mouseup', stopDrag, { signal });

  sliderEl.addEventListener(
    'mousemove',
    (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - sliderEl.offsetLeft;
      if (Math.abs(x - startX) > 5) {
        hasDragged = true;
      }
      const walk = (x - startX) * 2;
      sliderEl.scrollLeft = startScrollLeft - walk;
    },
    { signal }
  );
}

// ========== PAGE-SCOPED INITIALIZATION ==========
function initPage() {
  if (pageAbortController) pageAbortController.abort();
  pageAbortController = new AbortController();
  const { signal } = pageAbortController;

  syncNavHighlights();
  initAnimations();

  // Ensure autoplay videos resume cleanly after View Transitions
  document.querySelectorAll('main video[autoplay]').forEach((video) => {
    video.play().catch(() => {});
  });

  // Project cards click & keyboard navigation
  document.querySelectorAll('.project-card[data-href]').forEach((card) => {
    const href = card.dataset.href;
    if (!href) return;

    card.addEventListener(
      'click',
      (e) => {
        if (e.target.closest('a')) return;
        e.preventDefault();
        navigate(href);
      },
      { signal }
    );

    card.addEventListener(
      'keydown',
      (e) => {
        if (e.target.closest('a')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(href);
        }
      },
      { signal }
    );
  });

  // Project filters
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');
  filterPills.forEach((pill) => {
    pill.addEventListener(
      'click',
      () => {
        filterPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        const filter = pill.dataset.filter;
        projectCards.forEach((card) => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            requestAnimationFrame(() => {
              card.style.opacity = '1';
            });
          } else {
            card.style.display = 'none';
          }
        });
      },
      { signal }
    );
  });

  // Drag-to-scroll carousels
  initDragToScroll(document.querySelector('.testimonials-slider'), signal);
  const shortsSlider = document.querySelector('.shorts-slider');
  initDragToScroll(shortsSlider, signal);

  // YouTube Shorts click-to-load
  function activateShort(wrapper) {
    if (!wrapper || wrapper.classList.contains('playing')) return;
    const src = wrapper.getAttribute('data-video-src');
    if (!src) return;

    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.src = src;
    iframe.title = wrapper.getAttribute('aria-label') || 'Video edit';
    iframe.frameBorder = '0';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    wrapper.replaceChildren(iframe);
    wrapper.classList.add('playing');
    wrapper.removeAttribute('tabindex');
    wrapper.removeAttribute('role');
  }

  document.querySelectorAll('.short-wrapper').forEach((wrapper) => {
    wrapper.addEventListener(
      'click',
      () => {
        if (shortsSlider && shortsSlider.dataset.justDragged === 'true') return;
        activateShort(wrapper);
      },
      { signal }
    );
    wrapper.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateShort(wrapper);
        }
      },
      { signal }
    );
  });

  // YouTube Shorts carousel controls
  const shortsPrevBtn = document.querySelector('.shorts-control-btn.prev');
  const shortsNextBtn = document.querySelector('.shorts-control-btn.next');
  if (shortsSlider && shortsPrevBtn && shortsNextBtn) {
    const getScrollAmount = () => {
      const firstCard = shortsSlider.querySelector('.short-wrapper');
      if (!firstCard) return 300;
      const gap = parseInt(window.getComputedStyle(shortsSlider).gap, 10) || 24;
      return firstCard.offsetWidth + gap;
    };

    shortsPrevBtn.addEventListener(
      'click',
      () => {
        shortsSlider.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
      },
      { signal }
    );
    shortsNextBtn.addEventListener(
      'click',
      () => {
        shortsSlider.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
      },
      { signal }
    );
  }

  // Courses accordion
  const coursesToggle = document.getElementById('courses-toggle-btn');
  const coursesList = document.getElementById('courses-list');
  if (coursesToggle && coursesList) {
    coursesToggle.addEventListener(
      'click',
      () => {
        const isExpanded = coursesToggle.getAttribute('aria-expanded') === 'true';
        coursesToggle.setAttribute('aria-expanded', String(!isExpanded));
        coursesList.classList.toggle('open');
      },
      { signal }
    );
  }

  // Contact form (AJAX Formspree)
  const contactForm = document.querySelector('.contact-form');
  const formStatus = document.getElementById('contact-form-status');
  if (contactForm && formStatus) {
    const submitBtn = contactForm.querySelector('.contact-submit-btn');
    const originalBtnText = submitBtn ? submitBtn.textContent.trim() : 'Enviar mensaje';

    contactForm.addEventListener(
      'submit',
      async (e) => {
        e.preventDefault();
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Enviando...';
        }

        try {
          const response = await fetch(contactForm.action, {
            method: contactForm.method || 'POST',
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' },
          });

          if (response.ok) {
            contactForm.reset();
            formStatus.textContent = '¡Mensaje enviado! Te responderé lo antes posible.';
            formStatus.classList.add('form-status--success');
          } else {
            const data = await response.json().catch(() => null);
            const errorMsg =
              data?.errors?.map((err) => err.message).join(', ') ||
              'No se pudo enviar el mensaje. Intentá nuevamente o escribime por email.';
            formStatus.textContent = errorMsg;
            formStatus.classList.add('form-status--error');
          }
        } catch {
          formStatus.textContent =
            'Ocurrió un problema de conexión. Intentá nuevamente en unos instantes.';
          formStatus.classList.add('form-status--error');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        }
      },
      { signal }
    );
  }
}

// Bootstrap once
initGlobalListeners();

document.addEventListener('astro:before-swap', () => {
  setMenuOpen(false, false);
  closeLightbox();
  if (currentObserver) {
    currentObserver.disconnect();
    currentObserver = null;
  }
  if (pageAbortController) {
    pageAbortController.abort();
    pageAbortController = null;
  }
});

document.addEventListener('astro:page-load', initPage);
