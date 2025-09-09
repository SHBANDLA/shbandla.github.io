// Mobile nav
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form stub
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', () => {
    const status = document.getElementById('formStatus');
    status.textContent = 'Thanks! Your message has been staged (demo only).';
    setTimeout(() => status.textContent = '', 4000);
  });
}

// Reveal-on-scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in'); });
},{threshold:.2});
document.querySelectorAll('.skill-card,.cert,.h-node,.card,.t-item').forEach(el=>observer.observe(el));

// Certifications carousel controls
(function(){
  const wrap = document.querySelector('.cert-carousel');
  if(!wrap) return;
  const prev = document.querySelector('.car-btn.prev');
  const next = document.querySelector('.car-btn.next');
  const step = 320;
  function go(delta){ wrap.scrollBy({ left: delta, behavior: 'smooth' }); }
  prev?.addEventListener('click', ()=>go(-step));
  next?.addEventListener('click', ()=>go(step));
  wrap.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight') go(step);
    if(e.key === 'ArrowLeft') go(-step);
  });
})();