const IMAGE_REGISTRY = [
  {
    pageId: 'branding',
    pageLabel: '🎨 Branding Global',
    sections: [
      {
        sectionId: 'brand-logos',
        sectionLabel: 'Logos de Marca',
        items: [
          { id: 'logo-verde', label: 'Logo Verde (Principal)', defaultSrc: 'Recursos/Logo%20Verde.png', type: 'img', usedIn: 'Navbar, Sidebar, Hero, Equipo, Pricing Pro, Bottom Nav' },
          { id: 'logo-blanco', label: 'Logo Blanco', defaultSrc: 'Recursos/Logo%20Blanco.png', type: 'img', usedIn: 'Navbar Nosotros, Footer, Pricing Starter, Contacto' },
          { id: 'logo-verde-info', label: 'Logo Verde Info (Splash)', defaultSrc: 'Recursos/Logo%20Verde%20Info.png', type: 'img', usedIn: 'Splash Screen — index.html' },
        ]
      },
      {
        sectionId: 'brand-partners',
        sectionLabel: 'Logos de Clientes / Partners',
        items: [
          { id: 'partner-impulsa', label: '1. Impulsa', defaultSrc: 'Referencias/1. Impulsa.png', type: 'img' },
          { id: 'partner-perisur', label: '2. Perisur', defaultSrc: 'Referencias/2. Perisur.png', type: 'img' },
          { id: 'partner-nogal', label: '3. Nogal', defaultSrc: 'Referencias/3. Nogal.png', type: 'img' },
          { id: 'partner-housesin', label: '4. Housesin', defaultSrc: 'Referencias/4. housesin.png', type: 'img' },
          { id: 'partner-ecoclimas', label: '5. Ecoclimas', defaultSrc: 'Referencias/5. Ecoclimas.png', type: 'img' },
          { id: 'partner-citicinemas', label: '6. Citicinemas', defaultSrc: 'Referencias/6. Citicinemas.png', type: 'img' },
          { id: 'partner-chevron', label: '7. Chevron', defaultSrc: 'Referencias/7. Chevron.png', type: 'img' },
          { id: 'partner-maja', label: '8. Maja', defaultSrc: 'Referencias/8. Maja.png', type: 'img' },
          { id: 'partner-puntadiamante', label: '9. Punta Diamante', defaultSrc: 'Referencias/9. Punta Diamante.png', type: 'img' },
          { id: 'partner-iconika', label: '10. Iconika', defaultSrc: 'Referencias/10. Iconika.png', type: 'img' },
          { id: 'partner-almarena', label: '11. Almarena', defaultSrc: 'Referencias/11. Almarena.png', type: 'img' },
          { id: 'partner-sonterra', label: '12. Sonterra', defaultSrc: 'Referencias/12. Sonterra.png', type: 'img' },
          { id: 'partner-villanova', label: '13. Villanova', defaultSrc: 'Referencias/13. Villanova.png', type: 'img' },
          { id: 'partner-montanesa', label: '14. Montañesa', defaultSrc: 'Referencias/14. Montanesa.png', type: 'img' },
          { id: 'partner-carena', label: '15. Carena', defaultSrc: 'Referencias/15. Carena.png', type: 'img' },
          { id: 'partner-arboleda', label: '16. Arboleda', defaultSrc: 'Referencias/16. Arboleda.png', type: 'img' },
        ]
      },
      {
        sectionId: 'brand-team',
        sectionLabel: 'Fotos del Equipo',
        items: [
          { id: 'team-emmanuel', label: 'Emmanuel Moreno', defaultSrc: 'Referencias/Emmanuel.jpeg', type: 'img' },
          { id: 'team-xalli', label: 'Xalli Moreno', defaultSrc: 'Referencias/Xalli.png', type: 'img' },
          { id: 'team-alex', label: 'Alex Tyler', defaultSrc: 'Referencias/Alex.png', type: 'img' },
          { id: 'team-ricardo', label: 'Ricardo Rodriguez', defaultSrc: 'Referencias/Ricardo.jpeg', type: 'img' },
        ]
      },
      {
        sectionId: 'brand-textures',
        sectionLabel: 'Texturas y Fondos',
        items: [
          { id: 'texture-madera', label: 'Fondo Madera (Contacto)', defaultSrc: 'Recursos/Madera.jpg', type: 'img' },
        ]
      }
    ]
  },
  {
    pageId: 'index',
    pageLabel: '🏠 Inicio',
    sections: [
      {
        sectionId: 'idx-mission',
        sectionLabel: 'Misión — Collage de Fondo',
        items: [
          { id: 'idx-mission-1', label: 'Collage Foto 1 (Creatividad)', defaultSrc: 'https://picsum.photos/seed/creative1/600/800', type: 'img' },
          { id: 'idx-mission-2', label: 'Collage Foto 2 (Ciudad)', defaultSrc: 'https://picsum.photos/seed/urban2/600/800', type: 'img' },
          { id: 'idx-mission-3', label: 'Collage Foto 3 (Oficina)', defaultSrc: 'https://picsum.photos/seed/office3/600/800', type: 'img' },
          { id: 'idx-mission-4', label: 'Collage Foto 4 (Equipo)', defaultSrc: 'https://picsum.photos/seed/team4/600/800', type: 'img' },
          { id: 'idx-mission-5', label: 'Collage Foto 5 (Diseño)', defaultSrc: 'https://picsum.photos/seed/design5/600/800', type: 'img' },
          { id: 'idx-mission-6', label: 'Collage Foto 6 (Marketing)', defaultSrc: 'https://picsum.photos/seed/marketing6/600/800', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-services',
        sectionLabel: 'Servicios — Cards',
        items: [
          { id: 'idx-service-001', label: 'Card 001 — Marketing', defaultSrc: 'https://picsum.photos/seed/marketing7/600/400', type: 'img' },
          { id: 'idx-service-002', label: 'Card 002 — Redes Sociales', defaultSrc: 'https://picsum.photos/seed/social8/600/400', type: 'img' },
          { id: 'idx-service-003', label: 'Card 003 — Branding', defaultSrc: 'https://picsum.photos/seed/brand9/600/400', type: 'img' },
          { id: 'idx-service-004', label: 'Card 004 — Diseño Web', defaultSrc: 'https://picsum.photos/seed/webdesign10/600/400', type: 'img' },
          { id: 'idx-service-005', label: 'Card 005 — IA Automatizaciones', defaultSrc: 'https://picsum.photos/seed/content11/600/400', type: 'img' },
          { id: 'idx-service-curtain', label: 'Cortina Fullscreen (Servicio)', defaultSrc: 'https://picsum.photos/seed/marketing7/1600/900', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-portfolio',
        sectionLabel: 'Portafolio — Previews',
        items: [
          { id: 'idx-proj1-bg', label: 'Proyecto 01 — Fondo (Spark Analytics)', defaultSrc: 'https://picsum.photos/seed/proj1/1600/1200', type: 'img' },
          { id: 'idx-proj1-inner', label: 'Proyecto 01 — Interior (Spark Analytics)', defaultSrc: 'https://picsum.photos/seed/proj1/1600/1200', type: 'img' },
          { id: 'idx-proj2-bg', label: 'Proyecto 02 — Fondo (Nexus Media)', defaultSrc: 'https://picsum.photos/seed/proj2/1600/1200', type: 'img' },
          { id: 'idx-proj2-inner', label: 'Proyecto 02 — Interior (Nexus Media)', defaultSrc: 'https://picsum.photos/seed/proj2/1600/1200', type: 'img' },
          { id: 'idx-proj3-bg', label: 'Proyecto 03 — Fondo (Velo Studios)', defaultSrc: 'https://picsum.photos/seed/proj3/1600/1200', type: 'img' },
          { id: 'idx-proj3-inner', label: 'Proyecto 03 — Interior (Velo Studios)', defaultSrc: 'https://picsum.photos/seed/proj3/1600/1200', type: 'img' },
          { id: 'idx-proj4-bg', label: 'Proyecto 04 — Fondo (Prism Brand)', defaultSrc: 'https://picsum.photos/seed/proj4/1600/1200', type: 'img' },
          { id: 'idx-proj4-inner', label: 'Proyecto 04 — Interior (Prism Brand)', defaultSrc: 'https://picsum.photos/seed/proj4/1600/1200', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-testimonials',
        sectionLabel: 'Testimonios — Avatares',
        items: [
          { id: 'idx-testi-1-avatar', label: 'Avatar — Laura Cisneros (Impulsa)', defaultSrc: 'https://picsum.photos/seed/tc1/60/60', type: 'img' },
          { id: 'idx-testi-2-avatar', label: 'Avatar — Andrés Velázquez (Citicinemas)', defaultSrc: 'https://picsum.photos/seed/tc2/60/60', type: 'img' },
          { id: 'idx-testi-3-avatar', label: 'Avatar — Valentina Torres (Perisur)', defaultSrc: 'https://picsum.photos/seed/tc3/60/60', type: 'img' },
          { id: 'idx-testi-4-avatar', label: 'Avatar — Miguel Ángel Ruiz (Chevron)', defaultSrc: 'https://picsum.photos/seed/tc4/60/60', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-cinematic',
        sectionLabel: 'Showreel — Videos',
        items: [
          { id: 'idx-cin-hero', label: 'Video Principal (Hero)', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
          { id: 'idx-cin-grid-1', label: 'Video Grid — Superior Izquierdo', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
          { id: 'idx-cin-grid-2', label: 'Video Grid — Superior Derecho', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
          { id: 'idx-cin-grid-3', label: 'Video Grid — Medio Izquierdo', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
          { id: 'idx-cin-grid-4', label: 'Video Grid — Medio Derecho', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
          { id: 'idx-cin-grid-5', label: 'Video Grid — Inferior Izquierdo', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
          { id: 'idx-cin-grid-6', label: 'Video Grid — Inferior Derecho', defaultSrc: 'https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4', type: 'video' },
        ]
      },
    ]
  },
  {
    pageId: 'nosotros',
    pageLabel: '👥 Nosotros',
    sections: [
      {
        sectionId: 'nos-hero-reels',
        sectionLabel: 'Hero — Reels de Fondo',
        items: [
          { id: 'nos-reel-1', label: 'Reel Izquierdo 1', defaultSrc: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&h=600&fit=crop', type: 'img' },
          { id: 'nos-reel-2', label: 'Reel Izquierdo 2', defaultSrc: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop', type: 'img' },
          { id: 'nos-reel-3', label: 'Reel Izquierdo 3', defaultSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop', type: 'img' },
          { id: 'nos-reel-4', label: 'Reel Derecho 1', defaultSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=600&fit=crop', type: 'img' },
          { id: 'nos-reel-5', label: 'Reel Derecho 2', defaultSrc: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=600&fit=crop', type: 'img' },
          { id: 'nos-reel-6', label: 'Reel Derecho 3', defaultSrc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop', type: 'img' },
        ]
      },
      {
        sectionId: 'nos-video',
        sectionLabel: 'Video del Proceso',
        items: [
          { id: 'nos-video-puente', label: 'Video Puente (Proceso)', defaultSrc: 'Recursos/video_puente.mp4', type: 'video' },
        ]
      },
      {
        sectionId: 'nos-process',
        sectionLabel: 'Proceso — Fotos de Pasos',
        items: [
          { id: 'nos-process-1', label: 'Paso 01 — Descubrir y definir', defaultSrc: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=1000&fit=crop', type: 'img' },
          { id: 'nos-process-2', label: 'Paso 02 — Planificación estratégica', defaultSrc: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=1000&fit=crop', type: 'img' },
          { id: 'nos-process-3', label: 'Paso 03 — Ejecución creativa', defaultSrc: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=1000&fit=crop', type: 'img' },
          { id: 'nos-process-4', label: 'Paso 04 — Proceso colaborativo', defaultSrc: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=1000&fit=crop', type: 'img' },
          { id: 'nos-process-5', label: 'Paso 05 — Refinar y mejorar', defaultSrc: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&h=1000&fit=crop', type: 'img' },
        ]
      },
      {
        sectionId: 'nos-arc',
        sectionLabel: 'CTA — Carrusel en Arco',
        items: [
          { id: 'nos-arc-1', label: 'Arc Card 1', defaultSrc: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-2', label: 'Arc Card 2', defaultSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-3', label: 'Arc Card 3', defaultSrc: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-4', label: 'Arc Card 4', defaultSrc: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-5', label: 'Arc Card 5', defaultSrc: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-6', label: 'Arc Card 6', defaultSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-7', label: 'Arc Card 7', defaultSrc: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-8', label: 'Arc Card 8', defaultSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-9', label: 'Arc Card 9', defaultSrc: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-10', label: 'Arc Card 10', defaultSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-11', label: 'Arc Card 11', defaultSrc: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-12', label: 'Arc Card 12', defaultSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-13', label: 'Arc Card 13', defaultSrc: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-14', label: 'Arc Card 14', defaultSrc: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-15', label: 'Arc Card 15', defaultSrc: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300&h=400&fit=crop', type: 'img' },
          { id: 'nos-arc-16', label: 'Arc Card 16', defaultSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop', type: 'img' },
        ]
      },
    ]
  },
  {
    pageId: 'portafolio',
    pageLabel: '💼 Portafolio',
    sections: [
      {
        sectionId: 'port-projects',
        sectionLabel: 'Proyectos — Cards',
        items: [
          { id: 'port-card1-bg', label: 'Housesin — Fondo', defaultSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200', type: 'img' },
          { id: 'port-card2-bg', label: 'Perisur — Fondo', defaultSrc: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200', type: 'img' },
          { id: 'port-card3-bg', label: 'Nogal — Fondo', defaultSrc: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=1200', type: 'img' },
          { id: 'port-card4-bg', label: 'Impulsa — Fondo', defaultSrc: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200', type: 'img' },
        ]
      },
    ]
  },
];

// --- AUTHENTICATION ---
const EXPECTED_HASH = "f0c8e8bdfa1ee4d0e12e153034ae13b0ae2c036f2e15a2c12962c6573f3f2382"; // Darwinbebe13!

async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// --- INDEXEDDB ---
const DB_NAME = 'KingTomatoPanelDB';
const STORE_NAME = 'images';
let db;

function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onerror = (e) => reject('IndexedDB error: ' + e.target.errorCode);
    request.onsuccess = (e) => {
      db = e.target.result;
      resolve(db);
    };
    request.onupgradeneeded = (e) => {
      db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
}

function saveImage(id, file) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const data = {
      id: id,
      blob: file,
      filename: file.name,
      modifiedAt: Date.now()
    };
    const request = store.put(data);
    request.onsuccess = () => {
      updateModifiedCounter();
      resolve();
    };
    request.onerror = (e) => reject(e);
  });
}

function loadImage(id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(id);
    request.onsuccess = () => {
      if (request.result) {
        resolve(request.result);
      } else {
        resolve(null);
      }
    };
    request.onerror = (e) => reject(e);
  });
}

function deleteImage(id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);
    request.onsuccess = () => {
      updateModifiedCounter();
      resolve();
    };
    request.onerror = (e) => reject(e);
  });
}

function getAllModified() {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    request.onsuccess = () => {
      resolve(request.result);
    };
    request.onerror = (e) => reject(e);
  });
}

function clearAll() {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();
    request.onsuccess = () => {
      updateModifiedCounter();
      resolve();
    };
    request.onerror = (e) => reject(e);
  });
}

// --- STATE & UI LOGIC ---
let currentModifiedCount = 0;
let modifiedImagesMap = new Map(); // id -> blobURL

document.addEventListener('DOMContentLoaded', async () => {
  // Check auth
  if (sessionStorage.getItem('kt_panel_auth') !== 'true') {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('login-screen').classList.add('active');
    document.getElementById('dashboard').classList.add('hidden');
  } else {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    initDashboard();
  }

  // Setup Login UI
  const toggleBtn = document.getElementById('toggle-password');
  const passInput = document.getElementById('password-input');
  toggleBtn.addEventListener('click', () => {
    if (passInput.type === 'password') {
      passInput.type = 'text';
      toggleBtn.textContent = '🙈';
    } else {
      passInput.type = 'password';
      toggleBtn.textContent = '👁️';
    }
  });

  document.getElementById('login-btn').addEventListener('click', handleLogin);
  passInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
  
  // Setup Preview Dropdown
  document.getElementById('preview-dropdown').addEventListener('change', (e) => {
    if (e.target.value) {
      window.open(e.target.value, '_blank');
      e.target.value = "";
    }
  });
});

async function handleLogin() {
  const passInput = document.getElementById('password-input');
  const card = document.querySelector('.login-card');
  const hash = await sha256(passInput.value);
  
  if (hash === EXPECTED_HASH) {
    sessionStorage.setItem('kt_panel_auth', 'true');
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    initDashboard();
  } else {
    card.classList.remove('shake');
    void card.offsetWidth; // trigger reflow
    card.classList.add('shake');
    showToast('Contraseña incorrecta', 'error');
  }
}

async function initDashboard() {
  try {
    await initDB();
    await loadModifiedImages();
  } catch (err) {
    console.error('Error inicializando base de datos:', err);
    showToast('Aviso: El almacenamiento local está desactivado o bloqueado. Los cambios no se guardarán.', 'error');
  }
  
  try {
    renderSidebar();
    // Select first page
    loadPage(IMAGE_REGISTRY[0].pageId);
  } catch (err) {
    console.error('Error renderizando UI:', err);
  }
  
  // Setup global buttons
  document.getElementById('logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem('kt_panel_auth');
    location.reload();
  });
  
  document.getElementById('restore-all-btn').addEventListener('click', async () => {
    if (confirm('¿Estás seguro de que quieres restaurar TODAS las imágenes a su estado original? Esto no se puede deshacer.')) {
      await clearAll();
      modifiedImagesMap.clear();
      showToast('Todas las imágenes han sido restauradas');
      loadPage(document.querySelector('.nav-item.active').dataset.page);
    }
  });

  document.getElementById('export-zip-btn').addEventListener('click', exportZip);
  document.getElementById('save-changes-btn').addEventListener('click', () => {
    showToast('Los cambios se guardan automáticamente', 'success');
  });
}

async function loadModifiedImages() {
  const items = await getAllModified();
  modifiedImagesMap.clear();
  items.forEach(item => {
    modifiedImagesMap.set(item.id, {
      url: URL.createObjectURL(item.blob),
      file: item.blob,
      filename: item.filename
    });
  });
  updateModifiedCounter();
}

function updateModifiedCounter() {
  getAllModified().then(items => {
    currentModifiedCount = items.length;
    document.getElementById('modified-counter').textContent = `${currentModifiedCount} imágenes modificadas`;
  }).catch(e => {
    document.getElementById('modified-counter').textContent = `0 imágenes modificadas`;
  });
}

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = '';
  
  IMAGE_REGISTRY.forEach(page => {
    const div = document.createElement('div');
    div.className = 'nav-item';
    div.dataset.page = page.pageId;
    div.innerHTML = page.pageLabel;
    div.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      div.classList.add('active');
      loadPage(page.pageId);
    });
    nav.appendChild(div);
  });
  
  if (nav.firstChild) nav.firstChild.classList.add('active');
}

function loadPage(pageId) {
  const pageData = IMAGE_REGISTRY.find(p => p.pageId === pageId);
  if (!pageData) return;
  
  document.getElementById('current-page-title').textContent = pageData.pageLabel;
  const contentArea = document.getElementById('content-area');
  contentArea.innerHTML = '';
  
  pageData.sections.forEach(section => {
    const secEl = document.createElement('div');
    secEl.className = 'section-card expanded';
    secEl.innerHTML = `
      <div class="section-header">
        <h3>${section.sectionLabel}</h3>
        <span class="toggle-icon">▼</span>
      </div>
      <div class="section-content"></div>
    `;
    
    secEl.querySelector('.section-header').addEventListener('click', () => {
      secEl.classList.toggle('expanded');
    });
    
    const contentEl = secEl.querySelector('.section-content');
    
    section.items.forEach(item => {
      const isModified = modifiedImagesMap.has(item.id);
      const imgSrc = isModified ? modifiedImagesMap.get(item.id).url : item.defaultSrc;
      
      const card = document.createElement('div');
      card.className = `image-card ${isModified ? 'modified' : ''}`;
      card.id = `card-${item.id}`;
      
      let previewHTML = '';
      if (item.type === 'video') {
        previewHTML = `<video src="${imgSrc}" controls muted loop></video>`;
      } else {
        previewHTML = `<img src="${imgSrc}" alt="${item.label}">`;
      }
      
      card.innerHTML = `
        <span class="badge">Modificada</span>
        <div class="img-preview-container" id="drop-${item.id}">
          ${previewHTML}
        </div>
        <div class="card-label">${item.label}</div>
        <input type="file" id="file-${item.id}" accept="${item.type === 'video' ? 'video/*' : 'image/*'}">
        <div class="card-actions">
          <button class="btn-outline btn-change">Cambiar</button>
          <button class="btn-danger restore-btn">Restaurar</button>
        </div>
      `;
      
      // Events
      const fileInput = card.querySelector(`#file-${item.id}`);
      const btnChange = card.querySelector('.btn-change');
      const btnRestore = card.querySelector('.restore-btn');
      const dropZone = card.querySelector(`#drop-${item.id}`);
      
      btnChange.addEventListener('click', () => fileInput.click());
      
      fileInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
          await handleFileUpload(item, e.target.files[0], card);
        }
      });
      
      // Drag and Drop
      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
      });
      dropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
      });
      dropZone.addEventListener('drop', async (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length > 0) {
          await handleFileUpload(item, e.dataTransfer.files[0], card);
        }
      });
      
      btnRestore.addEventListener('click', async () => {
        await deleteImage(item.id);
        modifiedImagesMap.delete(item.id);
        card.classList.remove('modified');
        
        const preview = dropZone.querySelector(item.type === 'video' ? 'video' : 'img');
        preview.src = item.defaultSrc;
        showToast('Imagen restaurada con éxito');
      });
      
      contentEl.appendChild(card);
    });
    
    contentArea.appendChild(secEl);
  });
}

async function handleFileUpload(item, file, card) {
  // Validate type
  if (item.type === 'video' && !file.type.startsWith('video/')) {
    showToast('Por favor, selecciona un archivo de video', 'error');
    return;
  }
  if (item.type === 'img' && !file.type.startsWith('image/')) {
    showToast('Por favor, selecciona un archivo de imagen', 'error');
    return;
  }
  
  await saveImage(item.id, file);
  
  const blobUrl = URL.createObjectURL(file);
  modifiedImagesMap.set(item.id, { url: blobUrl, file: file, filename: file.name });
  
  card.classList.add('modified');
  const preview = card.querySelector('.img-preview-container').firstElementChild;
  preview.src = blobUrl;
  
  showToast('Archivo actualizado correctamente', 'success');
}

// --- EXPORT TO ZIP ---
async function exportZip() {
  const items = await getAllModified();
  if (items.length === 0) {
    showToast('No hay imágenes modificadas para exportar', 'error');
    return;
  }
  
  if (typeof JSZip === 'undefined') {
    showToast('Error: Biblioteca JSZip no cargada', 'error');
    return;
  }
  
  showToast('Generando archivo ZIP...', 'success');
  
  const zip = new JSZip();
  const manifest = {
    generatedAt: new Date().toISOString(),
    modifiedCount: items.length,
    items: []
  };
  
  items.forEach(item => {
    // Find original path to maintain structure
    let originalPath = '';
    let found = false;
    
    for (const page of IMAGE_REGISTRY) {
      for (const section of page.sections) {
        const foundItem = section.items.find(i => i.id === item.id);
        if (foundItem) {
          originalPath = foundItem.defaultSrc;
          found = true;
          break;
        }
      }
      if (found) break;
    }
    
    let zipPath = '';
    if (originalPath.startsWith('http')) {
      zipPath = 'uploads/' + item.id + '-' + item.filename;
    } else {
      // It's a local file like Recursos/Logo.png
      // we maintain the exact path except filename will be the new one?
      // actually, to override we should probably keep original filename if possible, 
      // but if the user uploaded a different file type, we just put it in the same folder.
      const parts = originalPath.split('/');
      const folder = parts.slice(0, -1).join('/');
      zipPath = (folder ? folder + '/' : '') + item.filename;
    }
    
    zip.file(zipPath, item.blob);
    manifest.items.push({
      id: item.id,
      originalSrc: originalPath,
      zipPath: zipPath
    });
  });
  
  zip.file('manifest.json', JSON.stringify(manifest, null, 2));
  
  try {
    const content = await zip.generateAsync({ type: 'blob' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = `king-tomato-images-${new Date().toISOString().split('T')[0]}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exportación completada');
  } catch (err) {
    console.error(err);
    showToast('Error al generar el ZIP', 'error');
  }
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' ? '✅' : '❌';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  
  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentElement) container.removeChild(toast);
    }, 400);
  }, 3000);
}
