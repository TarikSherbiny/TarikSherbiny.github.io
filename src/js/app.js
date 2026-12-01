const text = {
  en: {
    theme: "Theme", system: "System", light: "Light", dark: "Dark", menu: "Navigation menu",
    instagram: "Instagram", behance: "Behance", linkedin: "LinkedIn", quickCall: "Call Tarek", quickChat: "WhatsApp",
    about: "About",
    aboutTitle: "About Tarek",
    downloadCV: "Download CV (PDF)",
    place: "Cairo, Egypt",
    bio: "Tarek is a Cairo-based videographer and reel creator with over four years of experience. He films the moments around a production as well as the action on stage, turning backstage footage, live performances and brand campaigns into short films for social media.",
    projects: "Selected projects",
    fest: "El Alamein Festival, 2023 and 2024",
    music: "Red Bull Music’s Mazika Salons, behind the scenes for seasons 6 and 7",
    cinema: "Cairo International Film Festival",
    career: "Career",
    dsRole: "Reel creator & videographer",
    dsText: "Worked alongside production crews to capture live events and campaign shoots. His behind-the-scenes work included advertising campaigns for Vodafone, Orange, WE and e&.",
    sawRole: "Videographer",
    sawDate: "2022 · Six months",
    sawText: "Shot and edited short-form videos for social media, from creative shoots to the final cut.",

    brand: 'Tarek El Sherbiny', first: 'Tarek', last: 'El Sherbiny', work: 'Work', contact: 'Contact',
    label: 'Photography & motion', sub: 'Photography, film & advertising', reel: 'Watch the showreel', explore: 'Explore work',
    selected: 'Selected', stills: 'work', index: '12 projects · 26 photographs', photography: 'Photography',
    query: 'Have a project in mind?', message: 'Message Tarek on Instagram', original: 'Original Instagram post',
    nextStill: 'Next photograph', playFilm: 'Play background video', pauseFilm: 'Pause background video', close: 'Close',
    title: 'Tarek El Sherbiny | Photography, Film & Advertising'
  },
  ar: {
    theme: "المظهر", system: "تلقائي", light: "فاتح", dark: "داكن", menu: "قائمة التنقّل",
    instagram: "إنستجرام", behance: "بيهانس", linkedin: "لينكدإن", quickCall: "اتصل بطارق", quickChat: "واتساب",
    about: "عن طارق",
    aboutTitle: "عن طارق",
    downloadCV: "تحميل السيرة الذاتية (PDF)",
    place: "القاهرة، مصر",
    bio: "طارق مصوّر فيديو وصانع ريلز من القاهرة، عنده أكتر من أربع سنين خبرة. بيصوّر اللي بيحصل على المسرح وفي الكواليس، وبيحوّل لقطات الحفلات والحملات الإعلانية لأفلام قصيرة للسوشيال ميديا.",
    projects: "من مشاريعه",
    fest: "مهرجان العلمين، ٢٠٢٣ و٢٠٢٤",
    music: "كواليس الموسمين السادس والسابع من «مزيكا صالونز» مع ريد بُل ميوزك",
    cinema: "مهرجان القاهرة السينمائي الدولي",
    career: "المسيرة المهنية",
    dsRole: "صانع ريلز ومصوّر فيديو",
    dsText: "اشتغل مع فرق الإنتاج في تصوير الفعاليات والحملات الإعلانية، وغطّى كواليس إعلانات لفودافون وأورنج وWE وe&.",
    sawRole: "مصوّر فيديو",
    sawDate: "٢٠٢٢ · ست شهور",
    sawText: "صوّر وعمل مونتاج لفيديوهات قصيرة للسوشيال ميديا، من جلسات التصوير لحد النسخة النهائية.",

    brand: 'طارق الشربيني', first: 'طارق', last: 'الشربيني', work: 'الأعمال', contact: 'تواصل',
    label: 'صور وأفلام', sub: 'تصوير فوتوغرافي وفيديو وإعلانات', reel: 'شاهد الشوريل', explore: 'تصفّح الأعمال',
    selected: 'أعمال', stills: 'مختارة', index: '١٢ مشروع · ٢٦ صورة', photography: 'تصوير فوتوغرافي',
    query: 'عندك مشروع في بالك؟', message: 'راسل طارق على إنستجرام', original: 'المنشور الأصلي على إنستجرام',
    nextStill: 'الصورة التالية', playFilm: 'تشغيل فيديو الخلفية', pauseFilm: 'إيقاف فيديو الخلفية مؤقتًا', close: 'إغلاق',
    title: 'طارق الشربيني | تصوير فوتوغرافي وفيديو وإعلانات'
  }
};
const get = (id) => document.getElementById(id);
const viewer = get('viewer');
const film = get('hero-film');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
function updateFilmControl() {
  get('film-toggle').textContent = text[lang][film.paused ? 'playFilm' : 'pauseFilm'];
}
function playFilm() {
  if (!film.hasAttribute('src')) film.src = film.dataset.src;
  film.muted = true;
  film.play().catch(updateFilmControl);
}
let active = 0;
let lang = 'en';
try { if (localStorage.getItem('tarek-portfolio-language') === 'ar') lang = 'ar'; } catch {}
let filter = 'all';
const visiblePhotos = () => photographs.filter(photo => filter === 'all' || albums[photo.album].category === filter);
const visibleProjects = () => projects.filter(project => filter === 'all' || project.category === filter);
function updateDetail() {
  const photo = visiblePhotos()[active];
  const album = albums[photo.album];
  get('detail-image').src = 'assets/images/' + photo.slug + '.webp';
  get('detail-image').alt = photo[lang];
  get('detail-title').textContent = photo[lang];
  get('detail-date').textContent = album.date;
  get('description').textContent = album[lang].text;
  get('original').href = 'https://www.instagram.com/p/' + album.post + '/?img_index=' + photo.frame;
}
let cards = [];
function drawGallery() {
  const ar = lang === 'ar';
  const grid = get('cards');
  grid.replaceChildren();
  get('filters').replaceChildren();
  const categoryKeys = Object.keys(categories);
  for (const key of categoryKeys) {
    const tab = document.createElement('button');
    tab.textContent = categories[key][lang];
    tab.setAttribute('aria-pressed', String(filter === key));
    tab.onclick = () => { filter = key; drawGallery(); get('filters').children[categoryKeys.indexOf(key)].focus(); queueMotion(); };
    get('filters').append(tab);
  }
  get('album-note').textContent = ar
    ? 'صور من إنستجرام وأغلفة مشروعات من بيهانس. اختار نوع الشغل؛ أغلفة بيهانس تفتح المشروع الكامل.'
    : 'Instagram photographs and Behance project covers. Choose a category; Behance covers open the full project.';
  cards = visibleProjects().map(project => {
    const card = document.createElement('a');
    card.className = 'card project-card';
    card.href = project.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.innerHTML = '<span class="frame"><img loading="lazy" alt=""><span class="source-badge"></span></span><span class="meta"><strong></strong><i aria-hidden="true">↗</i></span><span class="date"></span>';
    card.querySelector('img').src = 'assets/images/behance-' + project.slug + '.webp';
    card.querySelector('img').alt = project[lang] + (ar ? ' — غلاف مشروع' : ' — project cover');
    card.querySelector('strong').textContent = project[lang];
    card.querySelector('.date').textContent = categories[project.category][lang];
    card.querySelector('.source-badge').textContent = ar ? 'مشروع على بيهانس' : 'Behance project';
    card.setAttribute('aria-label', project[lang] + (ar ? ' — افتح المشروع على بيهانس' : ' — view project on Behance'));
    grid.append(card);
    return card;
  });
  visiblePhotos().forEach((photo, index) => {
    const card = document.createElement('button');
    card.className = 'card';
    card.innerHTML = '<span class="frame"><img loading="lazy" alt=""></span><span class="meta"><strong></strong><i aria-hidden="true">↗</i></span><span class="date"></span>';
    card.querySelector('img').src = 'assets/images/' + photo.slug + '-thumb.webp';
    card.querySelector('strong').textContent = photo[lang];
    card.querySelector('.date').textContent = albums[photo.album][lang].title;
    card.onclick = () => { active = index; updateDetail(); viewer.showModal(); get('close').focus(); };
    grid.append(card);
    cards.push(card);
  });
}
function render() {
  const copy = text[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = copy.title;
  document.querySelectorAll('[data-word]').forEach(node => { node.textContent = copy[node.dataset.word]; });
  syncThemeControls();
  get('menu-toggle').setAttribute('aria-label', copy.menu);
  get('close').setAttribute('aria-label', copy.close);
  document.querySelector('.brand').setAttribute('aria-label',copy.brand);
  get('language').lang = lang === 'ar' ? 'en' : 'ar';
  get('language').textContent = lang === 'ar' ? 'English' : 'العربية';
  drawGallery();
  updateFilmControl();
  if (viewer.open) updateDetail();
}
const themeToggle = get('theme-toggle');
let themeTimer;
function syncThemeControls() {
  const ar = lang === 'ar';
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-checked', String(dark));
  themeToggle.setAttribute('aria-label', ar ? 'الوضع الداكن' : 'Dark mode');
  themeToggle.title = dark ? (ar ? 'التبديل للوضع الفاتح' : 'Switch to light mode') : (ar ? 'التبديل للوضع الداكن' : 'Switch to dark mode');
}
function chooseTheme(choice) {
  const root = document.documentElement;
  root.classList.add('theme-changing');
  themeChoice = choice;
  applyTheme();
  syncThemeControls();
  clearTimeout(themeTimer);
  themeTimer = setTimeout(() => root.classList.remove('theme-changing'), 400);
  try { localStorage.setItem('tarek-theme', choice); } catch {}
}
themeToggle.onclick = () => chooseTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
deviceTheme.addEventListener('change', syncThemeControls);
const menuButton = get('menu-toggle');
const nav = get('site-nav');
const mobileNav = matchMedia('(max-width:700px)');
function closeMenu(restoreFocus = false) {
  menuButton.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menuButton.focus();
}
menuButton.onclick = () => menuButton.setAttribute('aria-expanded', String(menuButton.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => {
  if (mobileNav.matches && event.target.closest('a,button')) closeMenu(event.target.closest('button') !== null);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
for (const type of ['pointerdown', 'focusin']) document.addEventListener(type, event => {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
mobileNav.addEventListener('change', () => closeMenu());
get('language').onclick = () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  render();
  try { localStorage.setItem('tarek-portfolio-language', lang); } catch {}
};
film.addEventListener('play', updateFilmControl);
film.addEventListener('pause', updateFilmControl);
get('film-toggle').onclick = () => { if (film.paused) playFilm(); else film.pause(); };
if (!motionPreference.matches) playFilm();
motionPreference.addEventListener('change', () => { if (motionPreference.matches) film.pause(); });
get('advance').onclick = () => { active = (active + 1) % visiblePhotos().length; updateDetail(); };
get('close').onclick = () => viewer.close();
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
render();

// Use the document scroll position so touch, keyboard and anchor links follow the same sequence.

const track = document.querySelector('.hero-track');
const opening = track.querySelector('.hero');
const revealBlocks = [...document.querySelectorAll('.works .heading, .bio-block, .career li, .contact')];
revealBlocks.forEach(block => block.dataset.reveal = '');
const clamp = n => Math.max(0, Math.min(1, n));
let scheduled = false;
function paintMotion() {
  scheduled = false;
  if (motionPreference.matches) return;
  const height = window.innerHeight;
  const trackRect = track.getBoundingClientRect();
  const travel = trackRect.height - opening.offsetHeight;
  const progress = clamp(-trackRect.top / Math.max(1, travel));
  const reveals = revealBlocks.map(block => clamp((height - block.getBoundingClientRect().top) / (height * .30)));
  const frames = cards.map(card => clamp((height - card.getBoundingClientRect().top) / (height * .38)));
  opening.style.setProperty('--crop-y', (progress * 10) + '%');
  opening.style.setProperty('--crop-x', (progress * 19) + '%');
  opening.style.setProperty('--image-scale', 1 + progress * .16);
  opening.style.setProperty('--shade', 1 - progress * .48);
  opening.style.setProperty('--rise', (-progress * 85) + 'px');
  opening.style.setProperty('--ink-alpha', 1 - clamp(progress * 1.5));
  revealBlocks.forEach((block, index) => {
    const t = reveals[index];
    block.style.setProperty('--enter-y', ((1-t)*55)+'px');
    block.style.setProperty('--enter-opacity', .25+.75*t);
  });
  cards.forEach((card, index) => {
    const t = clamp(frames[index]*1.24 - (index % 3)*.08);
    card.style.setProperty('--mask-top', ((1-t)*65)+'%');
    card.style.setProperty('--frame-zoom', 1+(1-t)*.14);
  });
}
function queueMotion() {
  if (!scheduled && !motionPreference.matches) {
    scheduled = true;
    requestAnimationFrame(paintMotion);
  }
}
function syncMotion() {
  document.documentElement.classList.toggle('motion', !motionPreference.matches);
  queueMotion();
}
window.addEventListener('scroll', queueMotion, {passive:true});
window.addEventListener('resize', queueMotion);
new ResizeObserver(queueMotion).observe(document.body);
motionPreference.addEventListener('change', syncMotion);
syncMotion();
