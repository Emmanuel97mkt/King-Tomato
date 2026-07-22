/* ─────────────────────────────────────────
   PORTAFOLIO JS
───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  /* ─── 1. LENIS SMOOTH SCROLL ─── */
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  window.lenis = lenis;

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  /* ─── 2. CUSTOM CURSOR ─── */
  // Removed custom cursor per user request

  /* ─── 3. TOP NAVBAR & BOTTOM NAV SCROLL LOGIC ─── */
  const navbar = document.querySelector('.navbar');
  const bottomNav = document.getElementById('bottomNav');
  const THRESHOLD = 80;
  let lastScrollY = window.scrollY;

  // Initialize navbar state
  if (window.scrollY > THRESHOLD) {
    if (navbar) navbar.classList.add('nav-hidden');
  }

  lenis.on('scroll', (e) => {
    const currentScrollY = e.scroll;

    // TOP NAVBAR: Hide when scrolling down past threshold. NEVER show again.
    if (currentScrollY > THRESHOLD) {
      if (navbar) navbar.classList.add('nav-hidden');
    } else {
      if (navbar) navbar.classList.remove('nav-hidden');
    }

    // BOTTOM NAVBAR: Show on scroll UP, hide on scroll DOWN
    if (bottomNav) {
      if (currentScrollY > THRESHOLD && currentScrollY < lastScrollY) {
        bottomNav.classList.add('visible');
      } else {
        bottomNav.classList.remove('visible');
      }
    }

    lastScrollY = currentScrollY;
  });

  /* ─── 4. ANIMATIONS ─── */

  // Hero Entrance
  gsap.from('.ph-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'expo.out',
    delay: 0.2
  });
  
  gsap.from('.ph-desc, .ph-label', {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'expo.out',
    stagger: 0.1,
    delay: 0.4
  });

  // Stack Cards Entrance
  document.querySelectorAll('.stack-card').forEach((card, index) => {
    gsap.from(card, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Pricing Cards Entrance
  document.querySelectorAll('.pricing-new-card').forEach((card, index) => {
    gsap.from(card, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.pricing-new-section',
        start: 'top 75%',
        toggleActions: 'play none none none'
      },
      delay: index * 0.2
    });
  });

  /* ─── 5. FOOTER VEIL REVEAL ─── */
  const triggerZone = document.querySelector('.pricing-new-section');
  const footerWrapper = document.getElementById('footer-veil-wrapper');
  
  if (triggerZone && footerWrapper) {
    gsap.to(footerWrapper, {
      height: '102vh',
      ease: 'none',
      scrollTrigger: {
        trigger: triggerZone,
        start: 'bottom bottom', // Empieza cuando el final de pricing llega al final de la pantalla
        end: '+=100%',      
        scrub: true,
        pin: true // "no se mueve se queda en esa posición"
      }
    });
  }

});
