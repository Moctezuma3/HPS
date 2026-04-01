/* ============================================
   INDEX.JS — Homepage Animations & Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── HERO ANIMATION TIMELINE ── */
  const heroTl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }, delay: 0.6 });

  const heroBadge    = document.querySelector('.hero__badge');
  const heroLines    = document.querySelectorAll('.hero__title-line');
  const heroSubtitle = document.querySelector('.hero__subtitle');
  const heroCtas     = document.querySelector('.hero__ctas');
  const heroProofs   = document.querySelector('.hero__proofs');
  const heroScroll   = document.querySelector('.hero__scroll');
  const heroCard     = document.querySelector('.hero__visual-card');

  if (heroBadge) {
    heroTl
      .from(heroBadge,    { opacity: 0, y: 20, duration: 0.5 })
      .from(heroLines,    { opacity: 0, y: 40, stagger: 0.1, duration: 0.7 }, '-=0.2')
      .from(heroSubtitle, { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
      .from(heroCtas,     { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
      .from(heroProofs,   { opacity: 0, y: 20, duration: 0.5 }, '-=0.2');

    if (heroScroll) {
      heroTl.from(heroScroll, { opacity: 0, duration: 0.4 }, '-=0.2');
    }

    if (heroCard) {
      heroTl.from(heroCard, { opacity: 0, x: 40, duration: 0.8 }, 0.8);
    }
  }

  /* ── HERO VISUAL BARS (animated on load) ── */
  const bars = document.querySelectorAll('.hero__visual-bar-fill');
  bars.forEach((bar, i) => {
    const targetW = bar.style.getPropertyValue('--w') || bar.dataset.w;
    bar.style.setProperty('--w', targetW);
    gsap.to(bar, {
      width: targetW,
      duration: 1.2,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      delay: 1.4 + i * 0.15
    });
  });

  /* ── PROOF BAR REVEAL ── */
  const proofItems = document.querySelectorAll('.proof-bar__item');
  if (proofItems.length) {
    gsap.set(proofItems, { opacity: 0, y: 16 });
    gsap.to(proofItems, {
      scrollTrigger: { trigger: '.proof-bar', start: 'top 90%', once: true },
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out'
    });
  }

  /* ── STAT COUNTERS ── */
  gsap.utils.toArray('.stat-item__number[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const countUp = new CountUp(el, target, {
          duration: 2.2,
          separator: "'",
          suffix: suffix,
          prefix: prefix,
          decimal: '.',
          useEasing: true,
          useGrouping: true,
          decimalPlaces: el.dataset.decimals || 0
        });
        if (!countUp.error) countUp.start();
      }
    });
  });

  /* ── CLIENT CARDS IMAGE PARALLAX ── */
  gsap.utils.toArray('.client-card').forEach(card => {
    const img = card.querySelector('.client-card__image');
    if (!img) return;
    gsap.to(img, {
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      },
      y: '8%',
      ease: 'none'
    });
  });

  /* ── SERVICES CARDS STAGGER ── */
  const serviceCards = document.querySelectorAll('.service-card');
  if (serviceCards.length) {
    gsap.set(serviceCards, { opacity: 0, y: 30 });
    gsap.to(serviceCards, {
      scrollTrigger: { trigger: '.services__grid', start: 'top 82%', once: true },
      opacity: 1,
      y: 0,
      stagger: 0.12,
      duration: 0.6,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
    });
  }

  /* ── CASE CARDS STAGGER ── */
  const caseCards = document.querySelectorAll('.case-card');
  if (caseCards.length) {
    gsap.set(caseCards, { opacity: 0, y: 24 });
    gsap.to(caseCards, {
      scrollTrigger: { trigger: '.cases__grid', start: 'top 82%', once: true },
      opacity: 1,
      y: 0,
      stagger: 0.08,
      duration: 0.55,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
    });
  }

  /* ── WHY CARDS STAGGER ── */
  const whyCards = document.querySelectorAll('.why-card');
  if (whyCards.length) {
    gsap.set(whyCards, { opacity: 0, y: 24 });
    gsap.to(whyCards, {
      scrollTrigger: { trigger: '.why-hps__grid', start: 'top 82%', once: true },
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
    });
  }

  /* ── SOLUTION STEPS STAGGER ── */
  const solutionSteps = document.querySelectorAll('.solution__step');
  if (solutionSteps.length) {
    gsap.set(solutionSteps, { opacity: 0, x: -20 });
    gsap.to(solutionSteps, {
      scrollTrigger: { trigger: '.solution__steps', start: 'top 82%', once: true },
      opacity: 1,
      x: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out'
    });
  }

  /* ── BEFORE / AFTER DRAG SLIDER ── */
  const baSlider = document.querySelector('.ba-slider');
  if (baSlider) {
    const beforeImg = baSlider.querySelector('.ba-slider__img--before');
    const divider   = baSlider.querySelector('.ba-slider__divider');
    let dragging = false;

    function setSliderPos(clientX) {
      const rect = baSlider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      beforeImg.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = pct + '%';
    }

    baSlider.addEventListener('mousedown', (e) => {
      dragging = true;
      setSliderPos(e.clientX);
    });
    window.addEventListener('mousemove', (e) => {
      if (dragging) setSliderPos(e.clientX);
    });
    window.addEventListener('mouseup', () => { dragging = false; });

    baSlider.addEventListener('touchstart', (e) => {
      dragging = true;
      setSliderPos(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (dragging) setSliderPos(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });
  }

  /* ── GLOW PARALLAX ── */
  gsap.utils.toArray('.glow').forEach(glow => {
    gsap.to(glow, {
      scrollTrigger: {
        trigger: glow.closest('section') || glow.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
      },
      y: -60,
      ease: 'none'
    });
  });

});
