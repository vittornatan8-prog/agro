
// ── LOADER ──
const loader = document.getElementById('loader');
const progress = document.getElementById('loader-progress');
let p = 0;
const interval = setInterval(() => {
  p += Math.random() * 18;
  if (p >= 100) { p = 100; clearInterval(interval); setTimeout(() => { loader.classList.add('hidden'); initSite(); }, 400); }
  progress.style.width = p + '%';
}, 80);

function initSite() {
  // ── CUSTOM CURSOR ──
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    cursorDot.style.left = mx + 'px'; cursorDot.style.top = my + 'px';
    cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
  document.querySelectorAll('button, a, .config-option, .chip, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // ── GSAP + ScrollTrigger ──
  gsap.registerPlugin(ScrollTrigger);

  // Hero animations
  const hero = document.getElementById('hero');
  hero.classList.add('loaded');
  gsap.to('#hero-eyebrow', { opacity: 1, y: 0, duration: .9, ease: 'power3.out', delay: .2 });
  gsap.to('#hero-title', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: .45 });
  gsap.to('#hero-subtitle', { opacity: 1, y: 0, duration: .9, ease: 'power3.out', delay: .75 });
  gsap.to('#hero-btns', { opacity: 1, y: 0, duration: .8, ease: 'power3.out', delay: 1.0 });

  // Hero parallax
  gsap.to('.hero-content', {
    yPercent: 35, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero-bg', {
    scale: 1.12, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Nav scroll
  ScrollTrigger.create({
    start: 'top -80px',
    onUpdate: self => {
      document.getElementById('nav').classList.toggle('scrolled', self.progress > 0);
    }
  });

  // Reveal animations
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 55 }, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });
  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.fromTo(el, { opacity: 0, x: -50 }, {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });
  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.fromTo(el, { opacity: 0, x: 50 }, {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });
  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.fromTo(el, { opacity: 0, scale: .94 }, {
      opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // Precision section: scale tractor on scroll
  gsap.fromTo('.precision-showcase svg', { scale: .88 }, {
    scale: 1.04, ease: 'none',
    scrollTrigger: { trigger: '.precision-showcase', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });

  // Performance cards stagger
  gsap.utils.toArray('.perf-card').forEach((card, i) => {
    gsap.fromTo(card, { opacity: 0, y: 60 }, {
      opacity: 1, y: 0, duration: .9, delay: i * .1, ease: 'power3.out',
      scrollTrigger: { trigger: '#performance', start: 'top 75%', toggleActions: 'play none none none' }
    });
  });

  // ── COUNTERS ──
  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.dataset.target;
    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo({ val: 0 }, { val: target, duration: 2.2, ease: 'power2.out',
          onUpdate: function() { counter.textContent = Math.round(this.targets()[0].val).toLocaleString('pt-BR'); }
        });
      }
    });
  });

  // ── SPOTLIGHT CURSOR REVEAL ──
  const spotContainer = document.getElementById('spotlight-container');
  const spotReveal = document.getElementById('spotlight-reveal');
  const hint = document.getElementById('spotlight-hint');
  let hintHidden = false;

  spotContainer.addEventListener('mousemove', e => {
    const rect = spotContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const r = 120;
    spotReveal.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
    if (!hintHidden) { hint.style.opacity = '0'; hintHidden = true; }
  });
  spotContainer.addEventListener('mouseleave', () => {
    spotReveal.style.clipPath = 'circle(0px at 50% 50%)';
    hint.style.opacity = '1'; hintHidden = false;
  });

  // ── GALLERY HORIZONTAL DRAG ──
  const track = document.getElementById('gallery-track');
  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown', e => {
    isDown = true; track.style.cursor = 'grabbing';
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.parentElement.scrollLeft;
  });
  track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.parentElement.scrollLeft = scrollLeft - walk;
  });
  track.style.cursor = 'grab';

  // Auto-scroll gallery
  let autoGallery = setInterval(() => {
    if (!isDown) track.parentElement.scrollLeft += 1;
  }, 20);

  // ── CUSTOMIZATION CHIPS ──
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  // ── CONFIG OPTIONS ──
  document.querySelectorAll('.config-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.config-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });

  // ── LENIS-LIKE SMOOTH SCROLL (manual implementation) ──
  // Simple smooth scroll with lerp
  let targetY = window.scrollY;
  let currentY = window.scrollY;
  const lerpFactor = 0.1;
  
  window.addEventListener('wheel', e => {
    targetY = Math.max(0, Math.min(document.body.scrollHeight - window.innerHeight, targetY + e.deltaY * 1.0));
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('touchstart', e => { startTouchY = e.touches[0].clientY; }, { passive: true });
  let startTouchY = 0;
  window.addEventListener('touchmove', e => {
    const delta = startTouchY - e.touches[0].clientY;
    targetY = Math.max(0, Math.min(document.body.scrollHeight - window.innerHeight, targetY + delta * 1.5));
    startTouchY = e.touches[0].clientY;
  }, { passive: true });

  function smoothScroll() {
    currentY += (targetY - currentY) * lerpFactor;
    if (Math.abs(targetY - currentY) > 0.05) {
      window.scrollTo(0, currentY);
    }
    requestAnimationFrame(smoothScroll);
  }
  smoothScroll();

  // ── CTA GRID PARALLAX ──
  gsap.to('.cta-grid-lines', {
    yPercent: -20, ease: 'none',
    scrollTrigger: { trigger: '#cta-final', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
}
