let lastFocusedBeforeLightbox = null;

const ZOOMABLE_MEDIA_SELECTOR =
  '.pdetail-image img, .pdetail-image video, .pdetail-image-card img, .pdetail-tutorial-image img, .pdetail-tutorial-image video, .pdetail-images-2col img, img.zoomable';

function trapFocus(container, e) {
  if (!container || e.key !== 'Tab') return;
  const focusables = [
    ...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((el) => {
    if (el.hidden || el.closest('[hidden]')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });

  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus({ preventScroll: true });
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus({ preventScroll: true });
  }
}

// ========== MOBILE MENU ==========
function setMenuOpen(isOpen, restoreFocus = false) {
  const menuBtn = document.getElementById('menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');
  if (!mobileMenu || !menuOverlay) return;

  mobileMenu.classList.toggle('open', isOpen);
  menuOverlay.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  mobileMenu.inert = !isOpen;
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

  if (mobileMenu) {
    mobileMenu.inert = !mobileMenu.classList.contains('open');
  }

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

// ========== IMAGE & VIDEO LIGHTBOX ==========
function resolveMediaSrc(mediaEl, isVideo) {
  if (!isVideo) return mediaEl.currentSrc || mediaEl.src || '';
  if (mediaEl.currentSrc) return mediaEl.currentSrc;
  if (mediaEl.src) return mediaEl.src;
  const sources = [...mediaEl.querySelectorAll('source')];
  const playable = sources.find((s) => (s.type ? mediaEl.canPlayType(s.type) !== '' : true));
  return playable?.src || sources[0]?.src || '';
}

function openLightbox(mediaEl) {
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.querySelector('.lightbox-close');
  if (!lightbox || !mediaEl) return;

  const isVideo = mediaEl.tagName === 'VIDEO';
  const src = resolveMediaSrc(mediaEl, isVideo);

  if (!src) return;

  lastFocusedBeforeLightbox = document.activeElement;

  if (isVideo && lightboxVideo && lightboxImg) {
    lightboxImg.hidden = true;
    lightboxImg.src = '';
    lightboxVideo.hidden = false;
    lightboxVideo.muted = true;
    lightboxVideo.src = src;
    lightboxVideo.load();
    lightboxVideo.play().catch(() => {});
  } else if (lightboxImg) {
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.muted = true;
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
  if (lightboxVideo) {
    lightboxVideo.pause();
    lightboxVideo.muted = true;
  }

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
    const lightbox = document.getElementById('image-lightbox');
    const mobileMenu = document.getElementById('mobile-menu');

    if (e.key === 'Tab') {
      if (lightbox && lightbox.classList.contains('active')) {
        trapFocus(lightbox, e);
        return;
      }
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        trapFocus(mobileMenu, e);
        return;
      }
    }

    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('active')) {
        closeLightbox();
      } else if (mobileMenu && mobileMenu.classList.contains('open')) {
        setMenuOpen(false, true);
      }
      return;
    }

    if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element) {
      const targetMedia = e.target.closest(ZOOMABLE_MEDIA_SELECTOR);
      if (targetMedia && e.target === targetMedia) {
        e.preventDefault();
        openLightbox(targetMedia);
      }
    }
  });

  document.addEventListener('click', (e) => {
    const targetMedia = e.target.closest(ZOOMABLE_MEDIA_SELECTOR);
    if (targetMedia) {
      e.preventDefault();
      openLightbox(targetMedia);
    }
  });
}

// ========== SCROLL REVEAL & COUNTERS ==========
function animateCounter(el) {
  if (el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';
  const target = Number(el.getAttribute('data-target'));
  if (!Number.isFinite(target)) return;
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = prefix + target + suffix;
    return;
  }

  const duration = 2000;
  const start = performance.now();

  const updateCounter = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const value = progress < 1 ? Math.ceil(target * progress) : target;
    el.textContent = prefix + value + suffix;
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  };
  requestAnimationFrame(updateCounter);
}

