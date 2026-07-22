/* ==========================================================================
   Tomato King — Nosotros (About Us) Page
   JavaScript Controller
   ========================================================================== 
   Dependencies:
     - GSAP 3.12.5
     - GSAP ScrollTrigger plugin
     - Lenis (smooth scroll)
   
   Features:
     1. Lenis smooth scroll with GSAP ticker sync
     2. Navbar auto-hide on scroll direction
     3. Sidebar (hamburger menu) toggle with scroll lock
     4. Slogan marquee driven by scroll progress
     5. Process steps hover interaction with nav-bar slider
     6. Hero entrance stagger animation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     0. Scroll Restoration & GSAP Plugin
     ------------------------------------------------------------------ */
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  gsap.registerPlugin(ScrollTrigger);


  /* ------------------------------------------------------------------
     1. Lenis Smooth Scroll
     ------------------------------------------------------------------ 
     Initialize Lenis for buttery-smooth native-feel scrolling and
     hook it into GSAP's ticker so ScrollTrigger stays perfectly in
     sync with the smoothed scroll position.
     ------------------------------------------------------------------ */
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
  });

  // Pipe Lenis's scroll value into ScrollTrigger on every GSAP tick
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Lenis expects milliseconds
  });

  // Prevent GSAP from forcing its own lag-smoothing on Lenis
  gsap.ticker.lagSmoothing(0);


  /* ------------------------------------------------------------------
     2. Navbar Auto-Hide
     ------------------------------------------------------------------ 
     • Top navbar (.navbar) slides out of view when scrolling DOWN
       and reappears when scrolling UP.
     • Bottom navbar (.bottom-nav) fades in when scrolling UP past
       the 80 px threshold and disappears on scroll DOWN or at top.
     • A small dead-zone (80 px) prevents jittery toggling near the
       very top of the page.
     ------------------------------------------------------------------ */
  const navbar    = document.querySelector('.navbar');
  const bottomNav = document.querySelector('.bottom-nav');
  let lastScrollY = 0;

  /**
   * handleNavbarScroll
   * Compares current vs. previous scroll position to determine
   * direction and toggles visibility classes accordingly.
   */
  function handleNavbarScroll() {
    const currentScrollY = window.scrollY;

    // --- Scroll direction detection ---
    const isScrollingDown = currentScrollY > lastScrollY;
    const isPastThreshold = currentScrollY > 80;

    // Top navbar: se oculta al pasar el umbral y NUNCA vuelve (solo vuelve si regresa al top absoluto)
    if (navbar) {
      if (isPastThreshold) {
        navbar.classList.add('nav-hidden');
      } else {
        navbar.classList.remove('nav-hidden');
      }
    }

    // Bottom navbar: show on scroll UP past threshold, hide otherwise
    if (bottomNav) {
      if (!isScrollingDown && isPastThreshold) {
        bottomNav.classList.add('is-visible');
      } else {
        bottomNav.classList.remove('is-visible');
      }
    }

    // Store position for next comparison
    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* ------------------------------------------------------------------
     3. Sidebar Toggle
     ------------------------------------------------------------------ 
     Hamburger (#hamburgerBtn) opens the sidebar by adding the class
     'sidebar-open' to <body>. Close button (#sidebarClose) and the
     Escape key close it. Lenis scroll is locked while the sidebar is
     open so the background page can't scroll underneath.
     ------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sidebarClose = document.getElementById('sidebarClose');
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a');

  /**
   * openSidebar
   * Adds 'sidebar-open' to <body>, locks Lenis, and plays a
   * stagger animation on the sidebar navigation links.
   */
  function openSidebar() {
    document.body.classList.add('sidebar-open');
    lenis.stop(); // Lock smooth scroll while sidebar is open

    // Stagger-animate sidebar links for a polished entrance
    if (sidebarLinks.length) {
      gsap.fromTo(
        sidebarLinks,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.07,
          ease: 'power2.out',
          delay: 0.15,
        }
      );
    }
  }

  /**
   * closeSidebar
   * Removes 'sidebar-open' from <body> and restarts Lenis.
   */
  function closeSidebar() {
    document.body.classList.remove('sidebar-open');
    lenis.start(); // Unlock smooth scroll
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openSidebar);
  }

  if (sidebarClose) {
    sidebarClose.addEventListener('click', closeSidebar);
  }

  // Escape key closes the sidebar from anywhere on the page
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('sidebar-open')) {
      closeSidebar();
    }
  });


  /* ------------------------------------------------------------------
     4. Slogan Marquee (Scroll-Driven) — Section 3
     ------------------------------------------------------------------ 
     The .slogan-track element contains the slogan text repeated twice.
     As the user scrolls through .slogan-section the track translates
     from x: 0% → x: -50%, which — because the text is duplicated —
     creates the illusion of an infinitely looping marquee.
     ------------------------------------------------------------------ */
  const sloganTrack = document.querySelector('.slogan-track');

  if (sloganTrack) {
    // Continuous infinite scroll (base speed)
    const isMobile = window.innerWidth <= 768;
    const baseDuration = isMobile ? 8 : 20; // Faster on mobile (8s vs 20s)

    const marqueeAnim = gsap.to(sloganTrack, {
      x: '-50%',
      ease: 'none',
      duration: baseDuration,
      repeat: -1
    });

    // Speed up when the user scrolls
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        // Calculate scroll velocity multiplier
        const velocity = Math.abs(self.getVelocity() / 150);
        const targetScale = 1 + velocity; // Base speed + scroll speed

        // Tween the timeScale of the marquee animation for a smooth speed up/down
        gsap.to(marqueeAnim, {
          timeScale: targetScale,
          duration: 0.1,
          overwrite: true,
          onComplete: () => {
            // Smoothly return to normal speed when scrolling stops
            gsap.to(marqueeAnim, { timeScale: 1, duration: 0.8 });
          }
        });
      }
    });
  }


  /* ------------------------------------------------------------------
     5. Process Steps Interaction — Section 7
     ------------------------------------------------------------------ 
     Each .process-step has a data-step index (0 – 4). On hover:
       a) The hovered step gains .active, siblings lose it.
       b) The matching .process-image[data-step] gains .active.
       c) The sliding .process-nav-bar smoothly moves to align with
          the hovered step using GSAP.
     
     Initialized with step 0 active by default.
     ------------------------------------------------------------------ */
  const processSteps    = document.querySelectorAll('.process-step');
  const processImages   = document.querySelectorAll('.process-image');
  const processNavBar   = document.querySelector('.process-nav-bar');
  const processStepsWrap = document.querySelector('.process-steps-wrap');

  /**
   * activateStep
   * @param {HTMLElement} step — the .process-step to activate
   * Handles class toggling on steps & images, and moves the nav-bar.
   */
  function activateStep(step) {
    if (!step) return;

    const index = step.getAttribute('data-step');

    // a) Toggle .active on steps
    processSteps.forEach((s) => s.classList.remove('active'));
    step.classList.add('active');

    // b) Toggle .active on corresponding image
    processImages.forEach((img) => img.classList.remove('active'));
    const targetImage = document.querySelector(`.process-image[data-step="${index}"]`);
    if (targetImage) {
      targetImage.classList.add('active');
    }

    // c) Slide the nav-bar to the active step's position
    if (processNavBar && processStepsWrap) {
      const stepTop    = step.offsetTop;                    // Relative to wrapper
      const stepHeight = step.offsetHeight;
      const barHeight  = stepHeight * 0.35;                 // Make the bar 35% of the step height
      const barTop     = stepTop + (stepHeight - barHeight) / 2; // Center it vertically in the step

      gsap.to(processNavBar, {
        top: barTop,
        height: barHeight,
        duration: 0.35,
        ease: 'power2.out',
      });
    }
  }

  // Bind mouseenter on every step (desktop)
  processSteps.forEach((step) => {
    step.addEventListener('mouseenter', () => activateStep(step));
  });

  // ── Mobile accordion: tap to toggle image panel ──────────────────
  if (window.matchMedia('(max-width: 768px)').matches) {
    // On mobile: remove the initial active class so nothing pre-opens
    processSteps.forEach((s) => s.classList.remove('active'));

    processSteps.forEach((step) => {
      step.addEventListener('click', () => {
        const isAlreadyOpen = step.classList.contains('mobile-open');

        // Close all
        processSteps.forEach((s) => s.classList.remove('mobile-open', 'active'));

        // Toggle: if it was closed, open it; if it was open, leave all closed
        if (!isAlreadyOpen) {
          step.classList.add('mobile-open', 'active');
        }
      });
    });
  }

  // Default: activate the first step on page load (desktop only)
  if (processSteps.length && !window.matchMedia('(max-width: 768px)').matches) {
    activateStep(processSteps[0]);
  }


  /* ------------------------------------------------------------------
     6. Hero Entrance Animation
     ------------------------------------------------------------------ 
     Staggered reveal of hero elements on initial page load.
     Each element fades + slides in with a slight delay cascade
     to create a cinematic first impression.
     ------------------------------------------------------------------ */
  const heroBrandName = document.querySelector('.hero-brand-name');
  const heroTagline   = document.querySelector('.hero-tagline');
  const reelCards     = document.querySelectorAll('.reel-card');
  const socialIcons   = document.querySelector('.social-icons-row');
  const mouseScroll   = document.querySelector('.mouse-scroll-group');

  // .hero-brand-name: fade up
  if (heroBrandName) {
    gsap.fromTo(
      heroBrandName,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power2.out' }
    );
  }

  // .social-icons-row: fade up
  if (socialIcons) {
    gsap.fromTo(
      socialIcons,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' }
    );
  }

  // .hero-tagline: fade up
  if (heroTagline) {
    gsap.fromTo(
      heroTagline,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.7, ease: 'power2.out' }
    );
  }

  // .mouse-scroll-group: fade up last
  if (mouseScroll) {
    gsap.fromTo(
      mouseScroll,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.9, ease: 'power2.out' }
    );
  }

  // .reel-card (videos): stagger scale + fade in
  if (reelCards.length) {
    gsap.fromTo(
      reelCards,
      { opacity: 0, scale: 0.9, y: 40 },
      { opacity: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.1, delay: 0.4, ease: 'power3.out' }
    );
  }


  /* ------------------------------------------------------------------
     7. Team Collage — Scroll-Triggered Scatter Animation
     ------------------------------------------------------------------ 
     All 4 photos start stacked at center (opacity 0, scale 0.6).
     When the section scrolls into view, each photo spins on its own
     axis multiple times while flying outward to its scattered position.
     ------------------------------------------------------------------ */
  const collagePhotos = document.querySelectorAll('.collage-photo');

  if (collagePhotos.length) {
    // Helper: parse CSS unit values like "-38vw" or "24vh"
    function parseCSSUnit(value) {
      const num = parseFloat(value);
      const unit = value.replace(/[0-9.\-]/g, '');
      if (unit === 'vw') return (num / 100) * window.innerWidth;
      if (unit === 'vh') return (num / 100) * window.innerHeight;
      return num; // px fallback
    }

    collagePhotos.forEach((photo, i) => {
      const isMobile = window.innerWidth <= 768;

      // Mobile-only position overrides for aesthetic scatter
      // i=0 Alex: higher up | i=1 Xalli: unchanged | i=2 Ricardo: lower | i=3 Emmanuel: unchanged
      const mobileOverrides = [
        { x: '-32vw', y: '-28vh' }, // Alex — more up to clear center text
        { x:  '32vw', y: '-10vh' }, // Xalli — stays exactly as is
        { x: '-18vw', y:  '42vh' }, // Ricardo — a bit lower than Emmanuel
        { x:  '18vw', y:  '30vh' }, // Emmanuel — unchanged
      ];

      let finalX, finalY;
      if (isMobile && mobileOverrides[i]) {
        finalX = parseCSSUnit(mobileOverrides[i].x);
        finalY = parseCSSUnit(mobileOverrides[i].y);
      } else {
        finalX = parseCSSUnit(photo.dataset.finalX || '0');
        finalY = parseCSSUnit(photo.dataset.finalY || '0');
      }

      const finalRotate = parseFloat(photo.dataset.finalRotate || '0');
      const spins = parseInt(photo.dataset.spins || '2', 10);
      const ySpins = spins * 360;

      // Set initial state: centered, small, invisible
      gsap.set(photo, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotation: 0,
        rotationY: 0,
        transformPerspective: 1000,
        scale: 0.6,
        opacity: 0,
      });

      // Create the animation
      gsap.to(photo, {
        x: finalX,
        y: finalY,
        rotationY: ySpins,
        rotation: finalRotate,
        scale: 1,
        opacity: 1,
        duration: 1.4,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.nosotros-team-section',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }


  /* ------------------------------------------------------------------
     8. CTA Arc Carousel — Infinite Loop on Elliptical Path
     ------------------------------------------------------------------ 
     GEOMETRY:
     - Ellipse center is placed far BELOW the section bottom so the
       visible portion of the ellipse is just the top arc — this gives
       the tall, arched shape seen in the reference image.
     - rx (horizontal radius) = ~70% of section width
     - ry (vertical radius) = very large (150% of section height) so
       the curvature at the top is gentle/wide, like a proper arch.
     
     INFINITE LOOP:
     - We maintain a single float "offset" that advances each frame.
     - Each of N slots maps to an angle: angle_i = startAngle + (i/N)*arcSpan + offset
     - No opacity toggling — items are always visible; the wrap is
       seamless because the math is continuous modular arithmetic.
     ------------------------------------------------------------------ */
  const arcItems = document.querySelectorAll('.arc-item');
  const arcSection = document.querySelector('.cta-arc-section');

  if (arcItems.length && arcSection) {
    const N = arcItems.length;

    // Arc configuration
    const ARC_SPAN   = 360;  // 360 grados para dar la vuelta completa (invisible por debajo)
    const START_DEG  = -180; // Inicia desde abajo a la izquierda, da la vuelta por arriba y termina abajo a la derecha
    const BASE_SPEED = 7;    // degrees per second (clockwise) - Velocidad base más lenta

    // Geometry — updated on resize
    let CX, CY, baseRadius, W, H;
    let radiusExpansion = 0; // Se expande con el scroll

    function recalc() {
      W  = arcSection.offsetWidth;
      H  = arcSection.offsetHeight;
      CX = W / 2;

      const isMobile = W <= 768;

      if (isMobile) {
        // On mobile: the MAX radius should be ~38% of screen (or 160).
        // Start much smaller (50% of max) so the scroll-opening animation is very dramatic.
        const maxMobileRadius = Math.min(W * 0.38, 160);
        baseRadius = maxMobileRadius * 0.50; 
      } else {
        // Desktop: original calculation
        baseRadius = Math.max(W * 0.20, 300);
      }
      
      // Obtenemos la posición real del bloque de texto en la pantalla
      const contentEl = document.querySelector('.cta-arc-center');
      let textTopY = H * 0.5; // fallback
      if (contentEl) {
        const sectionRect = arcSection.getBoundingClientRect();
        const contentRect = contentEl.getBoundingClientRect();
        textTopY = contentRect.top - sectionRect.top;
      }

      // Gap between horseshoe crest and text block: smaller on mobile
      const archGap = isMobile ? 100 : 280;
      const archCrestY = textTopY - archGap;
      
      CY = archCrestY + baseRadius;
    }
    recalc();
    window.addEventListener('resize', recalc);

    let offset   = 0;   // rolling angle offset (degrees), advances each frame
    let boost    = 0;   // extra speed injected by scroll
    let entryPct = 0;   // 0→1 as section enters viewport (for scale-in effect)

    const D2R = Math.PI / 180;

    function tick(now) {
      window.radiusExpansion = radiusExpansion;
      const dt = Math.min((now - (tick._last || now)) / 1000, 0.05);
      tick._last = now;

      // Velocidad influenciada por inercia del scroll
      // Base speed is faster on mobile so movement is more noticeable
      const currentBaseSpeed = W <= 768 ? 20 : BASE_SPEED;
      offset += (currentBaseSpeed + boost * 3) * dt;
      
      boost  *= 0.94;
      if (Math.abs(boost) < 0.05) boost = 0;

      const scaleBase = 0.95 + 0.05 * entryPct;

      arcItems.forEach((item, i) => {
        // Each item occupies a slot; slots are evenly spaced across the arc span.
        const slotAngle = START_DEG + ((i / N) * ARC_SPAN) + (offset % ARC_SPAN);

        // Wrap slotAngle back into [START_DEG, START_DEG + ARC_SPAN)
        const a = ((slotAngle - START_DEG) % ARC_SPAN + ARC_SPAN) % ARC_SPAN + START_DEG;

        let currentRadius = baseRadius + radiusExpansion;
        let dynamicCY = CY + radiusExpansion;

        // Convert to cartesian on ellipse
        const rad = a * D2R;
        const x   = CX + currentRadius * Math.sin(rad);    
        const y   = dynamicCY - currentRadius * Math.cos(rad);     

        // Permitimos que las imágenes bajen casi en vertical (hasta los 90 grados)
        // para que el arco se vea como herradura (pronunciado) y no aplastado.
        let opacity = 1;
        if (a < -85) {
          opacity = 1 - ((-85 - a) / 15); // Se desvanece entre -85 y -100
        } else if (a > 85) {
          opacity = 1 - ((a - 85) / 15);  
        }
        opacity = Math.max(0, Math.min(1, opacity));

        // Tilt each card tangentially to the arc
        const tiltDeg = a;

        item.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${tiltDeg}deg) scale(${scaleBase})`;
        item.style.opacity = opacity;
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // Inercia de velocidad
    ScrollTrigger.create({
      trigger: '.cta-arc-section',
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        const v = self.getVelocity();
        // Multiplier increased to 0.02 on mobile to make acceleration more sensitive
        const multiplier = W <= 768 ? 0.025 : 0.005;
        boost += v * multiplier;
        
        // Allow higher max speed on mobile if needed
        const maxBoost = W <= 768 ? 100 : 60;
        boost  = Math.max(-maxBoost, Math.min(maxBoost, boost));
      },
    });

    // Expansión del radio conforme el scroll entra a la sección
    ScrollTrigger.create({
      trigger: '.cta-arc-section',
      start: 'top 80%',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        // On mobile: base is 50% of max. We expand by 160% of base (1.6) 
        // to reach a final size that is 130% of the original maxMobileRadius.
        const expansionFactor = W <= 768 ? 1.6 : 0.70;
        radiusExpansion = self.progress * (baseRadius * expansionFactor);
      }
    });



    // Scale-in as section enters (95% → 100%)
    ScrollTrigger.create({
      trigger: '.cta-arc-section',
      start: 'top bottom',
      end:   'top 40%',
      scrub: true,
      onUpdate(self) { entryPct = self.progress; },
    });

    // Solución para Live Server / Hot Reload: 
    // Cuando el CSS cambia (como el ancho de las imágenes), el DOM muta pero la ventana no cambia de tamaño, 
    // lo que rompe los cálculos de GSAP ScrollTrigger. Esto fuerza una recarga interna de GSAP.
    const ro = new ResizeObserver(() => {
      ScrollTrigger.refresh();
      recalc();
    });
    ro.observe(arcSection);
  }

}); // end DOMContentLoaded
