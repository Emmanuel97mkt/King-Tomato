/* ============================================================
   KING TOMATO — sidebar.js
   Sidebar open/close with page-push effect
   ============================================================ */

(function initSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const hamBtn   = document.getElementById('hamburgerBtn');
  const closeBtn = document.getElementById('sidebarClose');
  const body     = document.body;

  if (!sidebar || !hamBtn) return;

  let isOpen = false;

  /* ─── Open ─── */
  function openSidebar() {
    isOpen = true;
    body.classList.add('sidebar-open');
    hamBtn.classList.add('is-open');

    const isMobile = window.innerWidth <= 768;
    
    /* Stagger sidebar links */
    gsap.fromTo('.sidebar-link', 
      { opacity: 0, x: isMobile ? 0 : 50, y: isMobile ? 20 : 0 },
      { opacity: 1, x: 0, y: 0, stagger: 0.1, duration: 0.6, ease: 'expo.out', delay: 0.2 }
    );

    gsap.fromTo('.sidebar-bottom',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', delay: 0.5 }
    );

    /* Lock body scroll (Lenis stop) */
    if (window.lenis) window.lenis.stop();
    body.style.overflow = 'hidden';
  }

  /* ─── Close ─── */
  function closeSidebar() {
    isOpen = false;
    body.classList.remove('sidebar-open');
    hamBtn.classList.remove('is-open');

    /* Resume scroll */
    if (window.lenis) window.lenis.start();
    body.style.overflow = '';
  }

  /* ─── Toggle ─── */
  function toggleSidebar() {
    if (isOpen) closeSidebar();
    else openSidebar();
  }

  /* ─── Event Listeners ─── */
  hamBtn.addEventListener('click', toggleSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);

  /* Close on Escape key */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeSidebar();
  });
})();