function initAnimations() {
  const revealElements = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
  );
  if (!revealElements.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => {
      el.classList.add('active');
      if (el.classList.contains('stat-card') || el.classList.contains('stats-row')) {
        el.querySelectorAll('.stat-num').forEach(animateCounter);
      }
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      let aboutRowIndex = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        if (entry.target.parentElement?.classList.contains('about-content')) {
          entry.target.style.transitionDelay = `${aboutRowIndex * 140}ms`;
          entry.target.addEventListener(
            'transitionend',
            () => {
              entry.target.style.transitionDelay = '';
            },
            { once: true }
          );
          aboutRowIndex++;
        }

        entry.target.classList.add('active');

        if (
          entry.target.classList.contains('stat-card') ||
          entry.target.classList.contains('stats-row')
        ) {
          entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
        }

        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.01,
      rootMargin: '0px 0px 20px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

// ========== DRAG TO SCROLL HELPER ==========
function initDragToScroll(sliderEl) {
  if (!sliderEl) return;
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let hasDragged = false;

  sliderEl.style.cursor = 'grab';

  const setFramesInteractive = (enabled) => {
    sliderEl.querySelectorAll('iframe').forEach((frame) => {
      frame.style.pointerEvents = enabled ? '' : 'none';
    });
  };

  const stopDrag = () => {
    if (!isDown) return;
    isDown = false;
    sliderEl.style.cursor = 'grab';
    sliderEl.style.scrollSnapType = 'x mandatory';
    sliderEl.style.scrollBehavior = '';
    setFramesInteractive(true);

    if (hasDragged) {
      sliderEl.dataset.justDraggedUntil = String(performance.now() + 120);
    }
    hasDragged = false;
  };

  sliderEl.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDown = true;
    hasDragged = false;
    sliderEl.style.cursor = 'grabbing';
    startX = e.clientX;
    startScrollLeft = sliderEl.scrollLeft;
    sliderEl.style.scrollSnapType = 'none';
    sliderEl.style.scrollBehavior = 'auto';
  });

  sliderEl.addEventListener('mouseleave', stopDrag);
  window.addEventListener('mouseup', stopDrag);
  window.addEventListener('blur', stopDrag);

  sliderEl.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.clientX;
    if (Math.abs(x - startX) > 5 && !hasDragged) {
      hasDragged = true;
      setFramesInteractive(false);
    }
    const walk = (x - startX) * 2;
    sliderEl.scrollLeft = startScrollLeft - walk;
  });
}

