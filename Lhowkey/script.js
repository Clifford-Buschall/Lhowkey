/**
 * Emmanuel Opoku — Personal Brand Website
 * script.js — All JavaScript functionality
 * Vanilla JS only, no dependencies
 */

/* =============================================
   1. LOADING SCREEN
   ============================================= */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Hide loader after animation completes
  window.addEventListener('load', function () {
    setTimeout(function () {
      loader.classList.add('hidden');
      // Remove from DOM after transition ends to free resources
      loader.addEventListener('transitionend', function () {
        loader.remove();
      }, { once: true });
    }, 1800);
  });
})();


/* =============================================
   2. NAVIGATION — scroll behaviour & mobile menu
   ============================================= */
(function initNav() {
  var navbar    = document.getElementById('navbar');
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileLinks = document.querySelectorAll('.mobile-link');
  var navLinks    = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  // Sticky shadow on scroll
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(!isOpen));
  });

  // Close mobile menu when a link is clicked
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav link highlighting on scroll
  var sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    var scrollY = window.scrollY + 90;
    sections.forEach(function (sec) {
      var top    = sec.offsetTop;
      var height = sec.offsetHeight;
      var id     = sec.getAttribute('id');
      var link   = document.querySelector('.nav-links a[href="#' + id + '"]');
      if (!link) return;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
})();


/* =============================================
   3. SCROLL REVEAL ANIMATIONS
   ============================================= */
(function initReveal() {
  var elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el    = entry.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(function () {
          el.classList.add('revealed');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();


/* =============================================
   4. HERO ROLE ROTATOR
   ============================================= */
(function initRoleRotator() {
  var display = document.getElementById('roleDisplay');
  if (!display) return;

  var roles = ['Presenter', 'Blogger', 'Media Marketer', 'Video Editor', 'Digital Storyteller'];
  var index = 0;

  function nextRole() {
    // Fade out
    display.classList.add('fade-out');
    setTimeout(function () {
      index = (index + 1) % roles.length;
      display.textContent = roles[index];
      display.classList.remove('fade-out');
      display.classList.add('fade-in');
      setTimeout(function () {
        display.classList.remove('fade-in');
      }, 300);
    }, 300);
  }

  // Start rotating after a short delay
  setInterval(nextRole, 2500);
})();


/* =============================================
   5. ANIMATED COUNTERS (hero stats)
   ============================================= */
(function initCounters() {
  var counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  var started = false;

  function easeOutQuad(t) { return t * (2 - t); }

  function animateCounters() {
    if (started) return;
    started = true;

    counters.forEach(function (counter) {
      var target   = parseInt(counter.getAttribute('data-target'), 10);
      var duration = 1800;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed  = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased    = easeOutQuad(progress);
        counter.textContent = Math.round(eased * target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = target;
        }
      }

      requestAnimationFrame(step);
    });
  }

  // Trigger when hero stats enter viewport
  var statsSection = document.querySelector('.hero-stats');
  if (!statsSection) return;

  var observer = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.unobserve(statsSection);
    }
  }, { threshold: 0.5 });

  observer.observe(statsSection);
})();


/* =============================================
   6. SKILL BAR ANIMATIONS
   ============================================= */
