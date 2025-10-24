// slideshow.js — smooth 10s fade slideshow with frame consistency
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slideshow figure");
  const prev = document.querySelector(".slideshow .prev");
  const next = document.querySelector(".slideshow .next");

  let current = 0;
  let autoSlideInterval;

  // --- Initialization ---
  slides.forEach((slide, i) => {
    slide.style.opacity = i === 0 ? "1" : "0";
    slide.style.zIndex = i === 0 ? "2" : "1";
    slide.style.display = "block"; // keep all in layout to avoid jump
  });

  // --- Transition Function ---
  function fadeToSlide(nextIndex) {
    if (nextIndex === current) return;

    const currentSlide = slides[current];
    const nextSlide = slides[nextIndex];

    nextSlide.style.zIndex = "3";
    nextSlide.style.opacity = "0";
    nextSlide.style.display = "block";

    requestAnimationFrame(() => {
      nextSlide.style.transition = "opacity 1.5s ease";
      nextSlide.style.opacity = "1";
    });

    setTimeout(() => {
      currentSlide.style.opacity = "0";
      currentSlide.style.zIndex = "1";
      nextSlide.style.zIndex = "2";
      current = nextIndex;
    }, 1600);
  }

  // --- Slide Controls ---
  function nextSlide() {
    const nextIndex = (current + 1) % slides.length;
    fadeToSlide(nextIndex);
  }

  function prevSlide() {
    const prevIndex = (current - 1 + slides.length) % slides.length;
    fadeToSlide(prevIndex);
  }

  // --- Auto Rotation ---
  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 10000); // every 10 seconds
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  // --- Event Listeners ---
  next.addEventListener("click", () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
  });

  prev.addEventListener("click", () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
  });

  const slideshow = document.querySelector(".slideshow");
  slideshow.addEventListener("mouseenter", stopAutoSlide);
  slideshow.addEventListener("mouseleave", startAutoSlide);

  startAutoSlide();
});
