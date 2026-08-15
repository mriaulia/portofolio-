// Reveal sections on scroll
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll(
    '.about-card, .inv-slot, .edu-card, .timeline-item, .quest-card, .badge-card, .contact-card'
  );
  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  // Stagger reveal slightly within each grid for a nicer cascade
  document.querySelectorAll('.inventory-grid, .badge-grid, .quest-grid, .contact-grid').forEach((grid) => {
    Array.from(grid.children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 70}ms`;
    });
  });
});
