/* ============================================================
   KING TOMATO — animations.js
   All GSAP ScrollTrigger animations for every section
   ============================================================ */

// Force scroll to top on page reload
if (history.scrollRestoration) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);
setTimeout(() => window.scrollTo(0, 0), 50);
window.addEventListener('load', () => window.scrollTo(0, 0));

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────
   SEC 1 — SPLASH SCREEN EXIT
───────────────────────────────────────── */
(function initSplash() {
  const splash  = document.getElementById('splashScreen');
  const curtain = document.getElementById('splashCurtain');
  if (!splash) return;

  /* After logo fades in, wipe curtain upward and remove splash */
  const tl = gsap.timeline({ delay: 0.8 });

  tl.to(curtain, {
    scaleY: 0,
    transformOrigin: 'top center',
    duration: 0.8,
    ease: 'expo.inOut',
  })
  .to(splash, {
    yPercent: -100,
    duration: 0.8,
    ease: 'expo.inOut',
    onComplete: () => {
      splash.style.display = 'none';
      splash.setAttribute('aria-hidden', 'true');
    },
  }, '-=0.3');
})();

/* ─────────────────────────────────────────
   SEC 2+3 — HERO: PILL CAPSULE SCROLL REVEAL
   
   Animation sequence (all driven by ONE pinned ScrollTrigger):
   
   PHASE 1 (scrub 0→1):
   • .hero-track   → moves LEFT (x: trackMoveX)  so "bigger" enters viewport
   • .hero-pill    → width shrinks from capsule → circle (pill.offsetHeight)
   • #heroWord2    → opacity 0.15 → 1  (brightens as it enters)
   
   PHASE 2 (scrub 1→1.5):
   • .hero-track   → fades + slides up slightly (goodbye animation)
   • .hero-tagline → fades out
   
   Tomato rotation is handled by main.js via Lenis velocity.
───────────────────────────────────────── */
(function initHero() {
  const outer   = document.querySelector('.hero-outer');
  const inner   = document.querySelector('.hero-inner');
  const track   = document.getElementById('heroTrack');
  const pill    = document.getElementById('heroPill');
  const word2   = document.getElementById('heroWord2');
  const tagline = document.querySelector('.hero-tagline');

  if (!outer || !track || !pill) return;

  /*
    We read pill.offsetHeight at init time (CSS already set it via --ph).
    This is the TARGET width — when pill.width === pill.height it IS a circle.
    We also calculate how far LEFT to move the track so "bigger" becomes visible.

    Logic for trackMoveX:
      At x=0 the track starts at padding-left (3vw). thinKING + pill fill
      roughly 55-80vw, so "bigger" peeks out about 10-15vw. We then move the
      track LEFT so "bigger" is fully in view by end of phase 1.
      We move by: word1Width + (pillStartW - pillCircleW)  ≈ half of total
      A safe estimate is 38-42% of viewport width.
  */
  const pillCircleW = pill.offsetHeight;          // target width (= circle)
  const trackMoveX  = -(window.innerWidth * 0.40); // px to slide left

  /* Tagline starts at opacity:0 via CSS — no extra gsap.set needed */

  /* ── Main pinned timeline ── */
  const heroTl = gsap.timeline({
    scrollTrigger: {
      trigger: outer,
      pin: inner,
      start: 'top top',
      end: '+=240%',
      scrub: 1.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  heroTl
    /* ── Phase 1: reveal animation ── */
    .to(track, {
      x: () => -(window.innerWidth * 0.40),
      ease: 'none',
      duration: 1,
      invalidateOnRefresh: true,
    }, 0)
    .to(pill, {
      width: () => pill.offsetHeight,
      ease: 'none',
      duration: 1,
      invalidateOnRefresh: true,
    }, 0)
    .to(word2, {
      opacity: 1,
      ease: 'none',
      duration: 1,
    }, 0)

    /* ── Phase 2: hero goodbye — fades before page unpins ── */
    .to(track, {
      y: -40,
      opacity: 0,
      ease: 'power2.in',
      duration: 0.5,
    }, 1)
    .to(tagline, {
      opacity: 0,
      ease: 'power2.in',
      duration: 0.3,
    }, 1);

  /* ── Tagline entrance: appears shortly after first scroll movement ── */
  ScrollTrigger.create({
    trigger: outer,
    start: 'top+=3% top',
    onEnter: () => {
      gsap.to(tagline, {
        opacity: 1,
        duration: 1,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    },
    onLeaveBack: () => {
      gsap.to(tagline, {
        opacity: 0,
        duration: 0.5,
        overwrite: 'auto',
      });
    },
  });
})();



/* ─────────────────────────────────────────
   SEC 5 — MISSION
───────────────────────────────────────── */
(function initMission() {
  const outer  = document.querySelector('.mission-outer');
  const inner  = document.querySelector('.mission-inner');
  const collage = document.getElementById('missionCollage');
  const boxBg   = document.getElementById('missionBoxBg');
  const inline1 = document.getElementById('missionInline1');
  const inline2 = document.getElementById('missionInline2');
  const curtain = document.getElementById('servicesCurtain');

  if (!outer || !boxBg) return;

  // Transformar las palabras en letras envueltas dinámicamente
  const wordInners = document.querySelectorAll('.mission-text .word-inner');
  wordInners.forEach(word => {
    const text = word.innerText;
    word.innerHTML = '';
    text.split('').forEach(char => {
      // Reemplazamos espacios por &nbsp; si hubiera (aunque aquí cada span es una palabra)
      const charSpan = document.createElement('span');
      charSpan.className = 'mission-char-wrap';
      charSpan.innerHTML = `<span>${char}</span>`;
      word.appendChild(charSpan);
    });
  });

  const missionChars = document.querySelectorAll('.mission-char-wrap span');

  gsap.set(collage, { opacity: 0 });
  gsap.set([inline1, inline2], { width: 0, opacity: 0 });

  const getWidth = (el) => el && el.children[0] ? el.children[0].offsetWidth : 0;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: outer,
      pin: inner,
      start: 'top top',
      end: '+=400%',
      scrub: 1.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl
    /* Phase 1: Reveal chars one by one (escalonado estilo showreel) */
    .to(missionChars, {
      y: 0,
      opacity: 1,
      stagger: 0.03, // Escalonado rápido letra por letra
      ease: 'power2.out',
      duration: 3, 
    }, 0)
    
    /* Phase 2: Expand inline text 1 AFTER words are positioned */
    .to(inline1, {
      width: () => getWidth(inline1),
      opacity: 1,
      ease: 'power2.inOut',
      duration: 1.5,
    }, 3.5)

    /* Expand inline text 2 slightly after */
    .to(inline2, {
      width: () => getWidth(inline2),
      opacity: 1,
      ease: 'power2.inOut',
      duration: 1.5,
    }, 4.0)

    /* Phase 3: Shrink the white background to reveal collage */
    .to(boxBg, {
      clipPath: 'inset(18% 10% round 32px)',
      ease: 'power2.inOut',
      duration: 1.5,
    }, 5.5)
    
    /* Phase 4: Fade in collage right as the box shrinks */
    .to(collage, {
      opacity: 1,
      ease: 'none',
      duration: 1,
    }, 6.0);

  /* Phase 5: Bring up the full-screen curtain from bottom */
  if (curtain) {
    tl.to(curtain, {
      y: 0,
      yPercent: 0,
      ease: 'power2.inOut',
      duration: 1.5
    }, 6.5);
  }

  /* Parallax on collage cells */
  document.querySelectorAll('.collage-cell img').forEach((img, i) => {
    const direction = i % 2 === 0 ? -15 : 15;
    gsap.to(img, {
      yPercent: direction,
      ease: 'none',
      scrollTrigger: {
        trigger: outer,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
})();

/* ─────────────────────────────────────────
   SEC 6 — SERVICES (Curtain Morphing & Entrance)
   
   Architecture: NO PIN anywhere. The curtain is position:fixed 
   with z-index:9999 (outside page-wrapper). It morphs via onUpdate 
   as the services section scrolls into view naturally. Since nothing 
   is pinned, position:sticky works perfectly for card stacking.
───────────────────────────────────────── */
(function initServices() {
  const section = document.querySelector('.services-section');
  const curtain = document.getElementById('servicesCurtain');
  const targetImgWrap = document.getElementById('service001ImgWrap');
  
  if (section && curtain && targetImgWrap) {
    // Hide the real image initially
    gsap.set(targetImgWrap, { opacity: 0 });
    
    // Set curtain off-screen bottom
    gsap.set(curtain, { 
      yPercent: 100, 
      x: 0, y: 0, 
      width: '100vw', 
      height: '100vh',
      borderRadius: 0,
      opacity: 1 
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',    
        end: '+=200%',       // La animación dura lo que mide nuestro dummy-space (200vh)
        scrub: true,
        pin: false,          // REMOVIDO EL PIN JS: ahora dependemos de position: sticky nativo
        invalidateOnRefresh: true
      }
    });
    
    tl.to(curtain, {
      yPercent: 0, // Telón sube y cubre la pantalla
      ease: 'none',
      duration: 1
    })
    .to({}, { duration: 0.5 }) // PAUSA: el scroll sigue pero la imagen queda bloqueada en pantalla completa
    .to(curtain, {
      width: () => targetImgWrap.getBoundingClientRect().width,
      height: () => targetImgWrap.getBoundingClientRect().height,
      x: () => targetImgWrap.getBoundingClientRect().left,
      y: () => targetImgWrap.getBoundingClientRect().top,
      borderRadius: 16,
      ease: 'power2.inOut',
      duration: 1
    })
    .set(targetImgWrap, { opacity: 1 })
    .set(curtain, { opacity: 0 });
  }

  // Staggered entrance animation for cards
  // No pinnedContainer needed - services-section is NEVER pinned.
  document.querySelectorAll('.service-card').forEach((card, index) => {
    // PINNING NATIVO POR CSS: Removido el ScrollTrigger individual para el 'pin'

    const title = card.querySelector('.service-title');
    const img   = card.querySelector('.service-img-wrap');
    const desc  = card.querySelector('.service-desc');
    const tags  = card.querySelectorAll('.service-tag');
    const bubble = card.querySelector('.service-bubble');

    if (!title) return;

    // Initial hidden state
    gsap.set([title, img, desc, bubble], { opacity: 0, y: 50 });
    if (tags.length) gsap.set(tags, { opacity: 0, x: 20 });

    const cardTl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });

    // Animate elements in
    cardTl
      .to(img, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .to(bubble, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.6')
      .to(title, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .to(desc, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5');
      
    if (tags.length) {
      cardTl.to(tags, { opacity: 1, x: 0, stagger: 0.1, duration: 0.5, ease: 'power3.out' }, '-=0.4');
    }
  });
})();

/* ─────────────────────────────────────────
   SEC 6.5 — DESCUBRE TRANSITION
───────────────────────────────────────── */
(function initDiscover() {
  const section = document.querySelector('.discover-section');
  if (!section) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none none',
    }
  });

  tl.fromTo('.discover-title', 
    { y: 50, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
  )
  .fromTo('.discover-subtitle', 
    { y: 30, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
    '-=0.6'
  );
})();

/* ─────────────────────────────────────────
   SEC 7 — PORTFOLIO (Parallax + Stagger entrance)
───────────────────────────────────────── */
(function initPortfolio() {
  const projects = document.querySelectorAll('.portfolio-project');
  if (!projects.length) return;

  // Stagger entrance for projects
  gsap.set(projects, { opacity: 0, y: 60 });
  
  gsap.to(projects, {
    opacity: 1,
    y: 0,
    stagger: 0.2,
    duration: 1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.portfolio-wrapper',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });

  // Parallax background for each project (scroll-driven animation)
  projects.forEach((proj) => {
    const bg = proj.querySelector('.project-bg-img');
    if (!bg) return;
    
    // La imagen tiene height: 300% y top: -100%.
    // Moverse un 33% de esa altura colosal significa que la imagen se desplaza 
    // una distancia casi igual al tamaño entero de la pantalla, lo cual da 
    // un efecto extremadamente rápido y visual como se solicitó (-60 a +60 relativo).
    gsap.fromTo(bg, 
      { yPercent: -33 },
      {
        yPercent: 33,
        ease: 'none',
        scrollTrigger: {
          trigger: proj,
          start: 'top bottom', // Inicia cuando asoma por abajo
          end: 'bottom top',   // Termina cuando desaparece por arriba
          scrub: true,
        },
      }
    );
  });

  // Custom X-RAY cursor for portfolio central boxes
  const cursor = document.getElementById('portfolioCursor');
  const boxes = document.querySelectorAll('.project-center-box');
  
  if (cursor && boxes.length) {
    boxes.forEach(box => {
      box.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
      });
      
      box.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
      });
      
      box.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.15,
          ease: 'power2.out'
        });
      });
    });
  }
})();

/* ─────────────────────────────────────────
   SEC 8 — CINEMATIC (Fold → Fullscreen → Simultaneous Text + Shrink-to-Mosaic)
───────────────────────────────────────── */
(function initPhotoreel() {
  const section = document.querySelector('.cinematic-section');
  const heroWrap = document.getElementById('cinematicHero');
  const chars = document.querySelectorAll('.char-wrap span');
  const grid = document.getElementById('cinematicGrid');
  const gridItems = document.querySelectorAll('.cin-grid-item');
  const gridVideos = document.querySelectorAll('.cin-grid-item video');
  const overlay = document.querySelector('.cinematic-overlay');

  if (!section || !heroWrap) return;

  gsap.set(overlay, { opacity: 1 });

  // 1. Grid oculto durante las Fases 1 y 2
  gsap.set(gridItems, { opacity: 0 });

  // 2. Estado inicial de la cuadrícula: El centro es GIGANTE (10fr), los bordes son MINÚSCULOS (0.01fr).
  // Esto mantiene los espacios ocultos en los bordes.
  gsap.set(grid, { 
    gridTemplateColumns: '0.01fr 10fr 10fr 0.01fr',
    gridTemplateRows: '0.01fr 10fr 0.01fr',
    opacity: 1 
  });

  // 3. Videos internos muy escalados para zoom-out
  gsap.set(gridVideos, { scale: 2.5 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=650%',
      scrub: 0.6,
      pin: true,
      invalidateOnRefresh: true,
    }
  });

  // ═══════════════════════════════════════
  // FASE 1: Maleabilidad / Doblez → Pantalla completa
  // ═══════════════════════════════════════
  tl.to(heroWrap, {
    width: '100vw',
    height: '100vh',
    borderRadius: '0px',
    ease: 'power1.inOut',
    duration: 1.5
  }, "start");

  // ═══════════════════════════════════════
  // FASE 2: Texto Showreel y Pausa
  // ═══════════════════════════════════════
  chars.forEach((char, i) => {
    tl.to(char, {
      y: 0,
      opacity: 1,
      ease: 'power2.out',
      duration: 0.2
    }, `start+=${1.5 + i * 0.08}`); 
  });

  // ═══════════════════════════════════════
  // FASE 3: Shrink hero + Grid Animation SIMULTÁNEO
  // ═══════════════════════════════════════
  
  // --- Los items del grid se vuelven visibles ---
  tl.to(gridItems, {
    opacity: 1,
    duration: 0.5,
    ease: 'power1.inOut'
  }, "start+=2.8");

  // --- El hero se encoge ---
  tl.to(heroWrap, {
    width: '59.9vw',
    height: '45.4vh',
    borderRadius: '30px',
    ease: 'power1.inOut',
    duration: 3.5
  }, "start+=2.8");

  // --- ¡LA MAGIA! Animamos LA ESTRUCTURA DEL GRID ---
  // Los bordes crecen (0.01fr -> 1fr) y el centro se encoge (10fr -> 1.3fr).
  // Esto hace que los contenedores CREZCAN manteniendo su "gap" intacto.
  tl.to(grid, {
    gridTemplateColumns: '1fr 1.3fr 1.3fr 1fr',
    gridTemplateRows: '1fr 1.5fr 1fr',
    ease: 'power1.inOut',
    duration: 3.5
  }, "start+=2.8");
  
  // --- Y al mismo tiempo los videos internos hacen zoom-out ---
  gridVideos.forEach((video, i) => {
    tl.to(video, {
      scale: 1,
      ease: 'power1.inOut',
      duration: 3.5
    }, `start+=${2.8}`);
  });

  // --- Texto desaparece escalonado ---
  chars.forEach((char, i) => {
    tl.to(char, {
      y: '-120%',
      opacity: 0,
      ease: 'power2.in',
      duration: 0.2
    }, `start+=${4.0 + i * 0.05}`);
  });

  // --- Overlay oscuro se desvanece ---
  tl.to(overlay, {
    opacity: 0,
    ease: 'none',
    duration: 2.0
  }, "start+=4.0");

  // --- Botón Play aparece ---
  tl.to('#cinematicPlay', {
    opacity: 1,
    scale: 1,
    ease: 'back.out(1.7)',
    duration: 0.5
  }, "start+=5.8"); 

})();

/* ─────────────────────────────────────────
   SEC 9 — DATA CARDS (Scrubbed timeline — staggered, scroll-dependent)
───────────────────────────────────────── */
(function initData() {
  const header = document.querySelector('.data-header');
  const clips  = document.querySelectorAll('.data-card-clip');
  const cards  = document.querySelectorAll('.data-card');
  const grid   = document.querySelector('.data-cards-grid');
  if (!clips.length || !grid) return;

  // Each card starts hidden BELOW its overflow:hidden clip
  gsap.set(cards, { y: '105%' });

  // ── Header reveal ──
  if (header) {
    gsap.from(header, {
      opacity: 0,
      y: 50,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  }

  // ── Single scrubbed timeline — cards slide up one after another, then HOLD ──
  // The section pins at the top of the viewport.
  // Cards animate during the first ~65% of scroll travel.
  // The remaining ~35% is a hold so the user can read all 4 cards before continuing.
  let mm = gsap.matchMedia();

  // Desktop (pin and scrub)
  mm.add("(min-width: 769px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.data-section',
        start: 'bottom bottom',
        end:   '+=180%',
        pin:   true,
        scrub: 1.5,
      }
    });

    cards.forEach((card, i) => {
      tl.to(card, {
        y: '0%',
        ease: 'power2.out',
        duration: 0.5,
      }, i * 0.4);
    });

    tl.to({}, { duration: 0.8 });
  });

  // Mobile (no pin, trigger individually)
  mm.add("(max-width: 768px)", () => {
    clips.forEach((clip, i) => {
      const card = cards[i];
      gsap.to(card, {
        scrollTrigger: {
          trigger: clip,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: '0%',
        ease: 'power2.out',
        duration: 0.8,
      });
    });
  });

  // Toggle flip on click for mobile devices
  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Only toggle if we're on a mobile device (where hover is not supported or screen is small)
      if (window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches) {
        card.classList.toggle('flipped');
      }
    });
  });
})();

