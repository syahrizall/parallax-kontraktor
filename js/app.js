/**
 * Parallax Kontraktor - Main Application
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initBeforeAfterSlider();
  initStatCounters();
  initMobileMenu();
  initPortfolioModal();
  initCostCalculator();
  initFAQ();
  initSmoothNav();
});

/* ─── Scroll Reveal ─── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-stagger');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  elements.forEach((el) => observer.observe(el));
}

/* ─── Before/After Slider ─── */
function initBeforeAfterSlider() {
  const container = document.getElementById('ba-slider');
  if (!container) return;

  const afterLayer = container.querySelector('.ba-after');
  const handle = container.querySelector('.ba-handle');
  let isDragging = false;

  function setPosition(clientX) {
    const rect = container.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const percent = (x / rect.width) * 100;
    afterLayer.style.clipPath = `inset(0 0 0 ${percent}%)`;
    handle.style.left = `${percent}%`;
  }

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    setPosition(e.clientX);
  });

  document.addEventListener('mousemove', (e) => {
    if (isDragging) setPosition(e.clientX);
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });

  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    setPosition(e.touches[0].clientX);
  }, { passive: true });

  container.addEventListener('touchmove', (e) => {
    if (isDragging) setPosition(e.touches[0].clientX);
  }, { passive: true });

  container.addEventListener('touchend', () => {
    isDragging = false;
  });
}

/* ─── Animated Stat Counters ─── */
function initStatCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const isDecimal = el.dataset.decimal === 'true';
        const duration = 1800;
        const start = performance.now();

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          el.textContent =
            prefix +
            (isDecimal ? current.toFixed(0) : Math.floor(current)) +
            suffix;
          if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));
}

/* ─── Mobile Menu ─── */
function initMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('menu-close');
  if (!btn || !menu) return;

  function openMenu() {
    menu.classList.remove('closed');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.add('closed');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);
  menu.querySelector('.bg-black\\/60')?.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* ─── Portfolio Modal ─── */
const portfolioData = [
  {
    id: 1,
    title: 'Rumah Minimalis 2 Lantai',
    location: 'BSD City, Tangerang',
    type: 'Rumah Tinggal',
    area: '180 m²',
    duration: '8 bulan',
    cost: 'Rp 2,8 – 3,2 Miliar',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    description:
      'Pembangunan rumah minimalis modern dengan 4 kamar tidur, 3 kamar mandi, carport 2 mobil, dan taman depan. Material premium dengan finishing rapi dan sistem listrik terintegrasi smart home.',
  },
  {
    id: 2,
    title: 'Renovasi Total Ruko 3 Lantai',
    location: 'Kelapa Gading, Jakarta Utara',
    type: 'Ruko Komersial',
    area: '120 m²',
    duration: '4 bulan',
    cost: 'Rp 850 – 950 Juta',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    description:
      'Renovasi total fasad dan interior ruko 3 lantai. Peningkatan struktur lantai 2-3, instalasi AC central, dan desain fasad modern untuk meningkatkan nilai properti.',
  },
  {
    id: 3,
    title: 'Gudang Logistik Modern',
    location: 'Cikarang, Bekasi',
    type: 'Gudang Industri',
    area: '2.500 m²',
    duration: '6 bulan',
    cost: 'Rp 4,5 – 5 Miliar',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    description:
      'Pembangunan gudang logistik dengan lantai beton industrial, loading dock 4 unit, sistem ventilasi, dan panel solar ready. Struktur baja dengan atap standing seam.',
  },
  {
    id: 4,
    title: 'Kantor Startup 2 Lantai',
    location: 'SCBD, Jakarta Selatan',
    type: 'Kantor',
    area: '350 m²',
    duration: '5 bulan',
    cost: 'Rp 1,4 – 1,7 Miliar',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    description:
      'Fit-out kantor modern dengan open workspace, 4 meeting room, pantry, dan server room. Desain industrial-contemporary dengan akustik panel dan lighting ergonomis.',
  },
  {
    id: 5,
    title: 'Renovasi Interior Apartemen',
    location: 'Kemang, Jakarta Selatan',
    type: 'Interior',
    area: '85 m²',
    duration: '2 bulan',
    cost: 'Rp 180 – 220 Juta',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    description:
      'Renovasi total interior apartemen 2BR. Custom kitchen set, walk-in closet, partisi gypsum, lantai engineered wood, dan sistem pencahayaan layered.',
  },
  {
    id: 6,
    title: 'Pabrik Makanan Ringan',
    location: 'Karawang, Jawa Barat',
    type: 'Pabrik',
    area: '1.800 m²',
    duration: '10 bulan',
    cost: 'Rp 6 – 7 Miliar',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80',
    description:
      'Pembangunan pabrik makanan dengan area produksi bersertifikasi, cold storage, ruang QC, dan kantor administrasi. Memenuhi standar BPOM dan halal.',
  },
];

