/* ── Cursor glow ── */
    const glow = document.getElementById('cursorGlow');
    let mx = -300, my = -300;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      glow.style.left = mx + 'px';
      glow.style.top = my + 'px';
    });

    /* ── Navbar scroll ── */
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });

    /* ── Scroll reveal with stagger ── */
    const revEls = document.querySelectorAll('.reveal');
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        // Find siblings for stagger
        const parent = e.target.parentElement;
        const siblings = [...parent.querySelectorAll('.reveal:not(.visible)')];
        const idx = siblings.indexOf(e.target);
        const delay = e.target.style.transitionDelay || (idx * 0.08) + 's';
        e.target.style.transitionDelay = delay;
        e.target.classList.add('visible');
        revObs.unobserve(e.target);
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
    revEls.forEach(el => revObs.observe(el));

    /* ── Hamburger ── */
    const ham = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    /* ── Smooth scroll ── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
      });
    });

    /* ── Card tilt micro-interaction ── */
    document.querySelectorAll('.card, .tool-card, .agc').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `
      translateY(-8px)
      rotateX(${-y * 5}deg)
      rotateY(${x * 5}deg)
      scale(1.01)
    `;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform .5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow .4s, border-color .3s';
      });
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform .15s ease, box-shadow .4s, border-color .3s';
      });
    });

    /* ── Animated counter ── */
    function animateCounter(el, target, suffix = '') {
      let start = 0;
      const duration = 1800;
      const step = timestamp => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    const statsObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const nums = e.target.querySelectorAll('.stat-num');
        nums.forEach(n => {
          const txt = n.textContent;
          const num = parseInt(txt.replace(/\D/g, ''));
          const suffix = txt.replace(/[\d]/g, '');
          animateCounter(n, num, suffix);
        });
        statsObs.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) statsObs.observe(statsSection);