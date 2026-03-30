// MT LOC - Main JS

document.addEventListener('DOMContentLoaded', () => {

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-list');

  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      navList.classList.toggle('active');
      toggle.setAttribute('aria-expanded', navList.classList.contains('active'));
    });
  }

  // Close menu on link click (mobile)
  document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navList.classList.remove('active');
      }
    });
  });

  // Simple product search/filter
  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      document.querySelectorAll('.product-card').forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = title.includes(term) ? '' : 'none';
      });
    });
  }

  // Hero Carousel
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');

  if (slides.length > 1) {
    let current = 0;
    let interval;

    function goToSlide(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = index;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    function nextSlide() {
      goToSlide((current + 1) % slides.length);
    }

    function startAutoplay() {
      interval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
      clearInterval(interval);
      startAutoplay();
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoplay();
      });
    });

    // Swipe support for mobile
    let touchStartX = 0;
    const heroEl = document.querySelector('.hero');

    if (heroEl) {
      heroEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      heroEl.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            goToSlide((current + 1) % slides.length);
          } else {
            goToSlide((current - 1 + slides.length) % slides.length);
          }
          resetAutoplay();
        }
      }, { passive: true });
    }

    startAutoplay();
  }
});
