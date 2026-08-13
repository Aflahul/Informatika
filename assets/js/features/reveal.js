export function setupReveal({ selector = '[data-reveal]', threshold = .12 } = {}) {
  const items = [...document.querySelectorAll(selector)];
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold });
  items.forEach((item) => observer.observe(item));
}
