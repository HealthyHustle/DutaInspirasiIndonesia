/* ==========================================================================
   DUTA INSPIRASI INDONESIA — INTERACTIVE DIGITAL EXPERIENCE ENGINE
   Redesigned UI/UX Engine: Deep Red, Dark Maroon, Soft Gold, Off White.
   Cinematic Hero Sequence, Scroll-based Fade In/Out, Precision 38-Province Map.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initNavbar();
  initHeroParticles();
  initHeroScrollFadeEffect();
  initAboutMapNodes();
  initCounterAnimations();
  initJourneyTimeline();
  initLightbox();
  initFounderTypewriter();
  initYouthNetworkCinematicMap();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   1. PRELOADER ENGINE (FEATURING LOGO DUTA INSPIRASI INDONESIA)
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloader-fill');
  const percentText = document.getElementById('preloader-percent');

  if (!preloader || !fill || !percentText) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 6;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);

      fill.style.width = '100%';
      percentText.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('loaded');
        triggerHeroReveal();
      }, 500);
    } else {
      fill.style.width = progress + '%';
      percentText.textContent = progress + '%';
    }
  }, 90);
}

/* --------------------------------------------------------------------------
   2. HERO CINEMATIC ENTRANCE ANIMATION SEQUENCE
   Step 1: Deep Red / Dark Maroon BG
   Step 2: White/Red Ambient Particles
   Step 3: Garuda Pancasila Fade In
   Step 4: Logo Duta Inspirasi Fade In + Scale
   Step 5: "DUTA INSPIRASI INDONESIA" Title Fade In (Pure White)
   Step 6: Tagline Fade In
   Step 7: CTA Button Fade In
   -------------------------------------------------------------------------- */
function triggerHeroReveal() {
  const garudaOfficial = document.getElementById('garuda-hero-official');
  const title = document.getElementById('hero-title');
  const tagline = document.getElementById('hero-tagline');
  const cta = document.getElementById('hero-cta');

  setTimeout(() => { if (garudaOfficial) garudaOfficial.classList.add('revealed'); }, 200);
  setTimeout(() => { if (title) title.classList.add('revealed'); }, 500);
  setTimeout(() => { if (tagline) tagline.classList.add('revealed'); }, 800);
  setTimeout(() => { if (cta) cta.classList.add('revealed'); }, 1100);
}

/* --------------------------------------------------------------------------
   3. HERO SCROLL-BASED FADE OUT / FADE IN EFFECT
   When user scrolls down away from Hero: Opacity 1 -> 0, Scale 1 -> 0.96, Blur 0 -> 4px
   When user scrolls back up into Hero: Opacity 0 -> 1, Scale 0.96 -> 1, Blur 4px -> 0
   -------------------------------------------------------------------------- */
function initHeroScrollFadeEffect() {
  const heroContent = document.getElementById('hero-content-wrapper');
  const heroSec = document.getElementById('hero');
  if (!heroContent || !heroSec) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = heroSec.offsetHeight;

    if (scrollY <= heroHeight) {
      const progress = scrollY / (heroHeight * 0.75); // 0 to 1 as we scroll down
      const clampedProgress = Math.min(Math.max(progress, 0), 1);

      const opacity = 1 - clampedProgress;
      const scale = 1 - (clampedProgress * 0.04); // 1 to 0.96
      const blur = clampedProgress * 4; // 0px to 4px

      heroContent.style.opacity = opacity;
      heroContent.style.transform = `scale(${scale})`;
      heroContent.style.filter = `blur(${blur}px)`;
    }
  });
}

/* --------------------------------------------------------------------------
   4. CUSTOM INTERACTIVE CURSOR
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  function renderFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;

    requestAnimationFrame(renderFollower);
  }
  renderFollower();

  const hoverables = document.querySelectorAll('a, button, input, .tympl-card-maroon, .misi-card-maroon, .counter-card, .upload-dropzone-light');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* --------------------------------------------------------------------------
   5. STICKY NAVBAR & SCROLLSPY ENGINE
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('main-navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section');

  if (!navbar) return;

  const lightSections = ['about', 'journey', 'program-details-1', 'program-details-2', 'thank-you'];

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentSectionId = 'hero';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    if (lightSections.includes(currentSectionId) && scrollY <= 50) {
      navbar.classList.add('on-light-bg');
    } else {
      navbar.classList.remove('on-light-bg');
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      drawer.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        drawer.classList.remove('open');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   6. HERO PARTICLES ENGINE (PURE WHITE & SOFT GOLD DUST ON DEEP RED)
   -------------------------------------------------------------------------- */
