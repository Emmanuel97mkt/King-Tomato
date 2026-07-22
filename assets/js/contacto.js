document.addEventListener("DOMContentLoaded", () => {
  // Inicializar Lenis para smooth scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Integrar Lenis con GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time)=>{
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Animaciones de entrada (Hero)
  const tl = gsap.timeline();

  tl.from(".cp-title", {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "expo.out"
  })
  .from(".cp-desc", {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "expo.out"
  }, "-=0.7")
  .from(".cp-social-btn", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "back.out(1.7)"
  }, "-=0.7")
  .from(".cp-form-card", {
    x: 50,
    opacity: 0,
    duration: 1,
    ease: "expo.out"
  }, "-=0.9");

  /* ─── FOOTER VEIL REVEAL ─── */
  const triggerZone = document.querySelector('.contact-page-hero');
  const footerWrapper = document.getElementById('footer-veil-wrapper');
  
  if (triggerZone && footerWrapper) {
    gsap.to(footerWrapper, {
      height: '102vh',
      ease: 'none',
      scrollTrigger: {
        trigger: triggerZone,
        start: 'bottom bottom', // Empieza cuando termina la sección hero
        end: '+=100%',      
        scrub: true,
        pin: true // Mantiene el hero pineado mientras cae el footer
      }
    });
  }
});