/* ─────────────────────────────────────────
   SEC 10 — PARTNERS (3D Flip Loop)
───────────────────────────────────────── */
(function initPartnersGrid() {
  const inners = document.querySelectorAll('.partner-inner');
  if (!inners.length) return;

  // Infinite timeline for the flip loop
  const tl = gsap.timeline({ repeat: -1 });

  // 1. Hold initial state for 2.5 seconds
  tl.to({}, { duration: 2.5 });

  // 2. Cascade flip to 180deg (show back face)
  tl.to(inners, {
    rotateX: "+=180",
    duration: 0.8,
    ease: 'power2.inOut',
    stagger: 0.1 // Cascades sequentially left-to-right, top-to-bottom
  });

  // 3. Hold new state for 2.5 seconds
  tl.to({}, { duration: 2.5 });

  // 4. Cascade flip another 180deg (show front face again)
  tl.to(inners, {
    rotateX: "+=180",
    duration: 0.8,
    ease: 'power2.inOut',
    stagger: 0.1
  });
})();

/* ─────────────────────────────────────────
   SEC 11 — TESTIMONIALS TITLE CHARS
───────────────────────────────────────── */
/* ─────────────────────────────────────────
   SEC 11 — TESTIMONIALS (Pin & Flip)
───────────────────────────────────────── */
(function initTestimonials() {
  const section = document.querySelector('.testimonials-section');
  if (!section) return;

  const chars = document.querySelectorAll('.testi-char');
  const c1 = document.getElementById('tc-1');
  const c2 = document.getElementById('tc-2');
  const c3 = document.getElementById('tc-3');
  const c4 = document.getElementById('tc-4');

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=550%',
      pin: true,
      scrub: 1
    }
  });

  // 1. Título cae
  tl.to(chars, {
    y: 0,
    stagger: 0.05,
    duration: 1,
    ease: 'back.out(1.8)'
  });

  // 1.5. Aparece el stack y el texto de scroll solo después de que el título esté en posición
  tl.to(['.testi-stack', '.testi-scroll-more'], {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out'
  });

  // 2. Hold Inicial para leer T1
  tl.to({}, { duration: 0.5 });

  // 3. Sale T1 (Arriba a la Derecha)
  tl.to(c1, {
    xPercent: 200,
    yPercent: -150,
    rotationZ: 25,
    rotationY: 180, // Flip derecha
    rotationX: 10,
    duration: 1
  });

  // 4. Hold T2
  tl.to({}, { duration: 0.5 });

  // 5. Sale T2 (Arriba a la Izquierda)
  tl.to(c2, {
    xPercent: -200,
    yPercent: -150,
    rotationZ: -25,
    rotationY: -180, // Flip izquierda
    rotationX: 10,
    duration: 1
  });

  // 6. Hold T3
  tl.to({}, { duration: 0.5 });

  // 7. Sale T3 (Abajo a la Izquierda)
  tl.to(c3, {
    xPercent: -200,
    yPercent: 150,
    rotationZ: -25,
    rotationY: -180, // Flip izquierda
    rotationX: -10,
    duration: 1
  });

  // 8. Hold final para leer T4
  tl.to({}, { duration: 1.5 });

})();

