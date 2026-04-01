/* ============================================
   GLOBAL.JS — Lenis, Nav, Scroll, Page Transition
   ============================================ */

/* ── REGISTER GSAP PLUGINS — avant tout le reste ── */
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

  /* ── LENIS SMOOTH SCROLL ── */
  const lenis = new Lenis({
    lerp: 0.12,
    smoothWheel: true
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ── HEADER SCROLL BEHAVIOR ── */
  const header = document.getElementById('header');
  if (header) {
    ScrollTrigger.create({
      start: 'top -60px',
      onUpdate: (self) => {
        header.classList.toggle('header--scrolled', self.progress > 0);
      }
    });
  }

  /* ── NAV SLIDE IN ── */
  if (header) {
    gsap.from(header, {
      y: -80,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.3
    });
  }

  /* ── MOBILE NAV ── */
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');
  const mobileLinks = document.querySelectorAll('.nav__mobile-link');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });
  }

  function openMobileNav() {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    gsap.to(spans[0], { rotate: 45, y: 7, duration: 0.3, ease: 'power2.out' });
    gsap.to(spans[1], { opacity: 0, duration: 0.2 });
    gsap.to(spans[2], { rotate: -45, y: -7, duration: 0.3, ease: 'power2.out' });
    // Stagger links in
    gsap.from('.nav__mobile-link', {
      opacity: 0,
      y: 30,
      stagger: 0.07,
      duration: 0.4,
      ease: 'power2.out',
      delay: 0.1
    });
  }

  function closeMobileNav() {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    const spans = hamburger.querySelectorAll('span');
    gsap.to(spans[0], { rotate: 0, y: 0, duration: 0.3, ease: 'power2.out' });
    gsap.to(spans[1], { opacity: 1, duration: 0.2 });
    gsap.to(spans[2], { rotate: 0, y: 0, duration: 0.3, ease: 'power2.out' });
  }

  /* ── GLOBAL SCROLL REVEAL ── */
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 28 },
      {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    );
  });

  /* ── STAGGER CHILDREN ── */
  gsap.utils.toArray('[data-stagger]').forEach(container => {
    const children = Array.from(container.children);
    gsap.set(children, { opacity: 0, y: 24 });
    gsap.to(children, {
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
        once: true
      },
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
    });
  });

  /* ── PAGE TRANSITION ── */
  const transition = document.querySelector('.page-transition');

  // Entry: animate out on page load
  if (transition) {
    gsap.to(transition, {
      scaleY: 0,
      duration: 0.7,
      ease: 'power3.inOut',
      transformOrigin: 'top',
      delay: 0.05
    });
  }

  // Exit: animate in on link click
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) return;
    if (link.hostname !== location.hostname) return;
    if (link.target === '_blank') return;

    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.href;
      if (transition) {
        gsap.to(transition, {
          scaleY: 1,
          duration: 0.45,
          ease: 'power2.in',
          transformOrigin: 'bottom',
          onComplete: () => {
            window.location.href = target;
          }
        });
      } else {
        window.location.href = target;
      }
    });
  });

  /* ── LANGUAGE BUTTONS ── */
  const savedLang = localStorage.getItem('hps-lang') || 'en';
  document.querySelectorAll('.nav__lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim().toLowerCase() === savedLang);
    btn.addEventListener('click', () => {
      const lang = btn.textContent.trim().toLowerCase();
      document.querySelectorAll('.nav__lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (typeof applyTranslations === 'function') applyTranslations(lang);
    });
  });
  if (typeof applyTranslations === 'function') applyTranslations(savedLang);

  /* ── ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

});
