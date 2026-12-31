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

// ================= MULTI-LANGUAGE (ID / EN) =================
const translations = {
  id: {
    'meta.title': 'PT Cendekia Gurindam Bertuah — Solusi Website, AI, Desain & Pelatihan IT',
    'meta.desc': 'PT Cendekia Gurindam Bertuah: Jasa Pengembangan Website & Software, Desain Grafis & Video Editing, Bimbingan Skripsi & Tugas Akhir, Pengerjaan Tugas IT & Coding, Machine Learning & Analisis Data, serta Pelatihan IT Professional.',
    'nav.home': 'Beranda',
    'nav.services': 'Layanan',
    'nav.process': 'Cara Kerja',
    'nav.faq': 'FAQ',
    'nav.cta': 'Konsultasi WA',
    'hero.pill': 'PT Cendekia Gurindam Bertuah · Tim IT Ahli',
    'hero.title': 'Ingin Punya <span class="gradient-text">Bisnis dari Rumah</span>, Tapi Bingung Cara Mulainya?',
    'hero.lead': 'Berhenti pusing dengan urusan teknis koding atau sistem. Tugas Anda adalah memikirkan ide bisnisnya, tugas kami adalah mewujudkannya. Ciptakan bisnis online profesional Anda bersama tim IT kami yang ahli.',
    'hero.focusLabel': 'Fokus layanan:',
    'chip.web': 'Website',
    'chip.thesis': 'Skripsi',
    'chip.ai': 'AI & Machine Learning',
    'chip.design': 'Desain Grafis',
    'hero.ctaPrimary': 'Mulai Konsultasi',
    'hero.ctaSecondary': 'Lihat 6 Layanan',
    'fc1.title': 'Website & Software',
    'fc1.sub': 'Siap pakai untuk bisnis',
    'fc2.title': 'Skripsi & Tugas IT',
    'fc2.sub': 'Bimbingan & Coding',
    'fc3.title': 'AI & Machine Learning',
    'fc3.sub': 'Analisis Data & Desain',
    'mq.1': 'Website & Software',
    'mq.2': 'AI & Machine Learning',
    'mq.3': 'Analisis Data',
    'mq.4': 'Desain Grafis',
    'mq.5': 'Video Editing',
    'mq.6': 'Bimbingan Skripsi',
    'mq.7': 'Tugas IT & Coding',
    'mq.8': 'Pelatihan IT Professional',
    'home.eyebrow': '// Layanan Cendekia Bertuah',
    'home.title': '6 Fokus Layanan <span class="gradient-text">Utama Kami</span>',
    'home.sub': 'Semua kebutuhan digital, akademik IT, kreatif, hingga pelatihan profesional dalam satu tim ahli.',
    'home.ctaDetail': 'Lihat Detail Layanan',
    'home.ctaWa': 'Chat WhatsApp: +62 822-8315-5151',
    'gurindam.quote': '<p>Jika hendak mengenal orang yang berbangsa,<br />lihat kepada budi dan bahasa.</p><p>Jika hendak mengenal orang yang berilmu,<br />bertanya dan belajar tiadalah jemu.</p>',
    'gurindam.cite': '— Gurindam Dua Belas, Pasal Kelima · Raja Ali Haji',
    'srv.eyebrow': '// Layanan Kami',
    'srv.title': 'Wujudkan Kebutuhan <span class="gradient-text">Digital &amp; IT</span> Anda',
    'srv.sub': 'Fokus pada ide dan tujuan Anda — biar tim IT kami yang menangani seluruh proses teknisnya.',
    'srv.featuredTag': 'Utama',
    'srv.1.title': 'Jasa Pengembangan Website & Software',
    'srv.1.desc': 'Membangun website bisnis online profesional dan sistem perangkat lunak yang rapi, responsif, dan sesuai kebutuhan Anda.',
    'srv.1.t1': 'Website Bisnis',
    'srv.1.t2': 'Sistem & Software',
    'srv.1.t3': 'Responsif',
    'srv.2.title': 'Pengerjaan Tugas IT & Coding',
    'srv.2.desc': 'Bantuan pengerjaan tugas pemrograman, proyek kuliah, perbaikan error, hingga pembuatan fitur aplikasi secara terstruktur.',
    'srv.2.t1': 'Pemrograman',
    'srv.2.t2': 'Debugging',
    'srv.2.t3': 'Proyek IT',
    'srv.3.title': 'Desain Grafis & Video Editing',
    'srv.3.desc': 'Pembuatan visual promosi, poster, konten media sosial, branding, serta editing video profesional untuk memperkuat identitas bisnis.',
    'srv.3.t1': 'Desain Grafis',
    'srv.3.t2': 'Konten Promosi',
    'srv.3.t3': 'Video Editing',
    'srv.4.title': 'Machine Learning & Analisis Data',
    'srv.4.desc': 'Pengembangan model AI & Machine Learning, pengolahan dataset, visualisasi, hingga analisis data untuk riset maupun bisnis.',
    'srv.4.t1': 'AI & ML',
    'srv.4.t2': 'Analisis Data',
    'srv.4.t3': 'Pemodelan',
    'srv.5.title': 'Bimbingan Skripsi & Tugas Akhir',
    'srv.5.desc': 'Pendampingan terarah untuk penyusunan sistem, eksperimen data/AI, dan pemahaman teknis skripsi maupun tugas akhir IT.',
    'srv.5.t1': 'Pendampingan',
    'srv.5.t2': 'Sistem Skripsi',
    'srv.5.t3': 'Konsultasi Teknis',
    'srv.6.title': 'Pelatihan IT Professional',
    'srv.6.desc': 'Program pelatihan praktis bidang teknologi informasi untuk meningkatkan keterampilan coding, AI, data, dan literasi digital.',
    'srv.6.t1': 'Materi Praktis',
    'srv.6.t2': 'Mentor Ahli',
    'srv.6.t3': 'Terstruktur',
    'srv.cta': 'Diskusikan Kebutuhan Anda',
    'proc.eyebrow': '// Cara Kerja',
    'proc.title': 'Mulai dengan Mudah, <span class="gradient-text">Tanpa Pusing Teknis</span>',
    'proc.sub': 'Anda cukup sampaikan ide atau kebutuhan Anda — kami tangani sisanya langkah demi langkah.',
    'proc.s1.t': 'Sampaikan Ide',
    'proc.s1.d': 'Ceritakan ide bisnis, proyek, skripsi, atau kebutuhan pelatihan Anda via WhatsApp.',
    'proc.s2.t': 'Perencanaan',
    'proc.s2.d': 'Kami susun solusi teknis, alur kerja, dan jadwal pengerjaan yang jelas.',
    'proc.s3.t': 'Eksekusi',
    'proc.s3.d': 'Tim IT kami mengerjakan desain, koding, sistem, atau analisis data dengan teliti.',
    'proc.s4.t': 'Review',
    'proc.s4.d': 'Anda meninjau hasil pengerjaan dan memberi masukan sebelum serah terima.',
    'proc.s5.t': 'Serah Terima',
    'proc.s5.d': 'Hasil akhir siap digunakan untuk bisnis, tugas akhir, maupun pengembangan skill Anda.',
    'why.eyebrow': '// Mengapa Cendekia Bertuah',
    'why.title': 'Fokus pada <span class="gradient-text">Ide Bisnis Anda</span>, Teknis Biar Kami',
    'why.sub': 'Kami hadir sebagai mitra IT yang ramah diajak berdiskusi — baik untuk pebisnis pemula dari rumah, mahasiswa, maupun profesional.',
    'why.1.t': 'Mulai dari Nol Tanpa Bingung',
    'why.1.d': 'Tidak perlu mengerti koding atau sistem rumit untuk punya bisnis online profesional.',
    'why.2.t': 'Satu Tim untuk Banyak Kebutuhan',
    'why.2.d': 'Website, software, desain grafis, video, AI & analisis data, hingga pelatihan IT.',
    'why.3.t': 'Ramah untuk Kebutuhan Akademik',
    'why.3.d': 'Bimbingan skripsi, tugas akhir, serta pengerjaan tugas IT & coding dengan penjelasan jelas.',
    'why.4.t': 'Komunikasi Langsung via WhatsApp',
    'why.4.d': 'Konsultasi cepat dan langsung terhubung dengan tim kami di +62 822-8315-5151.',
    'faq.eyebrow': '// FAQ',
    'faq.title': 'Pertanyaan yang <span class="gradient-text">Sering Diajukan</span>',
    'faq.sub': 'Masih ada pertanyaan lain? Langsung hubungi tim kami melalui WhatsApp.',
    'faq.cta': 'Chat WhatsApp',
    'faq.1.q': 'Saya belum paham IT sama sekali, apakah tetap bisa membuat website bisnis?',
    'faq.1.a': 'Bisa banget. Anda cukup memikirkan ide bisnisnya, seluruh urusan teknis koding, desain, hingga sistem akan kami bantu wujudkan dari awal sampai siap pakai.',
    'faq.2.q': 'Layanan apa saja yang tersedia di PT Cendekia Gurindam Bertuah?',
    'faq.2.a': 'Kami melayani 6 bidang utama: Jasa Pengembangan Website & Software, Desain Grafis & Video Editing, Bimbingan Skripsi & Tugas Akhir, Pengerjaan Tugas IT & Coding, Machine Learning & Analisis Data, serta Pelatihan IT Professional.',
    'faq.3.q': 'Apakah melayani konsultasi untuk skripsi AI / Machine Learning?',
    'faq.3.a': 'Ya, kami menyediakan bimbingan skripsi & tugas akhir termasuk pengolahan data, pemodelan AI & Machine Learning, hingga implementasi sistemnya.',
    'faq.4.q': 'Bagaimana cara mulai konsultasi dengan tim Cendekia Bertuah?',
    'faq.4.a': 'Anda bisa langsung mengisi formulir di menu Kontak atau menghubungi WhatsApp resmi kami di +62 822-8315-5151 untuk mendiskusikan kebutuhan Anda.',
    'contact.title': 'Siap Mewujudkan Ide Bisnis & Proyek IT Anda?',
    'contact.sub': 'Berhenti pusing dengan urusan teknis koding atau sistem. Kirim pesan Anda — formulir ini akan langsung terhubung ke WhatsApp tim kami.',
    'contact.namePh': 'Nama lengkap Anda',
    'contact.servicePh': 'Pilih layanan yang dibutuhkan',
    'contact.msgPh': 'Ceritakan singkat ide bisnis atau kebutuhan Anda...',
    'contact.submit': 'Kirim ke WhatsApp 💬',
    'footer.desc': 'PT Cendekia Gurindam Bertuah — ciptakan bisnis online profesional dan wujudkan solusi teknologi Anda bersama tim IT kami yang ahli.',
    'footer.services': 'Layanan',
    'footer.s1': 'Website & Software',
    'footer.s2': 'Desain Grafis & Video',
    'footer.s3': 'Skripsi & Tugas IT',
    'footer.s4': 'AI, Data & Pelatihan IT',
    'footer.nav': 'Navigasi',
    'footer.contact': 'Kontak',
    'footer.contactUs': 'Hubungi Kami',
    'footer.form': 'Formulir Konsultasi',
    'toast.msg': '✅ Mengarahkan ke WhatsApp Cendekia Bertuah...',
  },
  en: {
    'meta.title': 'PT Cendekia Gurindam Bertuah — Website, AI, Design & IT Training Solutions',
    'meta.desc': 'PT Cendekia Gurindam Bertuah: Website & Software Development, Graphic Design & Video Editing, Thesis & Final Project Mentoring, IT & Coding Assignments, Machine Learning & Data Analysis, and Professional IT Training.',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.process': 'How It Works',
    'nav.faq': 'FAQ',
    'nav.cta': 'WA Consultation',
    'hero.pill': 'PT Cendekia Gurindam Bertuah · Expert IT Team',
    'hero.title': 'Want to Build a <span class="gradient-text">Home Business</span>, But Unsure Where to Start?',
    'hero.lead': 'Stop stressing over technical coding or complex systems. Your job is to dream up the business idea—our job is to bring it to life. Launch your professional online business with our expert IT team.',
    'hero.focusLabel': 'Core focus:',
    'chip.web': 'Website',
    'chip.thesis': 'Thesis',
    'chip.ai': 'AI & Machine Learning',
    'chip.design': 'Graphic Design',
    'hero.ctaPrimary': 'Start Consultation',
    'hero.ctaSecondary': 'Explore 6 Services',
    'fc1.title': 'Website & Software',
    'fc1.sub': 'Ready for your business',
    'fc2.title': 'Thesis & IT Tasks',
    'fc2.sub': 'Mentoring & Coding',
    'fc3.title': 'AI & Machine Learning',
    'fc3.sub': 'Data Analysis & Design',
    'mq.1': 'Website & Software',
    'mq.2': 'AI & Machine Learning',
    'mq.3': 'Data Analysis',
    'mq.4': 'Graphic Design',
    'mq.5': 'Video Editing',
    'mq.6': 'Thesis Mentoring',
    'mq.7': 'IT Tasks & Coding',
    'mq.8': 'Professional IT Training',
    'home.eyebrow': '// Cendekia Bertuah Services',
    'home.title': 'Our 6 Core <span class="gradient-text">Service Areas</span>',
    'home.sub': 'All your digital, academic IT, creative, and professional training needs handled by one dedicated team.',
    'home.ctaDetail': 'View Service Details',
    'home.ctaWa': 'Chat on WhatsApp: +62 822-8315-5151',
    'gurindam.quote': '<p>If you wish to know a person of noble character,<br />look to their grace of conduct and speech.</p><p>If you wish to know a person of true knowledge,<br />asking and learning never make them weary.</p>',
    'gurindam.cite': '— Gurindam Dua Belas, Fifth Verse · Raja Ali Haji',
    'srv.eyebrow': '// Our Services',
    'srv.title': 'Bring Your <span class="gradient-text">Digital &amp; IT</span> Needs to Life',
    'srv.sub': 'Stay focused on your ideas and goals — let our IT experts handle every technical detail.',
    'srv.featuredTag': 'Featured',
    'srv.1.title': 'Website & Software Development',
    'srv.1.desc': 'Building professional online business websites and custom software systems that are clean, responsive, and tailored to your needs.',
    'srv.1.t1': 'Business Website',
    'srv.1.t2': 'Systems & Software',
    'srv.1.t3': 'Responsive',
    'srv.2.title': 'IT Assignments & Coding',
    'srv.2.desc': 'Structured assistance with programming assignments, university projects, bug fixing, and building application features.',
    'srv.2.t1': 'Programming',
    'srv.2.t2': 'Debugging',
    'srv.2.t3': 'IT Projects',
    'srv.3.title': 'Graphic Design & Video Editing',
    'srv.3.desc': 'Promotional visuals, posters, social media content, branding, and professional video editing to strengthen your brand identity.',
    'srv.3.t1': 'Graphic Design',
    'srv.3.t2': 'Promo Content',
    'srv.3.t3': 'Video Editing',
    'srv.4.title': 'Machine Learning & Data Analysis',
    'srv.4.desc': 'AI & Machine Learning model development, dataset processing, visualization, and data analysis for research or business.',
    'srv.4.t1': 'AI & ML',
    'srv.4.t2': 'Data Analysis',
    'srv.4.t3': 'Modeling',
    'srv.5.title': 'Thesis & Final Project Mentoring',
    'srv.5.desc': 'Guided mentoring for system implementation, data/AI experiments, and technical mastery of your IT thesis or capstone project.',
    'srv.5.t1': 'Mentoring',
    'srv.5.t2': 'Thesis Systems',
    'srv.5.t3': 'Technical Guidance',
    'srv.6.title': 'Professional IT Training',
    'srv.6.desc': 'Hands-on information technology training programs to level up your coding, AI, data, and digital literacy skills.',
    'srv.6.t1': 'Hands-on Material',
    'srv.6.t2': 'Expert Mentors',
    'srv.6.t3': 'Structured',
    'srv.cta': 'Discuss Your Needs',
    'proc.eyebrow': '// How It Works',
    'proc.title': 'Get Started Easily, <span class="gradient-text">Zero Technical Stress</span>',
    'proc.sub': 'Simply share your idea or requirement — we handle everything step by step.',
    'proc.s1.t': 'Share Your Idea',
    'proc.s1.d': 'Tell us about your business idea, IT project, thesis, or training needs via WhatsApp.',
    'proc.s2.t': 'Planning',
    'proc.s2.d': 'We map out the technical solution, workflow, and clear delivery timeline.',
    'proc.s3.t': 'Execution',
    'proc.s3.d': 'Our IT team crafts your design, code, system, or data analysis with precision.',
    'proc.s4.t': 'Review',
    'proc.s4.d': 'You review the deliverables and share feedback before final handover.',
    'proc.s5.t': 'Handover',
    'proc.s5.d': 'Your finished solution is ready for your business, thesis, or skill growth.',
    'why.eyebrow': '// Why Cendekia Bertuah',
    'why.title': 'Focus on <span class="gradient-text">Your Business Idea</span>, Leave Tech to Us',
    'why.sub': 'We are your approachable IT partner — whether you are starting a home business, a university student, or a professional.',
    'why.1.t': 'Start from Scratch Effortlessly',
    'why.1.d': 'No coding or system background needed to launch a professional online business.',
    'why.2.t': 'One Team for Every Tech Need',
    'why.2.d': 'Websites, software, graphic design, video, AI & data analysis, and IT training.',
    'why.3.t': 'Student & Academic Friendly',
    'why.3.d': 'Thesis mentoring, final projects, and IT coding tasks with clear technical explanations.',
    'why.4.t': 'Direct WhatsApp Communication',
    'why.4.d': 'Fast, responsive consultation directly with our team at +62 822-8315-5151.',
    'faq.eyebrow': '// FAQ',
    'faq.title': 'Frequently Asked <span class="gradient-text">Questions</span>',
    'faq.sub': 'Still have questions? Reach out directly to our team on WhatsApp.',
    'faq.cta': 'Chat on WhatsApp',
    'faq.1.q': 'I have zero IT background—can I still build a business website?',
    'faq.1.a': 'Absolutely! You only need to focus on your business idea—we will handle all the coding, design, and system setup from start to launch.',
    'faq.2.q': 'What services does PT Cendekia Gurindam Bertuah offer?',
    'faq.2.a': 'We cover 6 core areas: Website & Software Development, Graphic Design & Video Editing, Thesis & Final Project Mentoring, IT Assignments & Coding, Machine Learning & Data Analysis, and Professional IT Training.',
    'faq.3.q': 'Do you offer mentoring for AI / Machine Learning theses?',
    'faq.3.a': 'Yes, we provide thesis & final project mentoring including data preprocessing, AI & Machine Learning modeling, and full system implementation.',
    'faq.4.q': 'How do I start a consultation with Cendekia Bertuah?',
    'faq.4.a': 'Simply fill out the form on the Contact page or message our official WhatsApp at +62 822-8315-5151 to discuss your needs.',
    'contact.title': 'Ready to Bring Your Business & IT Project to Life?',
    'contact.sub': 'Stop worrying about coding or technical setups. Send your message — this form connects directly to our team on WhatsApp.',
    'contact.namePh': 'Your full name',
    'contact.servicePh': 'Select the service you need',
    'contact.msgPh': 'Briefly tell us about your business idea or needs...',
    'contact.submit': 'Send to WhatsApp 💬',
    'footer.desc': 'PT Cendekia Gurindam Bertuah — build your professional online business and realize your technology solutions with our expert IT team.',
    'footer.services': 'Services',
    'footer.s1': 'Website & Software',
    'footer.s2': 'Graphic Design & Video',
    'footer.s3': 'Thesis & IT Tasks',
    'footer.s4': 'AI, Data & IT Training',
    'footer.nav': 'Navigation',
    'footer.contact': 'Contact',
    'footer.contactUs': 'Contact Us',
    'footer.form': 'Consultation Form',
    'toast.msg': '✅ Redirecting to Cendekia Bertuah WhatsApp...',
  }
};

