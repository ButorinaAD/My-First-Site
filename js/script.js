const movingTexts = document.querySelectorAll(
  '.big-footer-text, .small-footer-text, .big-footer-text-page-2, .small-footer-text-page-2'
);

window.addEventListener('scroll', () => {
  movingTexts.forEach(text => {
    const rect = text.getBoundingClientRect();
    const screenH = window.innerHeight;

    const progress = 1 - Math.min(Math.max(rect.top / screenH, 0), 1);

    const isSmall = text.classList.contains('small-footer-text') ||
                    text.classList.contains('small-footer-text-page-2');

    const direction = isSmall ? 1 : -1;

    text.style.transform = `translateX(${direction * progress * 200}px)`;
  });
});
