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
          { id: 'partner-impulsa', label: '1. Impulsa', defaultSrc: 'assets/media/logos/impulsa.webp', type: 'img' },
          { id: 'partner-perisur', label: '2. Perisur', defaultSrc: 'assets/media/logos/perisur.webp', type: 'img' },
          { id: 'partner-nogal', label: '3. Nogal', defaultSrc: 'assets/media/logos/nogal.webp', type: 'img' },
          { id: 'partner-housesin', label: '4. Housesin', defaultSrc: 'assets/media/logos/housesin.webp', type: 'img' },
          { id: 'partner-ecoclimas', label: '5. Ecoclimas', defaultSrc: 'assets/media/logos/ecoclimas.webp', type: 'img' },
          { id: 'partner-citicinemas', label: '6. Citicinemas', defaultSrc: 'assets/media/logos/citicinemas.webp', type: 'img' },
          { id: 'partner-chevron', label: '7. Chevron', defaultSrc: 'assets/media/logos/chevron.webp', type: 'img' },
          { id: 'partner-maja', label: '8. Maja', defaultSrc: 'assets/media/logos/maja.webp', type: 'img' },
          { id: 'partner-puntadiamante', label: '9. Punta Diamante', defaultSrc: 'assets/media/logos/punta-diamante.webp', type: 'img' },
          { id: 'partner-iconika', label: '10. Iconika', defaultSrc: 'assets/media/logos/iconika.webp', type: 'img' },
          { id: 'partner-almarena', label: '11. Almarena', defaultSrc: 'assets/media/logos/almarena.webp', type: 'img' },
          { id: 'partner-sonterra', label: '12. Sonterra', defaultSrc: 'assets/media/logos/sonterra.webp', type: 'img' },
          { id: 'partner-villanova', label: '13. Villanova', defaultSrc: 'assets/media/logos/villanova.webp', type: 'img' },
          { id: 'partner-montanesa', label: '14. Montañesa', defaultSrc: 'assets/media/logos/montanesa.webp', type: 'img' },
          { id: 'partner-carena', label: '15. Carena', defaultSrc: 'assets/media/logos/carena.webp', type: 'img' },
          { id: 'logo-madeira', label: 'Madeira Residencial (Portafolio card 1)', defaultSrc: 'assets/media/v2/logos/madeira-white.png', type: 'img' },
          { id: 'logo-brincobebetos', label: 'Brincobebetos (Portafolio card 2)', defaultSrc: 'assets/media/v2/logos/bebetos-white.png', type: 'img' },
          { id: 'logo-carmel', label: 'Carmel Residencial (Portafolio card 3)', defaultSrc: 'assets/media/v2/logos/carmel-white.png', type: 'img' },
          { id: 'logo-casa-barrica', label: 'Casa Barrica (Portafolio card 4)', defaultSrc: 'assets/media/logo-casa-barrica.png', type: 'img' },
          { id: 'logo-haciendas-lagunillas', label: 'Haciendas Lagunillas (Portafolio card 2)', defaultSrc: 'assets/media/logo-haciendas-lagunillas.png', type: 'img' },
          { id: 'partner-arboleda', label: '16. Arboleda', defaultSrc: 'assets/media/logos/arboleda.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'brand-team',
        sectionLabel: 'Fotos del Equipo',
        items: [
          { id: 'team-emmanuel', label: 'Emmanuel Moreno', defaultSrc: 'assets/media/equipo/emmanuel-moreno.webp', type: 'img' },
          { id: 'team-xalli', label: 'Xalli Moreno', defaultSrc: 'assets/media/equipo/xalli-moreno.webp', type: 'img' },
          { id: 'team-ricardo', label: 'Ricardo Rodriguez', defaultSrc: 'assets/media/equipo/ricardo-rodriguez.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'brand-textures',
        sectionLabel: 'Texturas y Fondos',
        items: [
          { id: 'texture-madera', label: 'Fondo Madera (Contacto)', defaultSrc: 'assets/media/textura-madera.webp', type: 'img' },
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
          { id: 'idx-mission-1', label: 'Misión 1 (Madeira)', defaultSrc: 'assets/media/v2/mision-madeira-talento.webp', type: 'img' },
          { id: 'idx-mission-2', label: 'Misión 2 (Mike\'s Barber)', defaultSrc: 'assets/media/v2/mision-mikes-barber.webp', type: 'img' },
          { id: 'idx-mission-3', label: 'Misión 3 (Jorge)', defaultSrc: 'assets/media/v2/mision-jorge-brincobebetos.webp', type: 'img' },
          { id: 'idx-mission-4', label: 'Misión 4 (Carmel)', defaultSrc: 'assets/media/v2/mision-carmel-torre.webp', type: 'img' },
          { id: 'idx-mission-5', label: 'Misión 5 (Casa Barrica)', defaultSrc: 'assets/media/v2/mision-casa-barrica.webp', type: 'img' },
          { id: 'idx-mission-6', label: 'Misión 6 (KOVA)', defaultSrc: 'assets/media/v2/mision-kova-alberca.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-services',
        sectionLabel: 'Servicios — Cards',
        items: [
          { id: 'idx-service-001', label: 'Servicio 001 Marketing (Carmel)', defaultSrc: 'assets/media/v2/servicio-marketing-carmel.webp', type: 'img' },
          { id: 'idx-service-002', label: 'Servicio 002 Redes (Jorge, Brincobebetos)', defaultSrc: 'assets/media/v2/servicio-redes-jorge-brincobebetos.webp', type: 'img' },
          { id: 'idx-service-003', label: 'Servicio 003 Branding (identidades)', defaultSrc: 'assets/media/v2/servicio-branding-identidades.webp', type: 'img' },
          { id: 'idx-service-004', label: 'Servicio 004 Diseño web (EM Homes, Otro Plan)', defaultSrc: 'assets/media/v2/servicio-web-portal-em-homes-otro-plan.webp', type: 'img' },
          { id: 'idx-service-005', label: 'Servicio 005 IA (asistente EM Homes)', defaultSrc: 'assets/media/v2/servicio-ia-asistente-em-homes.webp', type: 'img' },
          { id: 'idx-service-curtain', label: 'Cortina de servicios (Carmel)', defaultSrc: 'assets/media/v2/servicios-cortina-carmel.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-portfolio',
        sectionLabel: 'Portafolio — Previews',
        items: [
          { id: 'idx-proj1-bg', label: 'Proyecto 01 Fondo (Madeira)', defaultSrc: 'assets/media/v2/proyecto-madeira.webp', type: 'img' },
          { id: 'idx-proj1-inner', label: 'Proyecto 01 Interior (Madeira)', defaultSrc: 'assets/media/v2/proyecto-madeira.webp', type: 'img' },
          { id: 'idx-proj2-bg', label: 'Proyecto 02 Fondo (Brincobebetos)', defaultSrc: 'assets/media/v2/proyecto-brincobebetos.webp', type: 'img' },
          { id: 'idx-proj2-inner', label: 'Proyecto 02 Interior (Brincobebetos)', defaultSrc: 'assets/media/v2/proyecto-brincobebetos.webp', type: 'img' },
          { id: 'idx-proj3-bg', label: 'Proyecto 03 Fondo (Carmel)', defaultSrc: 'assets/media/v2/proyecto-carmel.webp', type: 'img' },
          { id: 'idx-proj3-inner', label: 'Proyecto 03 Interior (Carmel)', defaultSrc: 'assets/media/v2/proyecto-carmel.webp', type: 'img' },
          { id: 'idx-proj4-bg', label: 'Proyecto 04 Fondo (Mike\'s Barber)', defaultSrc: 'assets/media/v2/proyecto-mikes-barber.webp', type: 'img' },
          { id: 'idx-proj4-inner', label: 'Proyecto 04 Interior (Mike\'s Barber)', defaultSrc: 'assets/media/v2/proyecto-mikes-barber.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-testimonials',
        sectionLabel: 'Testimonios — Avatares',
        items: [
          { id: 'idx-testi-1-avatar', label: 'Avatar testimonio 1 (Impulsa)', defaultSrc: 'assets/media/logos/impulsa.webp', type: 'img' },
          { id: 'idx-testi-2-avatar', label: 'Avatar testimonio 2 (Citicinemas)', defaultSrc: 'assets/media/logos/citicinemas.webp', type: 'img' },
          { id: 'idx-testi-3-avatar', label: 'Avatar testimonio 3 (Perisur)', defaultSrc: 'assets/media/logos/perisur.webp', type: 'img' },
          { id: 'idx-testi-4-avatar', label: 'Avatar testimonio 4 (Chevron)', defaultSrc: 'assets/media/logos/chevron.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'idx-cinematic',
        sectionLabel: 'Showreel — Videos',
        items: [
          { id: 'idx-cin-hero', label: 'Showreel principal', defaultSrc: 'assets/media/v2/showreel-king-tomato-2026.mp4', type: 'video' },
          { id: 'idx-cin-grid-1', label: 'Grid 1 (Madeira amenidades)', defaultSrc: 'assets/media/v2/reel-grid-madeira-alberca.mp4', type: 'video' },
          { id: 'idx-cin-grid-2', label: 'Grid 2 (Mike\'s Barber)', defaultSrc: 'assets/media/v2/reel-grid-mikes-barber.mp4', type: 'video' },
          { id: 'idx-cin-grid-3', label: 'Grid 3 (Brincobebetos)', defaultSrc: 'assets/media/v2/reel-grid-brincobebetos.mp4', type: 'video' },
          { id: 'idx-cin-grid-4', label: 'Grid 4 (Carmel amenidades)', defaultSrc: 'assets/media/v2/reel-grid-carmel-amenidades.mp4', type: 'video' },
          { id: 'idx-cin-grid-5', label: 'Grid 5 (KOVA)', defaultSrc: 'assets/media/v2/reel-grid-kova.mp4', type: 'video' },
          { id: 'idx-cin-grid-6', label: 'Grid 6 (Carmel cinematográfico)', defaultSrc: 'assets/media/v2/reel-grid-carmel.mp4', type: 'video' },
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
          { id: 'nos-reel-1', label: 'Reel 1 (Madeira)', defaultSrc: 'assets/media/v2/reel-madeira-escalera.webp', type: 'img' },
          { id: 'nos-reel-2', label: 'Reel 2 (Mike\'s Barber)', defaultSrc: 'assets/media/v2/reel-mikes-barber.webp', type: 'img' },
          { id: 'nos-reel-3', label: 'Reel 3 (Brincobebetos)', defaultSrc: 'assets/media/v2/reel-bebetos-donxu.webp', type: 'img' },
          { id: 'nos-reel-4', label: 'Reel 4 (Carmel)', defaultSrc: 'assets/media/v2/reel-carmel-torre.webp', type: 'img' },
          { id: 'nos-reel-5', label: 'Reel 5 (Babam)', defaultSrc: 'assets/media/v2/reel-babam.webp', type: 'img' },
          { id: 'nos-reel-6', label: 'Reel 6 (Jorge)', defaultSrc: 'assets/media/v2/reel-jorge.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'nos-video',
        sectionLabel: 'Video del Proceso',
        items: [
          { id: 'nos-video-puente', label: 'Video proceso (Carmel)', defaultSrc: 'assets/media/v2/video-proceso-carmel.mp4', type: 'video' },
        ]
      },
      {
        sectionId: 'nos-process',
        sectionLabel: 'Proceso — Fotos de Pasos',
        items: [
          { id: 'nos-process-1', label: 'Proceso 01 Descubrir', defaultSrc: 'assets/media/v2/proceso-01-descubrir.webp', type: 'img' },
          { id: 'nos-process-2', label: 'Proceso 02 Planificar', defaultSrc: 'assets/media/v2/proceso-02-planificar.webp', type: 'img' },
          { id: 'nos-process-3', label: 'Proceso 03 Ejecutar', defaultSrc: 'assets/media/v2/proceso-03-ejecutar.webp', type: 'img' },
          { id: 'nos-process-4', label: 'Proceso 04 Colaborar', defaultSrc: 'assets/media/v2/proceso-04-colaborar.webp', type: 'img' },
          { id: 'nos-process-5', label: 'Proceso 05 Refinar', defaultSrc: 'assets/media/v2/proceso-05-refinar.webp', type: 'img' },
        ]
      },
      {
        sectionId: 'nos-arc',
        sectionLabel: 'CTA — Carrusel en Arco',
        items: [
          { id: 'nos-arc-1', label: 'Arc Card 1', defaultSrc: 'assets/media/v2/arco-01.webp', type: 'img' },
          { id: 'nos-arc-2', label: 'Arc Card 2', defaultSrc: 'assets/media/v2/arco-02.webp', type: 'img' },
          { id: 'nos-arc-3', label: 'Arc Card 3', defaultSrc: 'assets/media/v2/arco-03.webp', type: 'img' },
          { id: 'nos-arc-4', label: 'Arc Card 4', defaultSrc: 'assets/media/v2/arco-04.webp', type: 'img' },
          { id: 'nos-arc-5', label: 'Arc Card 5', defaultSrc: 'assets/media/v2/arco-05.webp', type: 'img' },
          { id: 'nos-arc-6', label: 'Arc Card 6', defaultSrc: 'assets/media/v2/arco-06.webp', type: 'img' },
          { id: 'nos-arc-7', label: 'Arc Card 7', defaultSrc: 'assets/media/v2/arco-07.webp', type: 'img' },
          { id: 'nos-arc-8', label: 'Arc Card 8', defaultSrc: 'assets/media/v2/arco-08.webp', type: 'img' },
          { id: 'nos-arc-9', label: 'Arc Card 9', defaultSrc: 'assets/media/v2/arco-09.webp', type: 'img' },
          { id: 'nos-arc-10', label: 'Arc Card 10', defaultSrc: 'assets/media/v2/arco-10.webp', type: 'img' },
          { id: 'nos-arc-11', label: 'Arc Card 11', defaultSrc: 'assets/media/v2/arco-11.webp', type: 'img' },
          { id: 'nos-arc-12', label: 'Arc Card 12', defaultSrc: 'assets/media/v2/arco-12.webp', type: 'img' },
          { id: 'nos-arc-13', label: 'Arc Card 13', defaultSrc: 'assets/media/v2/arco-13.webp', type: 'img' },
          { id: 'nos-arc-14', label: 'Arc Card 14', defaultSrc: 'assets/media/v2/arco-14.webp', type: 'img' },
          { id: 'nos-arc-15', label: 'Arc Card 15', defaultSrc: 'assets/media/v2/arco-15.webp', type: 'img' },
          { id: 'nos-arc-16', label: 'Arc Card 16', defaultSrc: 'assets/media/v2/arco-16.webp', type: 'img' },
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
          { id: 'port-card1-bg', label: 'Card 1 Madeira — Fondo', defaultSrc: 'assets/media/v2/portafolio-madeira.webp', type: 'img' },
          { id: 'port-card2-bg', label: 'Card 2 Brincobebetos — Fondo', defaultSrc: 'assets/media/v2/portafolio-brincobebetos.webp', type: 'img' },
          { id: 'port-card3-bg', label: 'Card 3 Carmel — Fondo', defaultSrc: 'assets/media/v2/portafolio-carmel.webp', type: 'img' },
          { id: 'port-card4-bg', label: 'Card 4 Casa Barrica — Fondo', defaultSrc: 'assets/media/v2/portafolio-casa-barrica.webp', type: 'img' },
        ]
      },
    ]
  },
];

// --- AUTHENTICATION ---
const EXPECTED_HASH = "f0c8e8bdfa1ee4d0e12e153034ae13b0ae2c036f2e15a2c12962c6573f3f2382"; // SHA-256 de la contraseña. Para cambiarla ver CAMBIOS-WEB-DIC-2026.md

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
    const request = indexedDB.open(DB_NAME, 2);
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
  const note = document.createElement('div');
  note.className = 'section-card';
  note.style.cssText = 'padding:14px 18px;font-size:13px;line-height:1.5;border-left:4px solid #164c4a;';
  note.innerHTML = '<strong>Cómo funciona:</strong> los cambios se guardan solo en este navegador para que los previsualices (Vista Previa). Para publicarlos: <strong>Exportar .zip</strong> → copia su contenido encima del repositorio → commit y push. Las imágenes se optimizan solas al subirlas.';
  contentArea.appendChild(note);
  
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
        <div class="card-path" style="font-size:11px;opacity:.6;word-break:break-all;margin:2px 0 4px;">${decodeURIComponent(item.defaultSrc)}</div>
        <div class="card-size" style="font-size:11px;opacity:.75;margin-bottom:4px;">${isModified ? 'Modificada en este navegador' : ''}</div>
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

// --- OPTIMIZACIÓN AUTOMÁTICA DE IMÁGENES ---
// Toda imagen que subas se redimensiona y se convierte al formato del archivo
// original del sitio (WebP, JPG o PNG), con el mismo nombre. Así el ZIP
// exportado se puede copiar encima del repositorio sin tocar el HTML.
function targetInfo(item) {
  const path = decodeURIComponent(item.defaultSrc || '');
  const name = path.split('/').pop();
  const ext = (name.split('.').pop() || '').toLowerCase();
  return { path, name, ext };
}

function optimizeImage(file, item) {
  const { name, ext } = targetInfo(item);
  const mime = ext === 'png' ? 'image/png' : (ext === 'jpg' || ext === 'jpeg') ? 'image/jpeg' : 'image/webp';
  const isLogo = item.id.startsWith('logo') || item.id.startsWith('partner');
  const maxSide = isLogo ? 1000 : (item.id.includes('curtain') || item.id.includes('proj') ? 1920 : 1400);
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) return resolve(file);
        resolve(new File([blob], name || file.name, { type: mime }));
      }, mime, 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

function formatKB(bytes) {
  return bytes > 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.round(bytes / 1024) + ' KB';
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

  let finalFile = file;
  if (item.type === 'img' && file.type !== 'image/gif' && file.type !== 'image/svg+xml') {
    finalFile = await optimizeImage(file, item);
  } else if (item.type === 'video') {
    if (file.size > 15 * 1048576) {
      showToast('Video de ' + formatKB(file.size) + '. Para web conviene menos de 10 MB, 720p y sin audio.', 'error');
    }
    const { name, ext } = targetInfo(item);
    const upExt = (file.name.split('.').pop() || '').toLowerCase();
    if (upExt === ext && name) finalFile = new File([file], name, { type: file.type });
  }

  await saveImage(item.id, finalFile);

  const blobUrl = URL.createObjectURL(finalFile);
  modifiedImagesMap.set(item.id, { url: blobUrl, file: finalFile, filename: finalFile.name });

  card.classList.add('modified');
  const preview = card.querySelector('.img-preview-container').firstElementChild;
  preview.src = blobUrl;
  const sizeEl = card.querySelector('.card-size');
  if (sizeEl) sizeEl.textContent = 'Nuevo: ' + formatKB(finalFile.size) + (finalFile.size < file.size ? ' (antes ' + formatKB(file.size) + ')' : '');

  showToast('Archivo actualizado y optimizado (' + formatKB(finalFile.size) + ')', 'success');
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
    let needsHtmlChange = false;
    const decoded = decodeURIComponent(originalPath);
    if (originalPath.startsWith('http')) {
      zipPath = 'uploads/' + item.id + '-' + item.filename;
      needsHtmlChange = true;
    } else {
      const parts = decoded.split('/');
      const folder = parts.slice(0, -1).join('/');
      const sameName = parts[parts.length - 1] === item.filename;
      zipPath = sameName ? decoded : (folder ? folder + '/' : '') + item.filename;
      needsHtmlChange = !sameName;
    }
    zip.file(zipPath, item.blob);
    manifest.items.push({
      id: item.id,
      originalSrc: originalPath,
      zipPath: zipPath,
      reemplazoDirecto: !needsHtmlChange
    });
  });
  
  zip.file('manifest.json', JSON.stringify(manifest, null, 2));
  const pendientes = manifest.items.filter(i => !i.reemplazoDirecto);
  zip.file('LEEME-COMO-APLICAR.txt',
    'CÓMO APLICAR ESTOS CAMBIOS AL SITIO\n\n' +
    '1. Descomprime este ZIP.\n' +
    '2. Copia las carpetas (assets, Recursos, etc.) encima de la carpeta del repositorio King-Tomato-main y acepta reemplazar.\n' +
    '3. Revisa en local, luego haz commit y push con GitHub Desktop. Vercel publica solo.\n\n' +
    (pendientes.length ? 'ATENCIÓN: estos archivos tienen otro nombre o formato que el original y requieren cambiar la ruta en el HTML:\n' + pendientes.map(p => ' - ' + p.id + ': ' + p.zipPath + ' (antes ' + p.originalSrc + ')').join('\n') : 'Todos los archivos reemplazan directamente a los originales. No hace falta tocar el HTML.') + '\n');
  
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