/* ─────────────────────────────────────────
   SEC 12 — TEAM PARALLAX
───────────────────────────────────────── */
(function initTeam() {
  const teamPhotosArea = document.querySelector('.team-photos-area');
  const photos = document.querySelectorAll('.team-photo');
  const spinner = document.querySelector('.team-spinner');
  
  if (!teamPhotosArea || photos.length === 0) return;

  // Set initial state for photos (Starting centered, covering the spinner)
  gsap.set(photos, {
    y: 0, // Inician exactamente encima del spinner
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    opacity: 1,
    zIndex: (i) => 10 - i // Asegura que Emmanuel (índice 0) esté hasta el frente de todos
  });

  // Fan animation timeline
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.team-spinner-wrapper',
      start: 'top 45%', // Inicia cuando el scroll llega cerca de las fotos
      toggleActions: 'play none none none'
    }
  });

  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

  photos.forEach((photo, i) => {
    let delay = i * 0.3; 
    let finalRotation = [-15, -10, 10, 15][i];
    
    // Definimos la ruta exacta de cada foto basándonos en tu dibujo.
    // Todas siguen la misma línea amarilla de la 'U', pero cada una frena en su estación.
    const isMobile = window.innerWidth <= 768;
    let photoPath;
    
    if (i === 0) {
      // Emmanuel (Arriba Izquierda)
      photoPath = [
        { x: "0vw", y: "0vh" }, 
        { x: "-30vw", y: "30vh" }, 
        { x: "-35vw", y: isMobile ? "55vh" : "70vh" } 
      ];
    } else if (i === 1) {
      // Xalli (Abajo Izquierda)
      photoPath = [
        { x: "0vw", y: "0vh" }, 
        { x: "-30vw", y: "30vh" }, 
        { x: "-45vw", y: "75vh" }, 
        { x: "-15vw", y: isMobile ? "105vh" : "120vh" } 
      ];
    } else if (i === 2) {
      // Alex (Abajo Derecha)
      photoPath = [
        { x: "0vw", y: "0vh" }, 
        { x: "-30vw", y: "30vh" }, 
        { x: "-45vw", y: "75vh" }, 
        { x: "-15vw", y: "145vh" }, 
        { x: "15vw", y: isMobile ? "105vh" : "120vh" }   
      ];
    } else {
      // Ricardo (Arriba Derecha)
      photoPath = [
        { x: "0vw", y: "0vh" }, 
        { x: "-30vw", y: "30vh" }, 
        { x: "-45vw", y: "75vh" }, 
        { x: "-15vw", y: "145vh" }, 
        { x: "35vw", y: isMobile ? "55vh" : "70vh" }    
      ];
    }

    tl.to(photo, {
      motionPath: {
        path: photoPath,
        curviness: 1.5
      },
      // Solo se inclina suavemente (sin girar sobre su propio eje)
      rotation: finalRotation, 
      duration: 1.5 + (i * 0.3), // Duración progresiva para mantener velocidad
      ease: "power1.inOut" 
    }, `start+=${delay}`);
  });
})();

