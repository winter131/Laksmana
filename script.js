// Navbar scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 30));

// Mobile menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// Typing effect
const words = ['Next.js & React', 'Laravel & PHP', 'E-Commerce', 'Mobile App', 'UI/UX Design', 'Cloud & DevOps'];
const typed = document.getElementById('typed');
let wi = 0, ci = 0, deleting = false;
(function type() {
  const w = words[wi];
  typed.textContent = w.slice(0, ci);
  if (!deleting && ci < w.length) ci++;
  else if (deleting && ci > 0) ci--;
  else { deleting = !deleting; if (!deleting) wi = (wi + 1) % words.length; return setTimeout(type, deleting ? 1600 : 300); }
  setTimeout(type, deleting ? 45 : 90);
})();

// Page switcher (pindah menu tanpa scroll ke bawah)
const pages = document.querySelectorAll('.page');
const navMenuLinks = document.querySelectorAll('.nav-links a[data-page]');
let terminalStarted = false;

function switchPage(pageId, pushHash = true) {
  const target = document.querySelector(`.page[data-page-view="${pageId}"]`);
  if (!target) return;

  pages.forEach(p => p.classList.toggle('active', p === target));
  navMenuLinks.forEach(a => a.classList.toggle('active', a.dataset.page === pageId));

  // Trigger reveal animations on the newly active page
  target.querySelectorAll('.reveal').forEach((el, i) => {
    el.classList.remove('visible');
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    requestAnimationFrame(() => el.classList.add('visible'));
  });

  if (pageId === 'proses' && !terminalStarted) {
    terminalStarted = true;
    runTerminal();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
  if (pushHash && location.hash !== `#${pageId}`) {
    history.pushState(null, '', `#${pageId}`);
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

// Reveal on scroll (for elements within active page)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
  io.observe(el);
});

// Counter animation
const counters = document.querySelectorAll('[data-count]');
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / 1800, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
});
counters.forEach(c => cio.observe(c));

// 3D tilt on code window
const tilt = document.querySelector('.tilt');
const heroVisual = document.querySelector('.hero-visual');
if (window.matchMedia('(min-width: 761px)').matches) {
  heroVisual.addEventListener('mousemove', e => {
    const r = heroVisual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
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

// Portfolio filter
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('active', b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll('.work').forEach(w => w.classList.toggle('hide', f !== 'all' && w.dataset.cat !== f));
});

// Terminal animation
const term = document.getElementById('terminal');
const lines = [
  ['<span class="p">➜</span> <span class="hi">~/proyek-anda</span> npm create cendekia-app', 600],
  ['<span class="mu">✔ Menganalisis kebutuhan bisnis...</span>', 500],
  ['<span class="mu">✔ Merancang UI/UX modern...</span>', 500],
  ['<span class="mu">✔ Membangun frontend & backend...</span>', 500],
  ['<span class="mu">✔ Optimasi SEO & performa...</span>', 500],
  ['<span class="mu">✔ Audit keamanan...</span>', 500],
  ['', 200],
  ['<span class="p">➜</span> <span class="hi">~/proyek-anda</span> npm run deploy', 700],
  ['<span class="ok">✓ Build sukses dalam 3.2s</span>', 400],
  ['<span class="ok">✓ Lighthouse: 100 · 100 · 100 · 100</span>', 400],
  ['<span class="ok">✓ Live di https://bisnis-anda.id 🚀</span>', 2500],
];
function runTerminal() {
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

// Initialize active page from URL hash or default to beranda
const initialPage = location.hash.replace('#', '') || 'beranda';
switchPage(initialPage, false);

// Contact form
const toast = document.getElementById('toast');
document.getElementById('ctaForm').addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
});

document.getElementById('year').textContent = new Date().getFullYear();
