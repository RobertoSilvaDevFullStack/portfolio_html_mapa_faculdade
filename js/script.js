(function () {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('[data-menu-button]');
  const mobileNav = document.getElementById('mobile-navigation');
  const revealElements = document.querySelectorAll('[data-reveal]');
  const contactForm = document.querySelector('[data-contact-form]');
  const statusMessage = document.querySelector('[data-form-status]');
  const yearSlot = document.querySelector('[data-current-year]');
  const canvas = document.getElementById('matrix-canvas');

  if (yearSlot) {
    yearSlot.textContent = String(new Date().getFullYear());
  }

  const closeMenu = () => {
    header?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (mobileNav) {
      mobileNav.hidden = true;
    }
  };

  const openMenu = () => {
    header?.classList.add('is-open');
    menuButton?.setAttribute('aria-expanded', 'true');
    if (mobileNav) {
      mobileNav.hidden = false;
    }
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = header?.classList.contains('is-open');
    if (isOpen) {
      closeMenu();
      return;
    }

    openMenu();
  });

  mobileNav?.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!header || !menuButton || !mobileNav) return;

    if (header.contains(target)) return;
    if (header.classList.contains('is-open')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const target = event.currentTarget;
      if (!(target instanceof HTMLAnchorElement)) return;

      const id = target.getAttribute('href');
      if (!id || id === '#') return;

      const element = document.querySelector(id);
      if (!element) return;

      event.preventDefault();
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMenu();
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0,
      rootMargin: '0px 0px -10% 0px',
    },
  );

  revealElements.forEach((element) => observer.observe(element));

  if (contactForm && statusMessage) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();

      contactForm.reset();
      statusMessage.textContent = `Mensagem simulada enviada com sucesso${name ? `, ${name}` : ''}. Em um ambiente com backend, os dados seriam processados aqui.`;
      statusMessage.style.color = '#54d17a';
    });
  }

  if (canvas instanceof HTMLCanvasElement) {
    const context = canvas.getContext('2d');
    if (context) {
      const characters = '01';
      const fontSize = 16;
      let columns = 0;
      let drops = [];
      let timerId = 0;

      const isMobile = () => window.innerWidth < 768;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        columns = Math.floor(canvas.width / (isMobile() ? fontSize * 2 : fontSize));
        drops = Array.from({ length: columns }, () => 1);
      };

      const draw = () => {
        context.fillStyle = 'rgba(0, 15, 41, 0.07)';
        context.fillRect(0, 0, canvas.width, canvas.height);

        context.fillStyle = '#00c2e8';
        context.font = `${fontSize}px monospace`;

        const step = isMobile() ? fontSize * 2 : fontSize;

        for (let index = 0; index < drops.length; index += 1) {
          const char = characters.charAt(Math.floor(Math.random() * characters.length));
          context.fillText(char, index * step, drops[index] * fontSize);

          if (drops[index] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[index] = 0;
          }

          drops[index] += 1;
        }
      };

      const start = () => {
        resize();
        if (timerId) {
          window.clearInterval(timerId);
        }
        timerId = window.setInterval(draw, isMobile() ? 55 : 33);
      };

      start();
      window.addEventListener('resize', start, { passive: true });
    }
  }
})();