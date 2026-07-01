// Sticky nav state
const nav = document.getElementById('nav');
const onScroll = () => {
  if (window.scrollY > 60) nav.classList.add('is-stuck');
  else nav.classList.remove('is-stuck');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal
const revealTargets = document.querySelectorAll(
  '.intro__grid, .card, .story__content, .story__media, .review, .find__info, .find__map, .section-head'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => io.observe(el));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