const codeSnippets = {
  id: `<span class="c">// Tugas Anda: ide bisnis. Tugas kami: mewujudkannya.</span>
<span class="k">import</span> { <span class="f">TimIT</span> } <span class="k">from</span> <span class="s">'@cendekia-bertuah/core'</span>;

<span class="k">const</span> <span class="v">solusi</span> = <span class="k">new</span> <span class="f">TimIT</span>({
  perusahaan: <span class="s">'PT Cendekia Gurindam Bertuah'</span>,
  fokus: [
    <span class="s">'Website &amp; Software'</span>,
    <span class="s">'AI &amp; Machine Learning'</span>,
    <span class="s">'Desain Grafis &amp; Video'</span>,
    <span class="s">'Skripsi, Tugas IT &amp; Pelatihan'</span>,
  ],
});

<span class="k">await</span> <span class="v">solusi</span>.<span class="f">wujudkan</span>(<span class="s">'Bisnis Online Anda'</span>);<span class="cursor"></span>`,
  en: `<span class="c">// Your job: the business idea. Our job: building it.</span>
<span class="k">import</span> { <span class="f">ITTeam</span> } <span class="k">from</span> <span class="s">'@cendekia-bertuah/core'</span>;

<span class="k">const</span> <span class="v">solution</span> = <span class="k">new</span> <span class="f">ITTeam</span>({
  company: <span class="s">'PT Cendekia Gurindam Bertuah'</span>,
  focus: [
    <span class="s">'Website &amp; Software'</span>,
    <span class="s">'AI &amp; Machine Learning'</span>,
    <span class="s">'Graphic Design &amp; Video'</span>,
    <span class="s">'Thesis, IT Tasks &amp; Training'</span>,
  ],
});

<span class="k">await</span> <span class="v">solution</span>.<span class="f">launch</span>(<span class="s">'Your Online Business'</span>);<span class="cursor"></span>`
};