/* ─────────────────────────────────────────────────────────────────────────
   SEC 13 — PRICING (Rotating titles + entrance animations)
───────────────────────────────────────────────────────────────────────── */
(function initPricing() {
  /* === ROTATING TITLES (Showreel-style, infinite loop) === */
  const titles = document.querySelectorAll('.pricing-rotating-title');
  if (!titles.length) return;

  // Make sure first title's chars are visible
  const firstChars = titles[0].querySelectorAll('.p-char-wrap span');
  firstChars.forEach(c => { c.style.transform = 'translateY(0)'; c.style.opacity = '1'; });

  let currentIndex = 0;

  function cycleTitle() {
    const currentTitle = titles[currentIndex];
    const currentChars = currentTitle.querySelectorAll('.p-char-wrap span');
    const nextIndex = (currentIndex + 1) % titles.length;
    const nextTitle = titles[nextIndex];
    const nextChars = nextTitle.querySelectorAll('.p-char-wrap span');

    // Reset next title chars to below
    gsap.set(nextChars, { y: '100%', opacity: 0 });

    const cycleTl = gsap.timeline({
      onComplete: () => {
        currentIndex = nextIndex;
        cycleTitle();
      }
    });

    // Phase 1: Wait visible for 2 seconds
    cycleTl.to({}, { duration: 2 });

    // Phase 2: Current title chars exit UP (staggered L→R)
    currentChars.forEach((char, i) => {
      cycleTl.to(char, {
        y: '-120%',
        opacity: 0,
        ease: 'power2.in',
        duration: 0.15
      }, `exit+=${i * 0.03}`);
    });

    // Phase 3: Next title chars enter FROM BOTTOM (staggered L→R)
    nextChars.forEach((char, i) => {
      cycleTl.to(char, {
        y: '0%',
        opacity: 1,
        ease: 'power2.out',
        duration: 0.15
      }, `enter+=${i * 0.03}`);
    });

    // Small overlap: enter starts 0.1s after exit starts
    cycleTl.addLabel('enter', 'exit+=0.15');
  }

  // Start the cycle after ScrollTrigger fires
  ScrollTrigger.create({
    trigger: '.pricing-section',
    start: 'top 75%',
    onEnter: () => cycleTitle(),
    once: true
  });

  /* === CTA BUTTON HOVER — Showreel-style letter animation === */
  document.querySelectorAll('.plan-cta-btn').forEach(btn => {
    const chars = btn.querySelectorAll('.cta-char-wrap span');
    
    btn.addEventListener('mouseenter', () => {
      // Letters exit up
      gsap.to(chars, {
        y: '-120%',
        opacity: 0,
        stagger: 0.02,
        duration: 0.15,
        ease: 'power2.in',
        onComplete: () => {
          // Then enter from below
          gsap.fromTo(chars,
            { y: '100%', opacity: 0 },
            { y: '0%', opacity: 1, stagger: 0.02, duration: 0.15, ease: 'power2.out' }
          );
        }
      });
    });
  });

  /* === ENTRANCE ANIMATIONS === */
  const planBoxes = document.querySelectorAll('.plan-box');
  const faqBoxes = document.querySelectorAll('.faq-item-box');

  if (planBoxes.length) {
    gsap.from(planBoxes, {
      opacity: 0,
      y: 40,
      stagger: 0.12,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.pricing-container',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  }

  if (faqBoxes.length) {
    const faqMM = gsap.matchMedia();

    // Desktop: slide in from right
    faqMM.add("(min-width: 769px)", () => {
      gsap.from(faqBoxes, {
        opacity: 0,
        x: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.pricing-faq-column',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Mobile: slide in from bottom (no horizontal displacement)
    faqMM.add("(max-width: 768px)", () => {
      gsap.from(faqBoxes, {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.pricing-faq-column',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });
  }
})();

/* ─────────────────────────────────────────
   SEC 14 — CONTACT (Parallax + Pin-Lock)
───────────────────────────────────────── */
(function initContact() {
  const section  = document.querySelector('.contact-section');
  const bgImg    = document.querySelector('.contact-bg-img');
  if (!section) return;

  /* 1. Pin-lock: section sticks at top, user scrolls through it, then releases */
  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: '+=100%',
    pin: true,
    pinSpacing: true,
  });

  /* 2. Parallax on background image */
  if (bgImg) {
    gsap.to(bgImg, {
      y: '-15%',
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  /* 3. Left column elements stagger in */
  const leftEls = section.querySelectorAll('.contact-label, .contact-title, .contact-subtitle, .contact-logo, .contact-quote');
  if (leftEls.length) {
    gsap.from(leftEls, {
      opacity: 0,
      y: 40,
      stagger: 0.1,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none none',
      }
    });
  }

  /* 4. Form card slides in from right */
  const formCard = section.querySelector('.contact-form-card');
  if (formCard) {
    gsap.from(formCard, {
      opacity: 0,
      x: 60,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none none',
      }
    });
  }
})();

/* ─────────────────────────────────────────
   SEC 15 — FOOTER (Curtain reveal from top)
───────────────────────────────────────── */
(function initFooter() {
  const footer       = document.getElementById('footer');
  const footerPhrase = document.querySelector('.footer-phrase');
  const footerBrand  = document.querySelector('.footer-brand-name');

  if (!footer) return;

  /* Footer clips in from top as contact scrolls away */
  gsap.fromTo(footer,
    { clipPath: 'inset(100% 0 0 0)' },
    {
      clipPath: 'inset(0% 0 0 0)',
      ease: 'expo.out',
      duration: 1,
      scrollTrigger: {
        trigger: footer,
        start: 'top bottom',
        end: 'top 60%',
        scrub: 1.5,
      },
    }
  );

  /* Footer phrase entrance */
  if (footerPhrase) {
    gsap.from(footerPhrase, {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: footer,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  }

  /* Footer brand name count-up parallax */
  if (footerBrand) {
    gsap.to(footerBrand, {
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: {
        trigger: footer,
        start: 'top bottom',
        end: 'bottom center',
        scrub: true,
      },
    });
  }
})();

/* ─────────────────────────────────────────
   GLOBAL — Section entrance fade-up
   (fallback for sections without specific init)
───────────────────────────────────────── */
(function initGlobalEntrance() {
  const genericTargets = [
    '.services-label',
    '.services-headline',
    '.portfolio-title',
    '.portfolio-count',
    '.data-subtitle',
    '.partners-label',
    '.team-label',
    '.footer-by',
    '.footer-socials',
  ];

  genericTargets.forEach((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });
  });
})();

/* --- FOOTER FIXED CLIP-PATH REVEAL --- */
(function initFooterReveal() {
  const contactSection = document.getElementById('contacto');
  const footerWrapper = document.getElementById('footer-veil-wrapper');
  if (!contactSection || !footerWrapper) return;

  gsap.to(footerWrapper, {
    height: '102vh',
    ease: 'none',
    scrollTrigger: {
      trigger: contactSection,
      start: 'top top',
      end: '+=100%',
      scrub: true
    }
  });
})();

