document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Shrink the sticky header's logo on scroll (same pattern as the Home State Inspections site)
  var siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    var updateHeaderScroll = function () {
      siteHeader.classList.toggle('scrolled', window.scrollY > 40);
    };
    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  }

  // Hero slideshow (home page)
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      var current = 0;
      setInterval(function () {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
      }, 5500);
    }
  }

  // Scroll-reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Generic Formspree-style form handler: any <form data-async> on the page
  document.querySelectorAll('form[data-async]').forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) { status.style.color = ''; status.textContent = 'Sending...'; }
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            if (status) {
              status.textContent = form.dataset.successMessage || "Thanks — we'll be in touch shortly.";
              status.style.color = 'var(--good)';
            }
            form.reset();
          } else {
            response.json().then(function (data) {
              var msg = (data && data.errors) ? data.errors.map(function (er) { return er.message; }).join(', ') : 'Something went wrong — please try again or use the contact page.';
              if (status) { status.textContent = msg; status.style.color = '#c0392b'; }
            }).catch(function () {
              if (status) { status.textContent = 'Something went wrong — please try again or use the contact page.'; status.style.color = '#c0392b'; }
            });
          }
        })
        .catch(function () {
          if (status) { status.textContent = 'Something went wrong — please try again or use the contact page.'; status.style.color = '#c0392b'; }
        });
    });
  });
});