const typedWordsByLang = {
  id: [
    'Website & Software',
    'Desain Grafis & Video Editing',
    'Bimbingan Skripsi & Tugas Akhir',
    'Tugas IT & Coding',
    'Machine Learning & Analisis Data',
    'Pelatihan IT Professional'
  ],
  en: [
    'Website & Software',
    'Graphic Design & Video Editing',
    'Thesis & Final Project Mentoring',
    'IT Assignments & Coding',
    'Machine Learning & Data Analysis',
    'Professional IT Training'
  ]
};

const terminalLinesByLang = {
  id: [
    ['<span class="p">➜</span> <span class="hi">~/cendekia-bertuah</span> mulai-konsultasi', 600],
    ['<span class="mu">✔ Menerima ide bisnis &amp; kebutuhan Anda...</span>', 500],
    ['<span class="mu">✔ Menyiapkan Website &amp; Software...</span>', 500],
    ['<span class="mu">✔ Merancang Desain Grafis &amp; Video...</span>', 500],
    ['<span class="mu">✔ Mengolah AI, Machine Learning &amp; Data...</span>', 500],
    ['<span class="mu">✔ Mendampingi Skripsi, Tugas IT &amp; Pelatihan...</span>', 500],
    ['', 200],
    ['<span class="ok">✓ Semua urusan teknis beres bersama tim IT ahli!</span>', 500],
    ['<span class="ok">✓ Hubungi WA: +62 822-8315-5151</span>', 2600],
  ],
  en: [
    ['<span class="p">➜</span> <span class="hi">~/cendekia-bertuah</span> start-consultation', 600],
    ['<span class="mu">✔ Receiving your business idea &amp; goals...</span>', 500],
    ['<span class="mu">✔ Building Website &amp; Software...</span>', 500],
    ['<span class="mu">✔ Crafting Graphic Design &amp; Video...</span>', 500],
    ['<span class="mu">✔ Processing AI, Machine Learning &amp; Data...</span>', 500],
    ['<span class="mu">✔ Mentoring Thesis, IT Tasks &amp; Training...</span>', 500],
    ['', 200],
    ['<span class="ok">✓ All technical work handled by our IT experts!</span>', 500],
    ['<span class="ok">✓ WhatsApp us: +62 822-8315-5151</span>', 2600],
  ]
};