function initHeroParticles() {
  const canvas = document.getElementById('garuda-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement.offsetWidth;
  let height = canvas.height = canvas.parentElement.offsetHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  });

  const particles = [];
  const colors = ['rgba(255, 255, 255, 0.7)', 'rgba(212, 175, 55, 0.65)', 'rgba(243, 229, 171, 0.6)', 'rgba(193, 18, 31, 0.5)'];

  for (let i = 0; i < 70; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    });
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fill();
    });

    requestAnimationFrame(loop);
  }
  loop();
}

/* --------------------------------------------------------------------------
   7. ULTRA-PRECISE 38 PROVINCES GEOGRAPHICAL NODES DATA
   Normalized coordinates (0 to 1) relative to gambar/peta indonesia.png image bounds
   -------------------------------------------------------------------------- */
const provinces38Data = [
  // SUMATERA (0 - 9)
  { id: 0, name: 'Aceh', quote: 'Pintu Gerbang Barat Indonesia, melahirkan generasi pemuda berjiwa pejuang.', x: 0.05, y: 0.22 },
  { id: 1, name: 'Sumatera Utara', quote: 'Pusat energi kepemimpinan muda dan keberagaman budaya Nusantara.', x: 0.10, y: 0.31 },
  { id: 2, name: 'Sumatera Barat', quote: 'Tanah intelektual dan cendekiawan muda pembawa gagasan hebat.', x: 0.14, y: 0.46 },
  { id: 3, name: 'Riau', quote: 'Gerbang maritim dan literasi sastra pemuda bernilai tinggi.', x: 0.18, y: 0.38 },
  { id: 4, name: 'Kepulauan Riau', quote: 'Simpul bahari dan konektivitas pemuda tingkat internasional.', x: 0.23, y: 0.35 },
  { id: 5, name: 'Jambi', quote: 'Warisan peradaban dan pusat gerakan kreasi sosial pemuda.', x: 0.20, y: 0.52 },
  { id: 6, name: 'Sumatera Selatan', quote: 'Pusat energi olahraga dan wirausaha muda berdampak nyata.', x: 0.22, y: 0.60 },
  { id: 7, name: 'Bangka Belitung', quote: 'Pesona bahari dan pelestarian lingkungan generasi Gen Z.', x: 0.26, y: 0.56 },
  { id: 8, name: 'Bengkulu', quote: 'Bumi Rafflesia, menyuarakan inspirasi dan karya positif.', x: 0.18, y: 0.61 },
  { id: 9, name: 'Lampung', quote: 'Pintu gerbang Sumatera pembawa semangat pengabdian anak muda.', x: 0.24, y: 0.69 },

  // JAWA & BALI & NUSA TENGGARA (10 - 18)
  { id: 10, name: 'Banten', quote: 'Inovasi industri kreatif dan akselerasi kepemimpinan digital.', x: 0.27, y: 0.77 },
  { id: 11, name: 'DKI Jakarta', quote: 'Pusat diplomasi, jejaring, dan kolaborasi publik internasional.', x: 0.30, y: 0.78 },
  { id: 12, name: 'Jawa Barat', quote: 'Ruang tumbuh bagi anak muda yang terus bergerak, berkarya, dan menginspirasi.', x: 0.33, y: 0.80 },
  { id: 13, name: 'Jawa Tengah', quote: 'Akar budaya, kesantunan, dan pengabdian sosial pemuda.', x: 0.37, y: 0.81 },
  { id: 14, name: 'DI Yogyakarta', quote: 'Kota pelajar dan panggung kreativitas pemuda tanpa batas.', x: 0.38, y: 0.84 },
  { id: 15, name: 'Jawa Timur', quote: 'Semangat pahlawan dan daya cipta teknologi anak muda.', x: 0.42, y: 0.82 },
  { id: 16, name: 'Bali', quote: 'Harmoni tradisi, diplomasi budaya, dan karya internasional.', x: 0.46, y: 0.83 },
  { id: 17, name: 'Nusa Tenggara Barat', quote: 'Gemilang pemuda bahari dan pelopor pariwisata berkelanjutan.', x: 0.50, y: 0.84 },
  { id: 18, name: 'Nusa Tenggara Timur', quote: 'Ketangguhan dan keberanian generasi muda di timur Nusantara.', x: 0.57, y: 0.86 },

  // KALIMANTAN (19 - 23)
  { id: 19, name: 'Kalimantan Barat', quote: 'Simpul toleransi dan pelopor gerakan hijau anak muda.', x: 0.33, y: 0.43 },
  { id: 20, name: 'Kalimantan Tengah', quote: 'Penjaga paru-paru dunia dan kepemimpinan adat kepemudaan.', x: 0.38, y: 0.49 },
  { id: 21, name: 'Kalimantan Selatan', quote: 'Pusat literasi dan perdagangan kreatif generasi muda.', x: 0.42, y: 0.55 },
  { id: 22, name: 'Kalimantan Timur', quote: 'Pusat Ibu Kota Nusantara dan akselerasi masa depan Indonesia.', x: 0.44, y: 0.39 },
  { id: 23, name: 'Kalimantan Utara', quote: 'Pionir energi terbarukan di tapak perbatasan negara.', x: 0.44, y: 0.28 },

  // SULAWESI (24 - 29)
  { id: 24, name: 'Sulawesi Utara', quote: 'Toleransi tinggi dan diplomasi pemuda kawasan Pasifik.', x: 0.58, y: 0.27 },
  { id: 25, name: 'Gorontalo', quote: 'Bumi agrowisata dan gerakan pemberdayaan masyarakat desa.', x: 0.54, y: 0.31 },
  { id: 26, name: 'Sulawesi Tengah', quote: 'Keanekaragaman hayati dan penguat riset kepemudaan.', x: 0.53, y: 0.41 },
  { id: 27, name: 'Sulawesi Barat', quote: 'Generasi bahari dan perancang inovasi ekonomi lokal.', x: 0.51, y: 0.48 },
  { id: 28, name: 'Sulawesi Selatan', quote: 'Pusat maritim dan keberanian generasi pejuang muda.', x: 0.52, y: 0.58 },
  { id: 29, name: 'Sulawesi Tenggara', quote: 'Kekayaan tambang maritim dan inovasi teknologi anak muda.', x: 0.57, y: 0.54 },

  // MALUKU & PAPUA (30 - 37)
  { id: 30, name: 'Maluku Utara', quote: 'Gugusan pulau inspirasi dan pengabdian sosial bahari.', x: 0.65, y: 0.33 },
  { id: 31, name: 'Maluku', quote: 'Bumi rempah dan suara perdamaian anak muda Indonesia.', x: 0.68, y: 0.50 },
  { id: 32, name: 'Papua Barat Daya', quote: 'Pintu konservasi bahari dan pelestarian alam Nusantara.', x: 0.73, y: 0.37 },
  { id: 33, name: 'Papua Barat', quote: 'Pusat kepemimpinan pemuda pelestari keanekaragaman alam.', x: 0.77, y: 0.39 },
  { id: 34, name: 'Papua Tengah', quote: 'Potensi emas peradaban dan pendidikan inklusif anak bangsa.', x: 0.82, y: 0.45 },
  { id: 35, name: 'Papua Pegunungan', quote: 'Ketahanan budaya lokal dan keteguhan pemuda Pegunungan.', x: 0.86, y: 0.48 },
  { id: 36, name: 'Papua', quote: 'Cahaya dari Timur, melahirkan karya positif bagi Indonesia.', x: 0.89, y: 0.42 },
  { id: 37, name: 'Papua Selatan', quote: 'Benteng kedaulatan pangan dan pengabdian di garis perbatasan.', x: 0.89, y: 0.58 }
];

