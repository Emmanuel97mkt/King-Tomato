/* ============================================================
   KING TOMATO — main.js
   Lenis smooth scroll + GSAP init + Navbar + Cursor + Utils
   ============================================================ */

/* ─── GSAP Registration & Scroll Restoration ─── */
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);
gsap.registerPlugin(ScrollTrigger);

/* ─── Lenis Smooth Scroll ─── */
window.lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
});

/* Connect Lenis to GSAP ScrollTrigger */
window.lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  window.lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

/* ─── Custom Cursor ─── */
(function initCursor() {
  const cursor = document.getElementById('customCursor');
  if (!cursor) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let curX   = mouseX;
  let curY   = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add('cursor-ready');
  });

  /* Hover states */
  const hoverTargets = 'a, button, .portfolio-project, .data-card, .service-card, .faq-question, .plan-cta-btn, [role="button"]';
  document.querySelectorAll(hoverTargets).forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
  });

  /* GSAP ticker for smooth cursor follow */
  gsap.ticker.add(() => {
    const speed = 0.12;
    curX += (mouseX - curX) * speed;
    curY += (mouseY - curY) * speed;
    gsap.set(cursor, { x: curX, y: curY });
  });
})();

/* ─── Scroll Tracker (tomato rotation via wrapper) ─── */
const heroTomatoWrapper = document.querySelector('.hero-tomato-circle');

lenis.on('scroll', ({ scroll }) => {
  if (heroTomatoWrapper) {
    heroTomatoWrapper.style.transform = `rotate(${scroll * 1.0}deg)`;
  }
});

/* ─── Top & Bottom Navbar Auto-Hide on Scroll ─── */
(function initNavScroll() {
  const navbar = document.querySelector('.navbar');
  const bottomNav = document.getElementById('bottomNav');
  if (!navbar) return;

  const THRESHOLD = 80;
  let prevScrollY = window.scrollY || 0;

  lenis.on('scroll', ({ scroll }) => {
    // Top Navbar: se oculta al pasar el umbral y NUNCA vuelve (solo vuelve si regresa al top absoluto)
    if (scroll > THRESHOLD) {
      navbar.classList.add('nav-hidden');
    } else {
      navbar.classList.remove('nav-hidden');
    }

    // Bottom Navbar: aparece solo al hacer scroll UP (y no en el top)
    if (bottomNav) {
      if (scroll > THRESHOLD) {
        if (scroll < prevScrollY) {
          // Scrolling UP
          bottomNav.classList.add('is-visible');
        } else if (scroll > prevScrollY) {
          // Scrolling DOWN
          bottomNav.classList.remove('is-visible');
        }
      } else {
        // En el top, ocultar bottom nav
        bottomNav.classList.remove('is-visible');
      }
    }

    prevScrollY = scroll;
  });
})();

/* ─── FAQ Accordion ─── */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answerId   = btn.getAttribute('aria-controls');
      const answer     = document.getElementById(answerId);

      /* Close all others */
      document.querySelectorAll('.faq-question').forEach((other) => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const otherId  = other.getAttribute('aria-controls');
          const otherAns = document.getElementById(otherId);
          if (otherAns) {
            otherAns.hidden = true;
            otherAns.style.maxHeight = '0';
          }
        }
      });

      /* Toggle current */
      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) {
        if (isExpanded) {
          answer.hidden = true;
          answer.style.maxHeight = '0';
        } else {
          answer.hidden = false;
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      }
    });
  });
})();

/* ─── Testimonials Manual Navigation ─── */
(function initTestimonials() {
  const cards = document.querySelectorAll('.testimonial-card');
  if (!cards.length) return;

  let current = 0;

  function showCard(index) {
    cards.forEach((c, i) => {
      c.classList.remove('is-active', 'is-prev');
      if (i === index) c.classList.add('is-active');
      if (i === current && i !== index) c.classList.add('is-prev');
    });
    current = index;
  }

  /* Initialize first card */
  showCard(0);

  /* Build navigation */
  const stack   = document.getElementById('testimonialsStack');
  const navWrap = document.createElement('div');
  navWrap.className = 'testi-nav';

  cards.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'testi-nav-btn' + (i === 0 ? ' is-active' : '');
    btn.setAttribute('aria-label', `Testimonio ${i + 1}`);
    btn.textContent = `0${i + 1}`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.testi-nav-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      showCard(i);
    });
    navWrap.appendChild(btn);
  });

  /* Auto-advance every 6 seconds */
  let autoPlay = setInterval(() => {
    const next = (current + 1) % cards.length;
    showCard(next);
    document.querySelectorAll('.testi-nav-btn').forEach((b, i) => {
      b.classList.toggle('is-active', i === next);
    });
  }, 6000);

  /* Stop auto-play on manual interaction */
  navWrap.addEventListener('click', () => clearInterval(autoPlay));

  if (stack && stack.parentNode) {
    stack.parentNode.insertBefore(navWrap, stack.nextSibling);
  }
})();

/* ─── Contact Form ─── */
(function initContactForm() {
  const form   = document.getElementById('contactForm');
  const submit = document.getElementById('formSubmit');
  if (!form || !submit) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submit.innerHTML = '<span>ENVIANDO...</span>';
    submit.disabled = true;

    setTimeout(() => {
      submit.innerHTML = '<span>¡MENSAJE ENVIADO!</span>';
      form.reset();
      setTimeout(() => {
        submit.innerHTML = '<span>CONTACTANOS</span>';
        submit.disabled = false;
      }, 3000);
    }, 1500);
  });
})();

/* ─── Smooth anchor scroll (override native) ─── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -70, duration: 1.8 });

    /* Close sidebar if open */
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('is-open')) {
      sidebar.classList.remove('is-open');
      document.getElementById('sidebarOverlay')?.classList.remove('is-active');
      document.getElementById('hamburgerBtn')?.classList.remove('is-open');
      sidebar.setAttribute('aria-hidden', 'true');
    }
  });
});

/* ─── Video Auto-Play on Scroll & Mobile Fixes ─── */
(function initVideoIntersection() {
  const videos = document.querySelectorAll('.cinematic-grid video, .cinematic-hero-video');
  if (!videos.length) return;

  // Use IntersectionObserver to play videos ONLY when in viewport
  // This drastically improves mobile performance and prevents autoplay blocking
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.play().catch(e => console.log('Autoplay prevented by browser:', e));
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.1 });

  videos.forEach(v => observer.observe(v));

  // Play button handler for the hero video
  const playBtn = document.getElementById('cinematicPlay');
  const heroVideo = document.querySelector('.cinematic-hero-video');
  
  if (playBtn && heroVideo) {
    // Prevent button click from bubbling up if there are other listeners
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (heroVideo.paused) {
        heroVideo.play().catch(err => console.log('Manual play prevented:', err));
        // Fade out play button when video starts playing
        gsap.to(playBtn, { scale: 0.8, opacity: 0, duration: 0.3, pointerEvents: 'none' });
      } else {
        heroVideo.pause();
        gsap.to(playBtn, { scale: 1, opacity: 1, duration: 0.3, pointerEvents: 'all' });
      }
    });

    // Bring play button back if video ends or is paused manually
    heroVideo.addEventListener('pause', () => {
      gsap.to(playBtn, { scale: 1, opacity: 1, duration: 0.3, pointerEvents: 'all' });
    });
  }
})();