(function initSkillBars() {
  var fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var fill  = entry.target;
        var width = fill.getAttribute('data-width');
        // Small delay so user sees the bar animate in
        setTimeout(function () {
          fill.style.width = width + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(function (fill) {
    observer.observe(fill);
  });
})();


/* =============================================
   7. PORTFOLIO FILTER
   ============================================= */
(function initPortfolioFilter() {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var portfolioItems = document.querySelectorAll('.portfolio-item');
  if (!filterBtns.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Show/hide items
      portfolioItems.forEach(function (item) {
        var category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
          // Re-trigger reveal if needed
          setTimeout(function () {
            item.classList.add('revealed');
          }, 50);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();


/* =============================================
   8. TESTIMONIALS CAROUSEL
   ============================================= */
(function initTestimonials() {
  var track    = document.getElementById('testimonialsTrack');
  var prevBtn  = document.getElementById('tPrev');
  var nextBtn  = document.getElementById('tNext');
  var dotsWrap = document.getElementById('tDots');
  if (!track || !prevBtn || !nextBtn) return;

  var cards     = track.querySelectorAll('.testimonial-card');
  var totalCards = cards.length;
  var current    = 0;
  var autoPlay   = null;

  // Determine cards visible per view based on screen width
  function getVisible() {
    if (window.innerWidth >= 900) return 3;
    if (window.innerWidth >= 600) return 2;
    return 1;
  }

  // Build dots
  function buildDots() {
    dotsWrap.innerHTML = '';
    var visible = getVisible();
    var numDots  = Math.max(1, totalCards - visible + 1);
    for (var i = 0; i < numDots; i++) {
      (function (i) {
        var dot = document.createElement('button');
        dot.className = 't-dot' + (i === current ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
        dot.addEventListener('click', function () {
          goTo(i);
        });
        dotsWrap.appendChild(dot);
      })(i);
    }
  }

  function updateDots() {
    var dots = dotsWrap.querySelectorAll('.t-dot');
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    var visible  = getVisible();
    var maxIndex = Math.max(0, totalCards - visible);
    current = Math.min(Math.max(index, 0), maxIndex);

    // Calculate card width + gap
    var cardWidth = cards[0].offsetWidth + 24; // 24px gap
    track.style.transform = 'translateX(-' + (current * cardWidth) + 'px)';
    updateDots();
  }

  prevBtn.addEventListener('click', function () {
    goTo(current - 1);
    resetAutoPlay();
  });

  nextBtn.addEventListener('click', function () {
    var visible  = getVisible();
    var maxIndex = Math.max(0, totalCards - visible);
    goTo(current >= maxIndex ? 0 : current + 1);
    resetAutoPlay();
  });

  function startAutoPlay() {
    autoPlay = setInterval(function () {
      var visible  = getVisible();
      var maxIndex = Math.max(0, totalCards - visible);
      goTo(current >= maxIndex ? 0 : current + 1);
    }, 4500);
  }

  function resetAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
  }

  // Pause on hover
  track.addEventListener('mouseenter', function () { clearInterval(autoPlay); });
  track.addEventListener('mouseleave', function () { startAutoPlay(); });

  // Rebuild on resize
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      current = 0;
      buildDots();
      goTo(0);
    }, 200);
  });

  // Init
  buildDots();
  goTo(0);
  startAutoPlay();

  // Touch/swipe support
  var touchStart = 0;
  track.addEventListener('touchstart', function (e) {
    touchStart = e.changedTouches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    var diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextBtn.click();
      } else {
        prevBtn.click();
      }
    }
  }, { passive: true });
})();


/* =============================================
   9. GALLERY LIGHTBOX
   ============================================= */
(function initGallery() {
  var items       = document.querySelectorAll('.gallery-item');
  var lightbox    = document.getElementById('lightbox');
  var closeBtn    = document.getElementById('lightboxClose');
  var lbContent   = document.getElementById('lightboxContent');
  if (!items.length || !lightbox) return;

  function openLightbox(item) {
    var placeholder = item.querySelector('.gal-placeholder');
    var icon  = placeholder ? placeholder.querySelector('i') : null;
    var label = placeholder ? placeholder.querySelector('span') : null;

    var iconClass = icon ? icon.className : 'fa-solid fa-image';
    var title     = label ? label.textContent : 'Gallery Image';
    var bgStyle   = placeholder ? placeholder.style.cssText : '';

    // Clone the placeholder style for the lightbox
    var classList = placeholder ? placeholder.className.replace('gal-placeholder', '') : '';

    lbContent.innerHTML =
      '<div class="lightbox-inner gal-placeholder ' + classList + '" style="width:600px;height:400px;">' +
        '<i class="' + iconClass + '" style="font-size:5rem;" aria-hidden="true"></i>' +
        '<p>' + title + '</p>' +
      '</div>';

    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      openLightbox(item);
    });

    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) {
      closeLightbox();
    }
  });
})();


/* =============================================
   10. CONTACT FORM — simple client-side demo
   ============================================= */
(function initContactForm() {
  var submitBtn   = document.getElementById('formSubmit');
  var successMsg  = document.getElementById('formSuccess');
  var nameField   = document.getElementById('fname');
  var emailField  = document.getElementById('femail');
  var messageField = document.getElementById('fmessage');
  if (!submitBtn) return;

  submitBtn.addEventListener('click', function () {
    // Basic validation
    var name    = nameField ? nameField.value.trim() : '';
    var email   = emailField ? emailField.value.trim() : '';
    var message = messageField ? messageField.value.trim() : '';
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name) { nameField.focus(); shakeField(nameField); return; }
    if (!email || !emailOk) { emailField.focus(); shakeField(emailField); return; }
    if (!message) { messageField.focus(); shakeField(messageField); return; }

    // Simulate sending
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(function () {
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      submitBtn.disabled = false;
      if (successMsg) {
        successMsg.removeAttribute('hidden');
        setTimeout(function () {
          successMsg.setAttribute('hidden', '');
        }, 5000);
      }
      // Reset form fields
      if (nameField)    nameField.value    = '';
      if (emailField)   emailField.value   = '';
      if (messageField) messageField.value = '';
      var subjectField = document.getElementById('fsubject');
      if (subjectField) subjectField.value = '';
    }, 1500);
  });

  function shakeField(field) {
    field.style.animation = 'none';
    field.style.borderColor = '#ef4444';
    field.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
    setTimeout(function () {
      field.style.borderColor = '';
      field.style.boxShadow = '';
    }, 2000);
  }
})();


/* =============================================
   11. BACK TO TOP BUTTON
   ============================================= */
(function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      btn.removeAttribute('hidden');
    } else {
      btn.setAttribute('hidden', '');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* =============================================
   12. SMOOTH SCROLL for anchor links
   ============================================= */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var offset = 70; // navbar height
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