/* Clean Structural Connections Topology */
const cleanConnections = [
  // Sumatera Archipelago Chain
  [0, 1], [1, 3], [3, 2], [3, 4], [2, 5], [5, 6], [5, 8], [6, 7], [6, 9],

  // Java & Nusa Tenggara Arch Chain
  [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18],

  // Kalimantan Cluster
  [19, 20], [20, 21], [20, 22], [22, 23],

  // Sulawesi K-Shape Cluster
  [24, 25], [25, 26], [26, 27], [27, 28], [26, 29],

  // Maluku & Papua Chain
  [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37],

  // Inter-Island Backbone Links
  [15, 21], // Jawa Timur -> Kalsel
  [12, 19], // Jawa Barat -> Kalbar
  [22, 26], // Kaltim -> Sulteng
  [24, 30], // Sulut -> Malut
  [18, 31], // NTT -> Maluku
  [31, 32]  // Maluku -> Papua Barat Daya
];

/* Helper: Calculate Node Coordinates mapped cleanly to Image Bounds */
function getCalculatedMapPoints(canvas, mapImg) {
  if (!canvas || !mapImg) return [];

  const stageRect = canvas.parentElement.getBoundingClientRect();
  const imgRect = mapImg.getBoundingClientRect();

  const scaleX = imgRect.width;
  const scaleY = imgRect.height;
  const offsetX = imgRect.left - stageRect.left;
  const offsetY = imgRect.top - stageRect.top;

  return provinces38Data.map(p => ({
    ...p,
    cx: offsetX + p.x * scaleX,
    cy: offsetY + p.y * scaleY
  }));
}