let currentLang = localStorage.getItem('cgb_lang') === 'en' ? 'en' : 'id';
let wi = 0, ci = 0, deleting = false;
let terminalTimer = null;
let terminalStarted = false;

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  localStorage.setItem('cgb_lang', currentLang);
  document.documentElement.lang = currentLang;

  const dict = translations[currentLang];
  document.title = dict['meta.title'];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  const codeEl = document.getElementById('codeSnippet');
  if (codeEl) codeEl.innerHTML = codeSnippets[currentLang];

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  // Reset typing & restart terminal if active
  wi = 0; ci = 0; deleting = false;
  if (terminalStarted) runTerminal();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang);
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Typing effect
const typed = document.getElementById('typed');
(function type() {
  const words = typedWordsByLang[currentLang];
  const w = words[wi % words.length];
  typed.textContent = w.slice(0, ci);
  if (!deleting && ci < w.length) ci++;
  else if (deleting && ci > 0) ci--;
  else { deleting = !deleting; if (!deleting) wi = (wi + 1) % words.length; return setTimeout(type, deleting ? 1600 : 280); }
  setTimeout(type, deleting ? 40 : 80);
})();

// Page switcher (pindah menu tanpa scroll ke bawah)
const pages = document.querySelectorAll('.page');
const navMenuLinks = document.querySelectorAll('.nav-links a[data-page]');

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

