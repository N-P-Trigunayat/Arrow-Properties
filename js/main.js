/* Arrow Properties — Main JS */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar Scroll ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Active Nav Link ── */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── Scroll Reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => io.observe(el));
  }

  /* ── Counter Animation ── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();
    (function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    })(performance.now());
  }
  const counters = document.querySelectorAll('[data-target]');
  if (counters.length) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(el => cio.observe(el));
  }

  /* ── Marquee (Builder logos) ── */
  document.querySelectorAll('.marquee-track').forEach(track => {
    const clone = track.innerHTML;
    track.insertAdjacentHTML('beforeend', clone);
  });

  /* ── Testimonial Carousel ── */
  const testimonials = document.querySelectorAll('.testimonial-slide');
  const dots         = document.querySelectorAll('.testi-dot');
  if (testimonials.length) {
    let current = 0;
    function goTo(n) {
      testimonials[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (n + testimonials.length) % testimonials.length;
      testimonials[current].classList.add('active');
      dots[current]?.classList.add('active');
    }
    goTo(0);
    document.querySelector('.testi-prev')?.addEventListener('click', () => goTo(current - 1));
    document.querySelector('.testi-next')?.addEventListener('click', () => goTo(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    setInterval(() => goTo(current + 1), 5500);
  }

  /* ── Property Type Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const propCards  = document.querySelectorAll('.filterable');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const type = btn.dataset.filter;
        propCards.forEach(card => {
          const match = type === 'all' || card.dataset.type === type;
          card.style.opacity = match ? '1' : '0.3';
          card.style.transform = match ? '' : 'scale(0.97)';
          card.style.pointerEvents = match ? '' : 'none';
        });
      });
    });
  }

  /* ── Search Bar (Homepage) ── */
  const searchForm = document.getElementById('heroSearch');
  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      const val = searchForm.querySelector('input').value.trim();
      if (val) window.location.href = `properties.html?q=${encodeURIComponent(val)}`;
    });
  }

  /* ── Contact Form ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = '✓ Sent! We\'ll be in touch';
      btn.style.background = '#16a34a';
      btn.disabled = true;
    });
  }

  /* ── Mobile Nav Toggle ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
  }

  /* ── Range Slider ── */
  const rangeSlider = document.getElementById('budgetRange');
  const rangeLabel  = document.getElementById('budgetLabel');
  if (rangeSlider && rangeLabel) {
    const fmt = v => v >= 100 ? `₹${v/100}Cr` : `₹${v}L`;
    rangeSlider.addEventListener('input', () => rangeLabel.textContent = fmt(rangeSlider.value));
    rangeLabel.textContent = fmt(rangeSlider.value);
  }

  /* ── Image Gallery (Detail Page) ── */
  const mainImg   = document.getElementById('galleryMain');
  const thumbs    = document.querySelectorAll('.gallery-thumb');
  if (mainImg && thumbs.length) {
    thumbs.forEach(t => {
      t.addEventListener('click', () => {
        mainImg.src = t.dataset.full;
        thumbs.forEach(x => x.classList.remove('active'));
        t.classList.add('active');
      });
    });
  }

  /* ── Tab Navigation (Detail Page) ── */
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabPanels  = document.querySelectorAll('.tab-panel');
  if (tabBtns.length) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab)?.classList.add('active');
      });
    });
  }

});