/* --------------------------------------------------------------------------
   8. PAGE 2 — ABOUT US ACCURATE MAP NODES OVERLAY
   -------------------------------------------------------------------------- */
function initAboutMapNodes() {
  const canvas = document.getElementById('about-map-nodes-canvas');
  const mapImg = document.getElementById('about-map-img');
  if (!canvas || !mapImg) return;

  const ctx = canvas.getContext('2d');
  let time = 0;

  function loop() {
    const stageRect = canvas.parentElement.getBoundingClientRect();
    canvas.width = stageRect.width;
    canvas.height = stageRect.height;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    time += 0.02;

    const points = getCalculatedMapPoints(canvas, mapImg);
    if (!points.length) {
      requestAnimationFrame(loop);
      return;
    }

    // Draw Topology Connections in Pure White
    ctx.lineWidth = 1;
    cleanConnections.forEach(([idA, idB]) => {
      const p1 = points[idA];
      const p2 = points[idB];
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.cx, p1.cy);
        ctx.lineTo(p2.cx, p2.cy);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.stroke();
      }
    });

    // Draw Soft Gold Glowing Nodes
    points.forEach((p, idx) => {
      const pulse = Math.sin(time * 2 + idx) * 1.5 + 3.5;

      ctx.beginPath();
      ctx.arc(p.cx, p.cy, pulse + 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 175, 55, 0.4)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.cx, p.cy, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = '#D4AF37';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#D4AF37';
      ctx.fill();
    });

    requestAnimationFrame(loop);
  }
  loop();
}

/* --------------------------------------------------------------------------
   9. COUNTER ANIMATION ENGINE
   -------------------------------------------------------------------------- */
function initCounterAnimations() {
  const counters = document.querySelectorAll('.counter-number');
  if (counters.length === 0) return;

  let animated = false;

  window.addEventListener('scroll', () => {
    const aboutSec = document.getElementById('about');
    if (!aboutSec) return;

    const top = aboutSec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100 && !animated) {
      animated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = current + (target === 100 ? '%' : '');
        }, 35);
      });
    }
  });
}

/* --------------------------------------------------------------------------
   10. JOURNEY TIMELINE & UPLOAD SIMULATOR
   -------------------------------------------------------------------------- */
