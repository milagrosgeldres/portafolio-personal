// main.js - Portafolio de Milagros Geldres
document.addEventListener('DOMContentLoaded', () => {
  // 1. Navegación suave para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80; // Compensar navbar fija
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // 2. Efecto de navbar al hacer scroll
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
      }
    });
  }

  // 3. Animación al hacer scroll (fade-in suave)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  // Aplicar animación a secciones y tarjetas
  document.querySelectorAll('.section, .project-card').forEach(el => {
    el.classList.add('animate-hidden');
    observer.observe(el);
  });

  // 4. Botón de "Volver arriba"
  const backToTop = document.createElement('button');
  backToTop.textContent = '↑';
  backToTop.classList.add('back-to-top');
  document.body.appendChild(backToTop);

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    backToTop.style.opacity = window.scrollY > 400 ? '1' : '0';
    backToTop.style.visibility = window.scrollY > 400 ? 'visible' : 'hidden';
  });
});

// Inyectar estilos necesarios para animaciones y botón
(function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    /* Animación de aparición */
    .animate-hidden {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .animate-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }

    /* Botón volver arriba */
    .back-to-top {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #6b46c1, #805ad5);
      color: white;
      border: none;
      border-radius: 50%;
      font-size: 1.4rem;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(107, 70, 193, 0.4);
      z-index: 100;
    }
    .back-to-top:hover {
      transform: translateY(-3px);
      background: linear-gradient(135deg, #5a3ab0, #704fc6);
    }
  `;
  document.head.appendChild(style);
})();