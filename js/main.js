// Minimal JS for interactions and data rendering

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => navLinks?.classList.toggle('open'));

// Year
const yearEl = document.getElementById('year');
yearEl && (yearEl.textContent = String(new Date().getFullYear()));

// Animated stats counters
function animateCounters(){
  const nums = document.querySelectorAll('.num[data-count]');
  nums.forEach(n => {
    const target = parseInt(n.getAttribute('data-count') || '0', 10);
    let cur = 0;
    const step = Math.max(1, Math.round(target / 60));
    const tick = () => {
      cur = Math.min(target, cur + step);
      n.textContent = String(cur);
      if(cur < target) requestAnimationFrame(tick);
    };
    tick();
  });
}

// On intersection
const about = document.getElementById('about');
if (about) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) { animateCounters(); io.disconnect(); } });
  }, { threshold: 0.2 });
  io.observe(about);
}

// Section reveal for smooth entrance (expose observer globally for reuse)
window.__revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.section, .card, .project, .timeline-item, .hero__text').forEach(el => el.classList.add('reveal'));
document.querySelectorAll('.reveal').forEach(el => window.__revealObserver.observe(el));

// Accent color cycle (applies to CSS vars)
const accents = [
  { primary: '#6c8efb', accent: '#8ef7d6' },
  { primary: '#f39c12', accent: '#ffd89b' },
  { primary: '#9b59b6', accent: '#f6c1ff' },
  { primary: '#2ecc71', accent: '#bff0d6' }
];
let accentIndex = 0;
function applyAccent(i){
  const root = document.documentElement;
  const a = accents[i % accents.length];
  root.style.setProperty('--primary', a.primary);
  root.style.setProperty('--accent', a.accent);
}
applyAccent(0);
setInterval(()=>{ accentIndex = (accentIndex+1) % accents.length; applyAccent(accentIndex); }, 6000);

// Hover sparkle: small effect for project cards
document.addEventListener('mouseover', (e)=>{
  const p = e.target.closest('.project');
  if(p) p.style.borderColor = 'rgba(255,255,255,0.06)';
});

// Ensure portrait has small float animation
const portrait = document.querySelector('.portrait');
if(portrait){ portrait.style.transition = 'transform .9s ease-in-out'; let up=true; setInterval(()=>{ portrait.style.transform = up? 'translateY(-8px)':'translateY(0)'; up=!up; }, 3500); }

// Projects rendering
function renderProjects(list){
  const grid = document.getElementById('projectGrid');
  if(!grid) return;
  grid.innerHTML = list.map(p => `
    <article class="project card">
      <div class="thumb"><img loading="lazy" src="${p.image}" alt="${p.title} screenshot"></div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div style="margin-top:12px; display:flex; gap:10px;">
        ${p.demo ? `<a class="btn btn--primary" href="${p.demo}" target="_blank" rel="noopener">Live</a>` : ''}
      </div>
    </article>
  `).join('');
}

// Timeline rendering
function renderTimeline(items){
  const root = document.getElementById('timeline');
  if(!root) return;
  root.innerHTML = items.map((it, idx) => `
    <div class="timeline-item card reveal" style="--i:${idx}">
      <span class="dot" aria-hidden="true"></span>
      <div class="inner">
        <div class="meta">${it.period} • ${it.location}</div>
        <h3>${it.role} – ${it.org}</h3>
        <ul>${it.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
      </div>
    </div>
  `).join('');

  // observe newly added timeline items for reveal if observer exists
  document.querySelectorAll('.timeline-item.reveal').forEach(el => {
    if(window.__revealObserver) window.__revealObserver.observe(el);
  });
}

// Contact form (demo – no backend)
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  if(status) status.textContent = 'Sending...';
  setTimeout(() => {
    if(status) status.textContent = 'Thanks! I will get back to you soon.';
    form.reset();
  }, 700);
});

// Load data
window.addEventListener('DOMContentLoaded', () => {
  if(window.PROJECTS) renderProjects(window.PROJECTS);
  if(window.EXPERIENCE) renderTimeline(window.EXPERIENCE);
});

// Smooth download feedback for CV button
const dl = document.getElementById('downloadCV');
if(dl){ dl.addEventListener('click', ()=>{ dl.classList.add('downloading'); setTimeout(()=>dl.classList.remove('downloading'),1200); }); }

// Types (JSDoc) for clarity
/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} description
 * @property {string} image
 * @property {string[]} tags
 * @property {string=} demo
 * @property {string=} source
 */

/**
 * @typedef {Object} Experience
 * @property {string} role
 * @property {string} org
 * @property {string} period
 * @property {string} location
 * @property {string[]} points
 */
