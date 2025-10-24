// lazyload.js – image observer for smooth progressive reveals
document.addEventListener("DOMContentLoaded", () => {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  // Only run if IntersectionObserver is supported
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src; // fallback
          img.addEventListener("load", () => {
            img.classList.add("lazy-loaded");
          });
          obs.unobserve(img);
        }
      });
    }, { rootMargin: "200px 0px" });

    lazyImages.forEach(img => observer.observe(img));
  } else {
    // fallback for older browsers
    lazyImages.forEach(img => {
      img.classList.add("lazy-loaded");
    });
  }
});
