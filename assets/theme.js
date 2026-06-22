/* ============================================
   TAHOE MODERN — THEME JAVASCRIPT
   ============================================ */

(function () {
  'use strict';

  /* --- Header scroll behavior --- */
  const header = document.querySelector('.site-header');

  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* --- Mobile navigation --- */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavOverlay = document.querySelector('.mobile-nav__overlay');
  const mobileNavClose = document.querySelector('.mobile-nav__close');

  function openMobileNav() {
    mobileNav && mobileNav.classList.add('open');
    mobileNavOverlay && mobileNavOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNav && mobileNav.classList.remove('open');
    mobileNavOverlay && mobileNavOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  menuToggle && menuToggle.addEventListener('click', openMobileNav);
  mobileNavClose && mobileNavClose.addEventListener('click', closeMobileNav);
  mobileNavOverlay && mobileNavOverlay.addEventListener('click', closeMobileNav);

  /* --- Cart drawer --- */
  const cartDrawer = document.getElementById('cart-drawer');
  const cartButtons = document.querySelectorAll('[data-cart-toggle]');
  const cartOverlay = cartDrawer && cartDrawer.querySelector('.cart-drawer__overlay');
  const cartClose = cartDrawer && cartDrawer.querySelector('.cart-drawer__close');

  function openCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  cartButtons.forEach(btn => btn.addEventListener('click', openCartDrawer));
  cartOverlay && cartOverlay.addEventListener('click', closeCartDrawer);
  cartClose && cartClose.addEventListener('click', closeCartDrawer);

  /* --- Escape key closes overlays --- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeCartDrawer();
    }
  });

  /* --- Intersection Observer: reveal on scroll --- */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');

  if (revealEls.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* --- Smooth image loading --- */
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  lazyImages.forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'));
    }
  });

  /* --- Newsletter form --- */
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        form.innerHTML = '<p style="font-size:0.8rem;color:rgba(255,255,255,0.7);letter-spacing:0.1em;">Thank you for subscribing.</p>';
      }
    });
  });

  /* --- Inquiry form handling --- */
  const inquiryForm = document.querySelector('.inquiry-form form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      const submitBtn = inquiryForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
    });
  }

})();