// ========== PAGE-SCOPED INITIALIZATION ==========
function initPage() {
  initAnimations();

  document.querySelectorAll(ZOOMABLE_MEDIA_SELECTOR).forEach((mediaEl) => {
    if (!mediaEl.hasAttribute('tabindex')) mediaEl.setAttribute('tabindex', '0');
    if (!mediaEl.hasAttribute('role')) mediaEl.setAttribute('role', 'button');
    if (!mediaEl.hasAttribute('aria-label')) {
      const label = mediaEl.getAttribute('alt') || 'imagen';
      mediaEl.setAttribute('aria-label', `Ampliar: ${label}`);
    }
  });

  // Project filters
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');

      const filter = pill.dataset.filter;
      projectCards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.classList.add('active');
          card.style.opacity = '0';
          void card.offsetWidth;
          card.style.opacity = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Drag-to-scroll carousels
  initDragToScroll(document.querySelector('.testimonials-slider'));
  const shortsSlider = document.querySelector('.shorts-slider');
  initDragToScroll(shortsSlider);

  // YouTube Shorts click-to-load
  function activateShort(wrapper) {
    if (!wrapper || wrapper.classList.contains('playing')) return;
    const src = wrapper.getAttribute('data-video-src');
    if (!src) return;

    const wasFocused = document.activeElement === wrapper;
    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.src = src;
    iframe.title = wrapper.getAttribute('aria-label') || 'Video edit';
    iframe.style.border = '0';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    wrapper.replaceChildren(iframe);
    wrapper.classList.add('playing');
    wrapper.removeAttribute('tabindex');
    wrapper.removeAttribute('role');
    if (wasFocused) iframe.focus({ preventScroll: true });
  }

  document.querySelectorAll('.short-wrapper').forEach((wrapper) => {
    wrapper.addEventListener('click', () => {
      if (shortsSlider && Number(shortsSlider.dataset.justDraggedUntil || 0) > performance.now()) {
        return;
      }
      activateShort(wrapper);
    });
    wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateShort(wrapper);
      }
    });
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
    const scrollBehavior = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    shortsPrevBtn.addEventListener('click', () => {
      shortsSlider.scrollBy({ left: -getScrollAmount(), behavior: scrollBehavior() });
    });
    shortsNextBtn.addEventListener('click', () => {
      shortsSlider.scrollBy({ left: getScrollAmount(), behavior: scrollBehavior() });
    });
  }

  // Courses accordion
  const coursesToggle = document.getElementById('courses-toggle-btn');
  const coursesList = document.getElementById('courses-list');
  if (coursesToggle && coursesList) {
    coursesToggle.addEventListener('click', () => {
      const isExpanded = coursesToggle.getAttribute('aria-expanded') === 'true';
      coursesToggle.setAttribute('aria-expanded', String(!isExpanded));
      coursesList.classList.toggle('open');
    });
  }

  // Forward wheel scroll from margins / outer area to .about-content on desktop
  if (document.body.classList.contains('page-about')) {
    const aboutContent = document.querySelector('.about-content');
    const aboutProfile = document.querySelector('.about-profile');
    const desktopMq = window.matchMedia('(min-width: 1025px)');
    if (aboutContent) {
      window.addEventListener(
        'wheel',
        (e) => {
          if (e.ctrlKey || !desktopMq.matches) return;
          if (document.getElementById('image-lightbox')?.classList.contains('active')) return;
          if (document.getElementById('mobile-menu')?.classList.contains('open')) return;
          if (aboutContent.scrollHeight <= aboutContent.clientHeight) return;
          if (e.target instanceof Node && aboutContent.contains(e.target)) return;
          if (
            aboutProfile &&
            e.target instanceof Node &&
            aboutProfile.contains(e.target) &&
            aboutProfile.scrollHeight > aboutProfile.clientHeight
          ) {
            return;
          }

          const deltaY =
            e.deltaMode === 1
              ? e.deltaY * 16
              : e.deltaMode === 2
                ? e.deltaY * aboutContent.clientHeight
                : e.deltaY;
          if (deltaY === 0) return;

          e.preventDefault();
          aboutContent.scrollTop += deltaY;
        },
        { passive: false }
      );
    }
  }

  // Contact form (AJAX Formspree)
  const contactForm = document.querySelector('.contact-form');
  const formStatus = document.getElementById('contact-form-status');
  if (contactForm && formStatus) {
    const submitBtn = contactForm.querySelector('.contact-submit-btn');
    const originalBtnText = submitBtn ? submitBtn.textContent.trim() : 'Enviar mensaje';
    let isSubmitting = false;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;
      isSubmitting = true;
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
          const errorMsg = Array.isArray(data?.errors)
            ? data.errors.map((err) => err?.message).filter(Boolean).join(', ')
            : '';
          formStatus.textContent =
            errorMsg ||
            'No se pudo enviar el mensaje. Intentá nuevamente o escribime por email.';
          formStatus.classList.add('form-status--error');
        }
      } catch {
        formStatus.textContent =
          'Ocurrió un problema de conexión. Intentá nuevamente en unos instantes.';
        formStatus.classList.add('form-status--error');
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
}