const journeyData = {
  '1': {
    badge: 'TAHAP I — KONSOLIDASI',
    title: 'RAPAT KOORDINASI 1',
    date: 'ORIENTASI & PENYELARASAN VISI NASIONAL',
    desc: 'Penyelarasan visi nasional pengurus 38 Provinsi, pengenalan sistem kerja kepemudaan, serta perancangan target awal program unggulan Duta Inspirasi Indonesia.',
    uploadLabel: '[UPLOAD DOKUMENTASI RAPAT KOORDINASI 1]'
  },
  '2': {
    badge: 'TAHAP II — EVALUASI',
    title: 'RAPAT KOORDINASI 2',
    date: 'AKSELERASI PROGRAM & DIGITAL STRATEGY',
    desc: 'Evaluasi progres pencapaian 5 Program TYMPL serta penyusunan strategi konten kepemudaan digital di seluruh platform sosial media.',
    uploadLabel: '[UPLOAD DOKUMENTASI RAPAT KOORDINASI 2]'
  },
  '3': {
    badge: 'TAHAP III — SINERGI',
    title: 'RAPAT KOORDINASI 3',
    date: 'KOLABORASI INTERNASIONAL & JARINGAN',
    desc: 'Pembukaan peluang kolaborasi tingkat global, penguatan dampak sosial regional, dan sinergi kemitraan lintas sektor.',
    uploadLabel: '[UPLOAD DOKUMENTASI RAPAT KOORDINASI 3]'
  },
  '4': {
    badge: 'TAHAP IV — HARMONISASI',
    title: 'RAPAT KOORDINASI 4',
    date: 'HARMONISASI LAPORAN & CLOSING LEGACY',
    desc: 'Harmonisasi laporan akhir pengabdian, penyerahan apresiasi karya pemuda, dan penyusunan warisan inspirasi berkelanjutan.',
    uploadLabel: '[UPLOAD DOKUMENTASI RAPAT KOORDINASI 4]'
  }
};

function initJourneyTimeline() {
  const tabs = document.querySelectorAll('.timeline-tab-btn');
  const badge = document.getElementById('journey-badge');
  const title = document.getElementById('journey-title');
  const date = document.getElementById('journey-date');
  const desc = document.getElementById('journey-desc');
  const uploadTitle = document.getElementById('upload-title-text');
  const fileInput = document.getElementById('file-input');
  const previewImg = document.getElementById('preview-img');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const id = tab.getAttribute('data-tab');
      const data = journeyData[id];

      if (data) {
        if (badge) badge.textContent = data.badge;
        if (title) title.textContent = data.title;
        if (date) date.querySelector('span').textContent = data.date;
        if (desc) desc.textContent = data.desc;
        if (uploadTitle) uploadTitle.textContent = data.uploadLabel;

        if (previewImg) previewImg.style.display = 'none';
      }
    });
  });

  if (fileInput && previewImg) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          previewImg.src = event.target.result;
          previewImg.style.display = 'block';
        };
        reader.readAsDataURL(file);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   11. LIGHTBOX MODAL HANDLER
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const openBtn = document.getElementById('open-lightbox-btn');
  const closeBtn = document.getElementById('lightbox-close');

  if (!modal || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => modal.classList.add('active'));
  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}

/* --------------------------------------------------------------------------
   12. FOUNDER TYPEWRITER EFFECT
   -------------------------------------------------------------------------- */
function initFounderTypewriter() {
  const target = document.getElementById('typewriter-quote');
  if (!target) return;

  const quoteText = "Kita tidak bisa hidup selamanya, tapi kita bisa menciptakan sesuatu yang hidup selamanya.";
  let index = 0;
  let started = false;

  window.addEventListener('scroll', () => {
    const founderSec = document.getElementById('founder-message');
    if (!founderSec) return;

    const top = founderSec.getBoundingClientRect().top;
    if (top < window.innerHeight - 120 && !started) {
      started = true;
      target.textContent = '';
      const timer = setInterval(() => {
        target.textContent += quoteText.charAt(index);
        index++;
        if (index >= quoteText.length) {
          clearInterval(timer);
        }
      }, 45);
    }
  });
}

/* --------------------------------------------------------------------------
   13. PAGE 9 — INDONESIAN YOUTH NETWORK CINEMATIC MAP REVEAL
   Step Sequence: Deep Red/Maroon BG -> Map Fades -> Soft Gold Nodes -> White Connections -> Glow -> Slogan
   -------------------------------------------------------------------------- */