// Terminal animation (sesuai bahasa aktif)
const term = document.getElementById('terminal');
function runTerminal() {
  if (!term) return;
  if (terminalTimer) clearTimeout(terminalTimer);
  const lines = terminalLinesByLang[currentLang];
  term.innerHTML = '';
  let i = 0;
  (function next() {
    if (i >= lines.length) {
      terminalTimer = setTimeout(runTerminal, 1000);
      return;
    }
    const [html, delay] = lines[i++];
    const div = document.createElement('div');
    div.innerHTML = html || '&nbsp;';
    term.appendChild(div);
    terminalTimer = setTimeout(next, delay);
  })();
}

// Contact form -> langsung kirim ke WhatsApp resmi +62 822-8315-5151
const toast = document.getElementById('toast');
document.getElementById('ctaForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const service = document.getElementById('fService').value;
  const msg = document.getElementById('fMsg').value.trim();
  const text = currentLang === 'en'
    ? `Hello PT Cendekia Gurindam Bertuah, my name is ${name}.\n\nService needed: ${service}\nMessage: ${msg}`
    : `Halo PT Cendekia Gurindam Bertuah, saya ${name}.\n\nLayanan: ${service}\nPesan: ${msg}`;
  window.open(`https://wa.me/6282283155151?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  e.target.reset();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
});

document.getElementById('year').textContent = new Date().getFullYear();

// Apply saved language & initialize active page
applyLanguage(currentLang);
const initialPage = location.hash.replace('#', '') || 'beranda';
switchPage(initialPage, false);