// ========== LIVING CELL GLOW (VISCOELASTIC FINGER TOUCH) ==========
function initLivingGlow() {
  if (document.body.classList.contains('page-404')) return;
  const wrapper = document.querySelector('.glow-wrapper');
  const canvas = document.querySelector('.glow-canvas');
  if (!wrapper || !canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Render grid (4px/px) + coarse viscoelastic tissue mesh (16px/node)
  const BOX_W = 1000;
  const BOX_H = 740;
  const W = 250;
  const H = 185;
  const N = W * H;
  const BINS = 1024;
  const ANG_STEP = (Math.PI * 2) / BINS;
  const INV_TAU = BINS / (Math.PI * 2);
  canvas.width = W;
  canvas.height = H;

  const CELL = 16;
  const MW = Math.ceil(BOX_W / CELL) + 2; // 65
  const MH = Math.ceil(BOX_H / CELL) + 2; // 49
  const MN = MW * MH;

  const ux = new Float32Array(MN);
  const uy = new Float32Array(MN);
  const vx = new Float32Array(MN);
  const vy = new Float32Array(MN);
  const ax = new Float32Array(MN);
  const ay = new Float32Array(MN);
  const nodeDiv = new Float32Array(MN);

  const dist1 = new Float32Array(N);
  const dist2 = new Float32Array(N);
  const ang1 = new Uint16Array(N);
  const ang2 = new Uint16Array(N);
  const baseR = new Float32Array(N);
  const baseG = new Float32Array(N);
  const invR1 = new Float32Array(BINS);
  const invR2 = new Float32Array(BINS);

  const imgData = ctx.createImageData(W, H);
  const buf32 = new Uint32Array(imgData.data.buffer);
  const isLE = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
  const pack = isLE
    ? (r, g, b, a) => (a << 24) | (b << 16) | (g << 8) | r
    : (r, g, b, a) => (r << 24) | (g << 16) | (b << 8) | a;

  const R1_BASE = 375;
  const R2_BASE = 310;
  let activeW = 0;
  let activeH = 0;

  for (let y = 0; y < H; y++) {
    const py = ((y + 0.5) * BOX_H) / H;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const px = ((x + 0.5) * BOX_W) / W;

      const dx1 = px - 240;
      const dy1 = py - 185;
      const d1 = Math.hypot(dx1, dy1);
      const dx2 = px - 520;
      const dy2 = py - 195;
      const d2 = Math.hypot(dx2, dy2);

      dist1[i] = d1;
      dist2[i] = d2;
      ang1[i] = ((Math.atan2(dy1, dx1) + Math.PI) * INV_TAU) & 1023;
      ang2[i] = ((Math.atan2(dy2, dx2) + Math.PI) * INV_TAU) & 1023;

      const w1 = Math.max(0, 1 - d1 / 500);
      const w2 = Math.max(0, 1 - d2 / 430) * 0.65;
      const t2 = w2 / (w1 + w2 + 1e-5);
      baseR[i] = 96 + (49 - 96) * t2;
      baseG[i] = 177 + (154 - 177) * t2;

      // Extra margin (+18 cells = 72px) so outward protoplasm stretches render without clipping
      if (d1 < R1_BASE * 1.32 + 72 || d2 < R2_BASE * 1.32 + 72) {
        if (x + 1 > activeW) activeW = Math.min(W - 1, x + 1);
        if (y + 1 > activeH) activeH = Math.min(H - 1, y + 1);
      }
    }
  }

  // Viscoelastic protoplasm constants (soft squish + gentle elastic rebound)
  const C2 = 13 * 13;
  const W0 = 5.0;
  const W2 = W0 * W0;
  const GAMMA = 2 * 0.36 * W0;
  const NU = 5.5;
  const STEP = 1 / 120;
  const MAX_DISP = 85;

  let meshActive = false;
  let fingerX = null;
  let fingerY = null;
  let lastTime = 0;
  let acc = 0;

  function updateMembrane(t) {
    for (let k = 0; k < BINS; k++) {
      const th = k * ANG_STEP;
      const r1 =
        R1_BASE *
        (1 +
          0.045 * Math.sin(th + t * 0.42) +
          0.105 * Math.sin(2 * th + t * 0.68) +
          0.078 * Math.sin(3 * th - t * 0.53 + 1.1) +
          0.052 * Math.sin(4 * th + t * 0.84 + 2.4) +
          0.03 * Math.sin(5 * th - t * 0.46 + 0.7));
      const r2 =
        R2_BASE *
        (1 +
          0.05 * Math.cos(th - t * 0.36) +
          0.11 * Math.sin(2 * th - t * 0.61 + 0.8) +
          0.082 * Math.sin(3 * th + t * 0.57 + 2.1) +
          0.055 * Math.sin(4 * th - t * 0.76 + 0.4) +
          0.032 * Math.sin(5 * th + t * 0.49 + 1.7));
      invR1[k] = 1 / r1;
      invR2[k] = 1 / r2;
    }
  }

  function substep() {
    const hasFinger = fingerX !== null;
    for (let j = 1; j < MH - 1; j++) {
      const ny = j * CELL;
      let k = j * MW + 1;
      for (let i = 1; i < MW - 1; i++, k++) {
        const lapX = ux[k - 1] + ux[k + 1] + ux[k - MW] + ux[k + MW] - 4 * ux[k];
        const lapY = uy[k - 1] + uy[k + 1] + uy[k - MW] + uy[k + MW] - 4 * uy[k];
        const lvX = vx[k - 1] + vx[k + 1] + vx[k - MW] + vx[k + MW] - 4 * vx[k];
        const lvY = vy[k - 1] + vy[k + 1] + vy[k - MW] + vy[k + MW] - 4 * vy[k];

        let fx = C2 * lapX - W2 * ux[k] - GAMMA * vx[k] + NU * lvX;
        let fy = C2 * lapY - W2 * uy[k] - GAMMA * vy[k] + NU * lvY;

        // Continuous soft fingertip pressure: indents membrane & parts cytoplasm under cursor
        if (hasFinger) {
          const dx = i * CELL - fingerX;
          const dy = ny - fingerY;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 110) {
            const r = d / 110;
            const p = r * (1 - r * r) * (1 - r * r) * 3.1;
            const push = 48 * p * 38;
            fx += (dx / d) * push;
            fy += (dy / d) * push;
          }
        }

        ax[k] = fx;
        ay[k] = fy;
      }
    }

    let energy = 0;
    for (let j = 1; j < MH - 1; j++) {
      let k = j * MW + 1;
      for (let i = 1; i < MW - 1; i++, k++) {
        vx[k] += ax[k] * STEP;
        vy[k] += ay[k] * STEP;
        let dx = ux[k] + vx[k] * STEP;
        let dy = uy[k] + vy[k] * STEP;
        const mag = Math.hypot(dx, dy);
        if (mag > MAX_DISP) {
          const s = MAX_DISP / mag;
          dx *= s;
          dy *= s;
        }
        ux[k] = dx;
        uy[k] = dy;
        const e = Math.abs(dx) + Math.abs(dy) + (Math.abs(vx[k]) + Math.abs(vy[k])) * 0.05;
        if (e > energy) energy = e;
      }
    }
    return energy;
  }

  function computeDivergence() {
    const inv2Cell = 1 / (2 * CELL);
    for (let j = 1; j < MH - 1; j++) {
      let k = j * MW + 1;
      for (let i = 1; i < MW - 1; i++, k++) {
        nodeDiv[k] = (ux[k + 1] - ux[k - 1] + uy[k + MW] - uy[k - MW]) * inv2Cell;
      }
    }
  }

  function render(t) {
    updateMembrane(t);
    if (meshActive) computeDivergence();

    const scaleX = BOX_W / W;
    const scaleY = BOX_H / H;
    const invCell = 1 / CELL;

    for (let y = 0; y <= activeH; y++) {
      const py = (y + 0.5) * scaleY;
      const gy = py * invCell;
      const mj = gy | 0;
      const ty = gy - mj;
      const row0 = mj * MW;
      const row1 = row0 + MW;
      let i = y * W;

      for (let x = 0; x <= activeW; x++, i++) {
        let u1, u2;
        let div = 0;

        if (meshActive) {
          const px = (x + 0.5) * scaleX;
          const gx = px * invCell;
          const mi = gx | 0;
          const tx = gx - mi;
          const k00 = row0 + mi;
          const k10 = k00 + 1;
          const k01 = row1 + mi;
          const k11 = k01 + 1;
          const w00 = (1 - tx) * (1 - ty);
          const w10 = tx * (1 - ty);
          const w01 = (1 - tx) * ty;
          const w11 = tx * ty;

          const dx = ux[k00] * w00 + ux[k10] * w10 + ux[k01] * w01 + ux[k11] * w11;
          const dy = uy[k00] * w00 + uy[k10] * w10 + uy[k01] * w01 + uy[k11] * w11;
          div = nodeDiv[k00] * w00 + nodeDiv[k10] * w10 + nodeDiv[k01] * w01 + nodeDiv[k11] * w11;

          if (Math.abs(dx) + Math.abs(dy) > 0.08) {
            const qx = px - dx;
            const qy = py - dy;
            const dx1 = qx - 240;
            const dy1 = qy - 185;
            const dx2 = qx - 520;
            const dy2 = qy - 195;
            const a1 = ((Math.atan2(dy1, dx1) + Math.PI) * INV_TAU) & 1023;
            const a2 = ((Math.atan2(dy2, dx2) + Math.PI) * INV_TAU) & 1023;
            u1 = Math.hypot(dx1, dy1) * invR1[a1];
            u2 = Math.hypot(dx2, dy2) * invR2[a2];
          } else {
            u1 = dist1[i] * invR1[ang1[i]];
            u2 = dist2[i] * invR2[ang2[i]];
          }
        } else {
          u1 = dist1[i] * invR1[ang1[i]];
          u2 = dist2[i] * invR2[ang2[i]];
        }

        const f1 = u1 < 1 ? (1 - u1 * u1) * (1 - u1 * u1) : 0;
        const f2 = u2 < 1 ? (1 - u2 * u2) * (1 - u2 * u2) : 0;
        const field = f1 + 0.66 * f2;

        if (field <= 0.008) {
          buf32[i] = 0;
          continue;
        }

        // Wide feathered cell border (~155px) that melts softly into the white background
        const s = field >= 0.45 ? 1 : (field - 0.008) / 0.442;
        const sm = s * s * (3 - 2 * s);
        const m = sm * (0.62 + 0.38 * s);
        const core = field > 0.45 ? Math.min(1, (field - 0.45) * 1.3) : 0;
        let a = m * (0.31 + 0.09 * core);
        let r = baseR[i];
        let g = baseG[i];

        // Tactile squish shading: thinner translucent spot under finger, soft cushion rim around it
        if (meshActive && Math.abs(div) > 0.005) {
          if (div > 0) {
            const thin = Math.min(0.42, div * 0.55) * m;
            a *= 1 - thin;
            r += (215 - r) * thin * 0.6;
            g += (238 - g) * thin * 0.6;
          } else {
            const bulge = Math.min(0.32, -div * 0.5) * m;
            a = Math.min(0.5, a + bulge * 0.14);
            r += (44 - r) * bulge * 0.45;
            g += (148 - g) * bulge * 0.45;
          }
        }

        buf32[i] = pack(
          r < 0 ? 0 : r > 255 ? 255 : r | 0,
          g < 0 ? 0 : g > 255 ? 255 : g | 0,
          255,
          a <= 0 ? 0 : a >= 1 ? 255 : (a * 255 + 0.5) | 0
        );
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function loop(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;

    if (meshActive) {
      acc += dt;
      let energy = 1;
      let steps = 0;
      while (acc >= STEP && steps < 5) {
        energy = substep();
        acc -= STEP;
        steps++;
      }
      if (steps > 0 && fingerX === null && energy <= 0.06) {
        ux.fill(0);
        uy.fill(0);
        vx.fill(0);
        vy.fill(0);
        nodeDiv.fill(0);
        meshActive = false;
        acc = 0;
      }
    }

    render(now * 0.001);
    requestAnimationFrame(loop);
  }

  render(0);
  wrapper.classList.add('is-water');
  requestAnimationFrame(loop);

  // Drag cytoplasm & membrane viscoelastically along finger motion
  function dragCell(px, py, dfx, dfy) {
    const R = 120;
    const i0 = Math.max(1, Math.floor((px - R) / CELL));
    const i1 = Math.min(MW - 2, Math.ceil((px + R) / CELL));
    const j0 = Math.max(1, Math.floor((py - R) / CELL));
    const j1 = Math.min(MH - 2, Math.ceil((py + R) / CELL));
    const invR2 = 1 / (R * R);

    for (let j = j0; j <= j1; j++) {
      const dy = j * CELL - py;
      for (let i = i0; i <= i1; i++) {
        const dx = i * CELL - px;
        const u2 = (dx * dx + dy * dy) * invR2;
        if (u2 >= 1) continue;
        const w = (1 - u2) * (1 - u2);
        const k = j * MW + i;
        vx[k] = Math.max(-520, Math.min(520, vx[k] + dfx * 5.2 * w));
        vy[k] = Math.max(-520, Math.min(520, vy[k] + dfy * 5.2 * w));
      }
    }
    meshActive = true;
  }

  // Firm fingertip poke on click/tap: squishes cell inward & triggers elastic membrane wobble
  function pokeCell(px, py) {
    const R = 145;
    const i0 = Math.max(1, Math.floor((px - R) / CELL));
    const i1 = Math.min(MW - 2, Math.ceil((px + R) / CELL));
    const j0 = Math.max(1, Math.floor((py - R) / CELL));
    const j1 = Math.min(MH - 2, Math.ceil((py + R) / CELL));

    for (let j = j0; j <= j1; j++) {
      const dy = j * CELL - py;
      for (let i = i0; i <= i1; i++) {
        const dx = i * CELL - px;
        const d = Math.hypot(dx, dy);
        if (d < 0.1 || d >= R) continue;
        const r = d / R;
        const p = r * (1 - r * r) * (1 - r * r) * 3.1;
        const k = j * MW + i;
        vx[k] = Math.max(-600, Math.min(600, vx[k] + (dx / d) * 440 * p));
        vy[k] = Math.max(-600, Math.min(600, vy[k] + (dy / d) * 440 * p));
      }
    }
    meshActive = true;
  }

  let prevPx = null;
  let prevPy = null;
  const maxReachX = (activeW + 1) * (BOX_W / W) + 90;
  const maxReachY = (activeH + 1) * (BOX_H / H) + 90;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (document.documentElement.classList.contains('intro')) return;
      if (e.pointerType === 'touch') return;
      const px = e.clientX;
      const py = e.clientY;

      if (px < 0 || px > maxReachX || py < 0 || py > maxReachY) {
        fingerX = null;
        fingerY = null;
        prevPx = null;
        prevPy = null;
        return;
      }

      fingerX = px;
      fingerY = py;
      meshActive = true;

      if (prevPx !== null) {
        const dfx = Math.max(-45, Math.min(45, px - prevPx));
        const dfy = Math.max(-45, Math.min(45, py - prevPy));
        if (Math.abs(dfx) + Math.abs(dfy) > 0.5) {
          dragCell(px, py, dfx, dfy);
        }
      }
      prevPx = px;
      prevPy = py;
    },
    { passive: true }
  );

  const releaseFinger = () => {
    fingerX = null;
    fingerY = null;
    prevPx = null;
    prevPy = null;
  };
  document.addEventListener('mouseleave', releaseFinger);
  window.addEventListener('blur', releaseFinger);

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (document.documentElement.classList.contains('intro')) return;
      const px = e.clientX;
      const py = e.clientY;
      if (px < 0 || px > maxReachX || py < 0 || py > maxReachY) return;
      pokeCell(px, py);
    },
    { passive: true }
  );
}

initGlobalListeners();
initLivingGlow();
initPage();
