// Navbar scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 24));

// Mobile menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Typing effect (hanya 6 poin layanan asli dari poster)
const words = [
  'Website & Software',
  'Desain Grafis & Video Editing',
  'Bimbingan Skripsi & Tugas Akhir',
  'Tugas IT & Coding',
  'Machine Learning & Analisis Data',
  'Pelatihan IT Professional'
];
const typed = document.getElementById('typed');
let wi = 0, ci = 0, deleting = false;
(function type() {
  const w = words[wi];
  typed.textContent = w.slice(0, ci);
  if (!deleting && ci < w.length) ci++;
  else if (deleting && ci > 0) ci--;
  else { deleting = !deleting; if (!deleting) wi = (wi + 1) % words.length; return setTimeout(type, deleting ? 1600 : 280); }
  setTimeout(type, deleting ? 40 : 80);
})();

// Page switcher (pindah menu tanpa scroll ke bawah)
const pages = document.querySelectorAll('.page');
const navMenuLinks = document.querySelectorAll('.nav-links a[data-page]');
let terminalStarted = false;

function switchPage(pageId, pushHash = true) {
  const target = document.querySelector(`.page[data-page-view="${pageId}"]`) || document.querySelector('.page[data-page-view="beranda"]');
  const activeId = target.dataset.pageView;

  pages.forEach(p => p.classList.toggle('active', p === target));
  navMenuLinks.forEach(a => a.classList.toggle('active', a.dataset.page === activeId));

  target.querySelectorAll('.reveal').forEach((el, i) => {
    el.classList.remove('visible');
    el.style.transitionDelay = `${(i % 6) * 55}ms`;
    requestAnimationFrame(() => el.classList.add('visible'));
  });

  if (activeId === 'proses' && !terminalStarted) {
    terminalStarted = true;
    runTerminal();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
  if (pushHash && location.hash !== `#${activeId}`) {
    history.pushState(null, '', `#${activeId}`);
  }
}

document.querySelectorAll('[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    switchPage(link.dataset.page);
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

window.addEventListener('hashchange', () => {
  const id = location.hash.replace('#', '') || 'beranda';
  switchPage(id, false);
});

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 55}ms`;
  io.observe(el);
});

// 3D tilt on code window
const tilt = document.querySelector('.tilt');
const heroVisual = document.querySelector('.hero-visual');
if (tilt && heroVisual && window.matchMedia('(min-width: 761px)').matches) {
  heroVisual.addEventListener('mousemove', e => {
    const r = heroVisual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
  });
  heroVisual.addEventListener('mouseleave', () => tilt.style.transform = '');
}

// Card spotlight border following cursor
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// Terminal animation (sesuai layanan asli)
const term = document.getElementById('terminal');
const lines = [
  ['<span class="p">➜</span> <span class="hi">~/cendekia-bertuah</span> mulai-konsultasi', 600],
  ['<span class="mu">✔ Menerima ide bisnis &amp; kebutuhan Anda...</span>', 500],
  ['<span class="mu">✔ Menyiapkan Website &amp; Software...</span>', 500],
  ['<span class="mu">✔ Merancang Desain Grafis &amp; Video...</span>', 500],
  ['<span class="mu">✔ Mengolah AI, Machine Learning &amp; Data...</span>', 500],
  ['<span class="mu">✔ Mendampingi Skripsi, Tugas IT &amp; Pelatihan...</span>', 500],
  ['', 200],
  ['<span class="ok">✓ Semua urusan teknis beres bersama tim IT ahli!</span>', 500],
  ['<span class="ok">✓ Hubungi WA: +62 822-8315-5151</span>', 2600],
];
function runTerminal() {
  if (!term) return;
  term.innerHTML = '';
  let i = 0;
  (function next() {
    if (i >= lines.length) return setTimeout(runTerminal, 1000);
    const [html, delay] = lines[i++];
    const div = document.createElement('div');
    div.innerHTML = html || '&nbsp;';
    term.appendChild(div);
    setTimeout(next, delay);
  })();
}

// Contact form -> langsung kirim ke WhatsApp resmi +62 822-8315-5151
const toast = document.getElementById('toast');
document.getElementById('ctaForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const service = document.getElementById('fService').value;
  const msg = document.getElementById('fMsg').value.trim();
  const text = `Halo PT Cendekia Gurindam Bertuah, saya ${name}.\n\nLayanan: ${service}\nPesan: ${msg}`;
  window.open(`https://wa.me/6282283155151?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  e.target.reset();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
});

document.getElementById('year').textContent = new Date().getFullYear();

// Initialize active page from URL hash or default to beranda
const initialPage = location.hash.replace('#', '') || 'beranda';
switchPage(initialPage, false);
