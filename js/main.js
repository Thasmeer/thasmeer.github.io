const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.textContent = isOpen ? 'Menu' : 'Close';
    siteNav.classList.toggle('is-open', !isOpen);
  });
  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = 'Menu';
      siteNav.classList.remove('is-open');
    }
  });
}

const progressFill = document.querySelector('.page-progress span');
const markerNumber = document.querySelector('.page-marker-number');
const markerLabel = document.querySelector('.page-marker-label');
const markerTrack = document.querySelector('.page-marker i');
const chapters = [...document.querySelectorAll('[data-chapter]')];
let framePending = false;

function updateScrollDetails() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  if (progressFill) progressFill.style.transform = `scaleX(${progress})`;
  let active = chapters[0];
  for (const chapter of chapters) {
    if (chapter.getBoundingClientRect().top <= window.innerHeight * 0.44) active = chapter;
  }
  if (active && markerNumber && markerLabel) {
    markerNumber.textContent = active.dataset.chapter;
    markerLabel.textContent = active.dataset.label;
    if (markerTrack) markerTrack.style.setProperty('--chapter-progress', active.dataset.chapter / chapters.length);
  }
  framePending = false;
}

window.addEventListener('scroll', () => {
  if (!framePending) {
    framePending = true;
    window.requestAnimationFrame(updateScrollDetails);
  }
}, { passive: true });
window.addEventListener('resize', updateScrollDetails, { passive: true });
updateScrollDetails();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.body.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.atlas-card,.proof-item,.work-story,.about-photo-wrap,.about-copy,.interlude-inner,.contact-body').forEach((item) => revealObserver.observe(item));
}
