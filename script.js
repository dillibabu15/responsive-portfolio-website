/**
 * D Dilli Babu — Portfolio
 * Minimal interactions: theme, nav, reveal, form.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const nav = document.getElementById('site-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const backToTop = document.getElementById('back-to-top');
  const form = document.getElementById('contact-form');
  const formNote = document.getElementById('form-note');
  const submitBtn = document.getElementById('submit-btn');
  const yearEl = document.getElementById('footer-year');

  // --- Theme ---
  const getPreferredTheme = () => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#111110' : '#fafaf8');
  };

  applyTheme(getPreferredTheme());

  // Prevent flash on next paint is handled by inline-less approach; theme is applied early here.
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyTheme(next);
    });
  }

  // Sync with system changes only when user hasn't explicitly chosen.
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const handleMediaChange = (e) => {
    if (!localStorage.getItem('theme')) applyTheme(e.matches ? 'dark' : 'light');
  };
  if (media.addEventListener) media.addEventListener('change', handleMediaChange);
  else if (media.addListener) media.addListener(handleMediaChange);

  // --- Header scroll ---
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile nav ---
  const closeMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  };
  const openMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.add('open');
    menuToggle.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      if (header && !header.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  // --- Smooth anchor scroll (with header offset) ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(top, 0), behavior: prefersReduced ? 'auto' : 'smooth' });
      history.pushState(null, '', id);
    });
  });

  // --- Active nav link ---
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));

  const setActiveLink = () => {
    const offset = (header ? header.offsetHeight : 0) + 120;
    let currentId = '';
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = section.id;
        break;
      }
    }
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
  window.addEventListener('resize', setActiveLink);
  setActiveLink();

  // --- Back to top ---
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  // --- Footer year ---
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // --- Reveal on scroll ---
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = [
    ...document.querySelectorAll('.project-card'),
    ...document.querySelectorAll('.service-card'),
    ...document.querySelectorAll('.creative-card'),
    ...document.querySelectorAll('.extra-card'),
    ...document.querySelectorAll('.exp-item'),
    ...document.querySelectorAll('.skill-group'),
    ...document.querySelectorAll('.stat'),
    ...document.querySelectorAll('.about-body'),
    ...document.querySelectorAll('.contact-info'),
    ...document.querySelectorAll('.contact-form-wrap')
  ];

  const uniqueTargets = Array.from(new Set(revealTargets));
  uniqueTargets.forEach((el) => el.classList.add('reveal'));

  if (prefersReduced || !('IntersectionObserver' in window)) {
    uniqueTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    uniqueTargets.forEach((el) => revealObserver.observe(el));
  }

  // --- Cursor glow / mouse animation ---
  const glow = document.getElementById('cursor-glow');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (glow && canHover && !reduceMotion) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let raf = null;

    const render = () => {
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      glow.style.transform = `translate(-50%, -50%) translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(mx - cx) > 0.2 || Math.abs(my - cy) > 0.2) {
        raf = requestAnimationFrame(render);
      } else {
        raf = null;
      }
    };

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!glow.classList.contains('is-visible')) glow.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(render);
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      glow.classList.remove('is-visible');
    });
    document.addEventListener('mouseleave', () => {
      glow.classList.remove('is-visible');
    });
  }

  // --- Portrait tilt on mouse ---
  const portraitFrame = document.querySelector('.portrait-frame');
  if (portraitFrame && canHover && !reduceMotion) {
    const wrap = portraitFrame.closest('.hero-aside') || portraitFrame;
    const maxTilt = 6;
    const onMove = (e) => {
      const r = portraitFrame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      portraitFrame.style.transform = `perspective(900px) rotateY(${x * maxTilt}deg) rotateX(${-y * maxTilt}deg) translateY(-2px)`;
    };
    const reset = () => {
      portraitFrame.style.transform = '';
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', reset);
  }

  // --- Contact form ---
  if (form) {
    const fields = {
      name: {
        el: form.querySelector('#name'),
        validate: (v) => v.trim().length < 2 ? 'Please enter your name.' : ''
      },
      email: {
        el: form.querySelector('#email'),
        validate: (v) => {
          if (!v.trim()) return 'Please enter your email address.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return 'Please enter a valid email address.';
          return '';
        }
      },
      subject: {
        el: form.querySelector('#subject'),
        validate: (v) => v.trim().length < 3 ? 'Please enter a subject.' : ''
      },
      message: {
        el: form.querySelector('#message'),
        validate: (v) => v.trim().length < 10 ? 'Please write a short message (at least 10 characters).' : ''
      }
    };

    const getErrorEl = (input) => {
      const wrap = input.closest('.form-field');
      if (!wrap) return null;
      let err = wrap.querySelector('.field-error');
      if (!err) {
        err = document.createElement('p');
        err.className = 'field-error';
        err.id = input.id + '-error';
        wrap.appendChild(err);
        input.setAttribute('aria-describedby', err.id);
      }
      return err;
    };

    const showFieldError = (input, message) => {
      const err = getErrorEl(input);
      if (err) err.textContent = message;
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    };

    // Live clear errors
    Object.values(fields).forEach(({ el, validate }) => {
      if (!el) return;
      getErrorEl(el);
      el.addEventListener('input', () => {
        if (el.getAttribute('aria-invalid') === 'true') {
          showFieldError(el, validate(el.value));
        }
      });
      el.addEventListener('blur', () => {
        if (el.value.trim()) showFieldError(el, validate(el.value));
      });
    });

    const setNote = (msg, type) => {
      if (!formNote) return;
      formNote.textContent = msg;
      formNote.className = 'form-note' + (type ? ' ' + type : '');
    };

    const setLoading = (loading) => {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      const label = submitBtn.querySelector('.btn-label');
      if (label) label.textContent = loading ? 'Sending…' : 'Send message';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      setNote('', '');

      let firstInvalid = null;
      for (const { el, validate } of Object.values(fields)) {
        if (!el) continue;
        const msg = validate(el.value);
        showFieldError(el, msg);
        if (msg && !firstInvalid) firstInvalid = el;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        setNote('Please fix the highlighted fields.', 'error');
        return;
      }

      setLoading(true);
      try {
        const data = new FormData(form);
        const payload = Object.fromEntries(data.entries());
        const res = await fetch('https://formspree.io/f/xgvzoydp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          form.reset();
          Object.values(fields).forEach(({ el }) => { if (el) showFieldError(el, ''); });
          setNote('Thanks — your message was sent. I’ll get back to you soon.', 'success');
        } else {
          let msg = 'Something went wrong. Please try again or email me directly.';
          try {
            const out = await res.json();
            if (out && out.errors && out.errors.length) msg = out.errors.map(err => err.message).join(' ');
          } catch (_) { /* ignore parse */ }
          setNote(msg, 'error');
        }
      } catch (_) {
        setNote('Network error. Please check your connection or email me directly.', 'error');
      } finally {
        setLoading(false);
      }
    });
  }
})();