function initYouthNetworkCinematicMap() {
  const stage = document.getElementById('youth-map-stage');
  const mapImg = document.getElementById('youth-map-img');
  const canvas = document.getElementById('youth-network-canvas');
  const sloganBox = document.getElementById('slogan-box');
  const tooltip = document.getElementById('map-tooltip');
  const provNameEl = document.getElementById('tooltip-prov-name');
  const provQuoteEl = document.getElementById('tooltip-prov-quote');

  if (!stage || !canvas || !mapImg) return;

  const ctx = canvas.getContext('2d');
  let revealedStep = 0;
  let animProgress = 0;
  let hoveredProvince = null;

  window.addEventListener('scroll', () => {
    const sec = document.getElementById('youth-network');
    if (!sec) return;

    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100 && revealedStep === 0) {
      revealedStep = 1;

      setTimeout(() => {
        mapImg.classList.add('revealed');
        revealedStep = 2;
      }, 300);

      setTimeout(() => {
        revealedStep = 3;
      }, 900);

      setTimeout(() => {
        revealedStep = 4;
        if (sloganBox) sloganBox.classList.add('revealed');
      }, 1600);
    }
  });

  function loop() {
    const stageRect = stage.getBoundingClientRect();
    canvas.width = stageRect.width;
    canvas.height = stageRect.height;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (revealedStep >= 3) {
      if (animProgress < 1) animProgress += 0.02;

      const points = getCalculatedMapPoints(canvas, mapImg);

      if (points.length) {
        const totalConn = Math.floor(cleanConnections.length * animProgress);

        // Draw Connection Lines in Pure White
        ctx.lineWidth = 1.4;
        for (let c = 0; c < totalConn; c++) {
          const [idA, idB] = cleanConnections[c];
          const p1 = points[idA];
          const p2 = points[idB];
          if (p1 && p2) {
            ctx.beginPath();
            ctx.moveTo(p1.cx, p1.cy);
            ctx.lineTo(p2.cx, p2.cy);

            const isHoveredConn = hoveredProvince && (hoveredProvince.id === idA || hoveredProvince.id === idB);
            ctx.strokeStyle = isHoveredConn ? '#D4AF37' : 'rgba(255, 255, 255, 0.45)';
            ctx.stroke();
          }
        }

        // Draw Soft Gold Glowing Nodes
        points.forEach((p) => {
          const isHovered = hoveredProvince && hoveredProvince.id === p.id;
          const r = isHovered ? 7.5 : 4;

          // Pulse ring
          ctx.beginPath();
          ctx.arc(p.cx, p.cy, r + (isHovered ? 10 : 5), 0, Math.PI * 2);
          ctx.fillStyle = isHovered ? 'rgba(212, 175, 55, 0.6)' : 'rgba(212, 175, 55, 0.35)';
          ctx.fill();

          // Node center
          ctx.beginPath();
          ctx.arc(p.cx, p.cy, r, 0, Math.PI * 2);
          ctx.fillStyle = isHovered ? '#FFFFFF' : '#D4AF37';
          ctx.shadowBlur = isHovered ? 22 : 10;
          ctx.shadowColor = '#D4AF37';
          ctx.fill();
        });
      }
    }

    requestAnimationFrame(loop);
  }
  loop();

  // Mouse Interactivity Tooltip Handler
  stage.addEventListener('mousemove', (e) => {
    const points = getCalculatedMapPoints(canvas, mapImg);
    const rect = stage.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    let found = null;
    points.forEach(p => {
      const dx = p.cx - mx;
      const dy = p.cy - my;
      if (Math.sqrt(dx * dx + dy * dy) < 22) {
        found = p;
      }
    });

    hoveredProvince = found;

    if (found && tooltip && provNameEl && provQuoteEl) {
      provNameEl.textContent = found.name;
      provQuoteEl.textContent = `"${found.quote}"`;
      tooltip.classList.add('active');
    } else if (tooltip) {
      tooltip.classList.remove('active');
    }
  });

  stage.addEventListener('mouseleave', () => {
    hoveredProvince = null;
    if (tooltip) tooltip.classList.remove('active');
  });
}

/* --------------------------------------------------------------------------
   14. SMOOTH SCROLLING FOR ANCHOR LINKS
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
