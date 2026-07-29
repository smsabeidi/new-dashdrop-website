/* ============================================================
   DashDrop website — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Country selector ---------- */
  const countrySelector = document.querySelector('[data-country-selector]');
  if (countrySelector) {
    const countryTrigger = countrySelector.querySelector('[data-country-trigger]');
    const countryMenu = countrySelector.querySelector('[data-country-menu]');
    const countryOptions = Array.from(countryMenu.querySelectorAll('[data-country-name]'));
    const storageKey = 'dashdrop-country';

    function currentOption() {
      return countryOptions.find(option => option.getAttribute('aria-checked') === 'true') || countryOptions[0];
    }

    function setCountry(option, persist) {
      const code = option.dataset.countryCode;
      const name = option.dataset.countryName;
      const flag = option.dataset.countryFlag;

      countrySelector.querySelector('[data-country-flag]').textContent = flag;
      countrySelector.querySelector('[data-country-code]').textContent = code;
      countryTrigger.setAttribute('aria-label', `Country: ${name}. Select country`);
      countryOptions.forEach(candidate => candidate.setAttribute('aria-checked', String(candidate === option)));
      document.documentElement.dataset.country = code.toLowerCase();

      if (persist) {
        try { window.localStorage.setItem(storageKey, code); } catch (_) {}
        window.dispatchEvent(new CustomEvent('dashdrop:countrychange', {
          detail: { code, name, flag }
        }));
      }
    }

    function setCountryMenu(open, focusTarget) {
      countryMenu.hidden = !open;
      countryTrigger.setAttribute('aria-expanded', String(open));
      if (open && focusTarget) focusTarget.focus();
    }

    let savedCode = '';
    try { savedCode = window.localStorage.getItem(storageKey) || ''; } catch (_) {}
    const savedOption = countryOptions.find(option => option.dataset.countryCode === savedCode);
    if (savedOption) setCountry(savedOption, false);

    countryTrigger.addEventListener('click', () => {
      const open = countryMenu.hidden;
      setCountryMenu(open, open ? currentOption() : null);
    });

    countryTrigger.addEventListener('keydown', event => {
      if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'ArrowUp' ? countryOptions.at(-1) : currentOption();
      setCountryMenu(true, target);
    });

    countryOptions.forEach(option => {
      option.addEventListener('click', () => {
        setCountry(option, true);
        setCountryMenu(false);
        countryTrigger.focus();
      });
    });

    countryMenu.addEventListener('keydown', event => {
      const activeIndex = countryOptions.indexOf(document.activeElement);
      let nextIndex = activeIndex;

      if (event.key === 'ArrowDown') nextIndex = (activeIndex + 1) % countryOptions.length;
      else if (event.key === 'ArrowUp') nextIndex = (activeIndex - 1 + countryOptions.length) % countryOptions.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = countryOptions.length - 1;
      else if (event.key === 'Escape') {
        event.preventDefault();
        setCountryMenu(false);
        countryTrigger.focus();
        return;
      } else if (event.key === 'Tab') {
        setCountryMenu(false);
        return;
      } else {
        return;
      }

      event.preventDefault();
      countryOptions[nextIndex].focus();
    });

    document.addEventListener('click', event => {
      if (!countrySelector.contains(event.target)) setCountryMenu(false);
    });
  }

  /* ---------- Sticky header ---------- */
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  function onScroll() {
    const trigger = hero ? hero.offsetHeight - header.offsetHeight - 10 : 80;
    header.classList.toggle('solid', window.scrollY > trigger);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  const burger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger && burger.addEventListener('click', () => setDrawer(true));
  backdrop && backdrop.addEventListener('click', () => setDrawer(false));
  document.querySelector('.drawer-close')?.addEventListener('click', () => setDrawer(false));
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));

  /* ---------- Carousels ---------- */
  // A carousel advances one card per step. Dots == number of cards, so the
  // pagination matches the reference (4 dots for 4 cards, 9 for 9 cities).
  // The track is clamped so it never reveals empty space past the last card.
  document.querySelectorAll('[data-carousel]').forEach(initCarousel);

  function initCarousel(root) {
    const track = root.querySelector('.carousel-track');
    const cards = Array.from(track.children);
    const dotsWrap = root.querySelector('.dots');
    const prevBtn = root.querySelector('.car-arrow.prev');
    const nextBtn = root.querySelector('.car-arrow.next');
    let index = 0;
    let visible = visibleCount();

    function visibleCount() {
      const w = window.innerWidth;
      if (w <= 640) return 1;
      if (w <= 1024) return 2;
      return 3;
    }
    function maxIndex() { return Math.max(0, cards.length - visible); }

    // Build dots: one per card
    const dots = cards.map((_, i) => {
      const b = document.createElement('button');
      b.className = 'dot';
      b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      b.addEventListener('click', () => go(i));
      dotsWrap.appendChild(b);
      return b;
    });

    function go(i) {
      index = Math.max(0, Math.min(i, cards.length - 1));
      render();
    }

    function render() {
      const clamped = Math.min(index, maxIndex());
      const card = cards[0];
      const step = card.getBoundingClientRect().width + gap();
      track.style.transform = `translateX(${-clamped * step}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
      if (prevBtn) prevBtn.disabled = index <= 0;
      if (nextBtn) nextBtn.disabled = index >= cards.length - 1;
    }

    function gap() {
      return parseFloat(getComputedStyle(track).gap) || 0;
    }

    prevBtn && prevBtn.addEventListener('click', () => go(index - 1));
    nextBtn && nextBtn.addEventListener('click', () => go(index + 1));

    // Touch / drag support
    let startX = 0, dragging = false;
    root.addEventListener('touchstart', e => { startX = e.touches[0].clientX; dragging = true; }, { passive: true });
    root.addEventListener('touchend', e => {
      if (!dragging) return;
      dragging = false;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    });

    let resizeRAF;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeRAF);
      resizeRAF = requestAnimationFrame(() => {
        const v = visibleCount();
        if (v !== visible) { visible = v; index = Math.min(index, cards.length - 1); }
        render();
      });
    });

    render();
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
    // safety: anything still hidden after 2.5s gets revealed
    setTimeout(() => reveals.forEach(el => el.classList.add('in')), 2500);
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }
})();