function initPortfolioModal() {
  const modal = document.getElementById('portfolio-modal');
  const modalContent = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close');

  if (!modal || !modalContent) return;

  document.querySelectorAll('[data-portfolio-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.portfolioId, 10);
      const project = portfolioData.find((p) => p.id === id);
      if (!project) return;

      modalContent.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="w-full h-56 sm:h-72 object-cover" loading="lazy">
        <div class="p-6 sm:p-8">
          <span class="text-orange-500 text-sm font-semibold uppercase tracking-wider">${project.type}</span>
          <h3 class="text-2xl font-bold text-neutral-900 mt-1 mb-4">${project.title}</h3>
          <div class="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div><span class="text-neutral-500">Lokasi</span><p class="font-medium text-neutral-800">${project.location}</p></div>
            <div><span class="text-neutral-500">Luas</span><p class="font-medium text-neutral-800">${project.area}</p></div>
            <div><span class="text-neutral-500">Durasi</span><p class="font-medium text-neutral-800">${project.duration}</p></div>
            <div><span class="text-neutral-500">Kisaran Biaya</span><p class="font-medium text-orange-600">${project.cost}</p></div>
          </div>
          <p class="text-neutral-600 leading-relaxed mb-6">${project.description}</p>
          <a href="https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20proyek%20${encodeURIComponent(project.title)}.%20Bisa%20konsultasi?" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Konsultasi Proyek Serupa
          </a>
        </div>
      `;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    });
  });

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* ─── Cost Calculator ─── */
const costRates = {
  rumah: { base: 4500000, label: 'Bangun Rumah' },
  renovasi: { base: 2500000, label: 'Renovasi' },
  interior: { base: 1800000, label: 'Interior' },
  gudang: { base: 2200000, label: 'Gudang' },
  ruko: { base: 3800000, label: 'Ruko' },
  kantor: { base: 4200000, label: 'Kantor' },
  pabrik: { base: 3500000, label: 'Pabrik' },
  landscape: { base: 800000, label: 'Landscape' },
};

const locationMultipliers = {
  jakarta: 1.15,
  jabodetabek: 1.0,
  jawa: 0.9,
  luar_jawa: 1.05,
};

function initCostCalculator() {
  const form = document.getElementById('cost-form');
  const resultEl = document.getElementById('cost-result');
  if (!form || !resultEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const type = form.querySelector('[name="building_type"]').value;
    const area = parseFloat(form.querySelector('[name="area"]').value);
    const floors = parseInt(form.querySelector('[name="floors"]').value, 10);
    const location = form.querySelector('[name="location"]').value;

    if (!type || !area || area <= 0 || !floors || !location) {
      resultEl.innerHTML =
        '<p class="text-red-500 text-sm">Mohon lengkapi semua field dengan benar.</p>';
      return;
    }

    const rate = costRates[type].base;
    const multiplier = locationMultipliers[location];
    const floorFactor = 1 + (floors - 1) * 0.12;

    const estimate = area * rate * multiplier * floorFactor;
    const low = estimate * 0.85;
    const high = estimate * 1.15;

    const format = (n) =>
      'Rp ' +
      Math.round(n)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    resultEl.innerHTML = `
      <div class="text-center">
        <p class="text-neutral-500 text-sm mb-2">Estimasi Biaya ${costRates[type].label}</p>
        <p class="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">${format(low)} – ${format(high)}</p>
        <p class="text-neutral-500 text-xs">Luas ${area} m² · ${floors} lantai · ${form.querySelector('[name="location"] option:checked').textContent}</p>
        <p class="text-neutral-400 text-xs mt-4 italic">* Estimasi awal. Survey diperlukan untuk angka final.</p>
        <a href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20estimasi%20${encodeURIComponent(costRates[type].label)}%20luas%20${area}m²%20${floors}%20lantai." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors text-sm">
          Dapatkan Penawaran Resmi via WhatsApp
        </a>
      </div>
    `;

    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* ─── FAQ Accordion ─── */
function initFAQ() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const icon = trigger.querySelector('.faq-icon');
      const isOpen = answer.classList.contains('open');

      document.querySelectorAll('.faq-answer.open').forEach((a) => {
        a.classList.remove('open');
        a.closest('.faq-item').querySelector('.faq-icon').style.transform = '';
        a.closest('.faq-item').querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        answer.classList.add('open');
        icon.style.transform = 'rotate(180deg)';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ─── Smooth Nav Highlight ─── */
function initSmoothNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              'text-orange-500',
              link.getAttribute('href') === `#${entry.target.id}`
            );
            link.classList.toggle(
              'text-neutral-300',
              link.getAttribute('href') !== `#${entry.target.id}`
            );
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}
