/* ==========================================================================
   Contract Arbitrage — Property Services Leads | Houston, TX
   Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile Nav Toggle ---- */
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close nav on link click (mobile)
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Sticky Header on Scroll ---- */
  const siteHeader = document.getElementById('siteHeader');

  function handleHeaderScroll() {
    if (window.scrollY > 60) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  // Throttled scroll listener
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleHeaderScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Check initial scroll position
  handleHeaderScroll();

  /* ---- Smooth Scroll for Anchor Links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerOffset = siteHeader.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---- Animated Counter ---- */
  const counters = document.querySelectorAll('.stat-number');

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight - 80 && rect.bottom > 0;
  }

  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;

    let anyVisible = false;
    counters.forEach(counter => {
      if (isInViewport(counter)) anyVisible = true;
    });

    if (!anyVisible) return;
    countersAnimated = true;

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 2000; // ms
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(easeOut * target);
        counter.textContent = currentValue;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // Check on scroll with throttling
  window.addEventListener('scroll', () => {
    if (!countersAnimated) {
      window.requestAnimationFrame(animateCounters);
    }
  });

  // Also check on load (in case already visible)
  animateCounters();

  /* ---- Contact Form ---- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validateField(input, errorEl, errorMsg, validator) {
      const value = input.value.trim();
      if (!value) {
        input.classList.add('error');
        errorEl.textContent = errorMsg || 'This field is required.';
        return false;
      }
      if (validator && !validator(value)) {
        input.classList.add('error');
        errorEl.textContent = 'Please enter a valid value.';
        return false;
      }
      input.classList.remove('error');
      errorEl.textContent = '';
      return true;
    }

    // Real-time validation on blur
    nameInput.addEventListener('blur', () => {
      validateField(nameInput, nameError, 'Please enter your name.');
    });

    emailInput.addEventListener('blur', () => {
      validateField(emailInput, emailError, 'Please enter your email.', validateEmail);
    });

    messageInput.addEventListener('blur', () => {
      validateField(messageInput, messageError, 'Please enter a message.');
    });

    // Clear errors on focus
    [nameInput, emailInput, messageInput].forEach(input => {
      input.addEventListener('focus', () => {
        input.classList.remove('error');
        const errorEl = input.closest('.form-group')?.querySelector('.form-error');
        if (errorEl) errorEl.textContent = '';
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(nameInput, nameError, 'Please enter your name.');
      const isEmailValid = validateField(emailInput, emailError, 'Please enter your email.', validateEmail);
      const isMessageValid = validateField(messageInput, messageError, 'Please enter a message.');

      if (isNameValid && isEmailValid && isMessageValid) {
        // Show success state
        const formContent = contactForm.querySelector('.form-group, .form-note, .btn, h3');
        const existingSuccess = contactForm.querySelector('.form-success');

        if (existingSuccess) {
          existingSuccess.classList.add('show');
        } else {
          // Hide all form fields
          contactForm.querySelectorAll('.form-group, .btn-full, .form-note, h3').forEach(el => {
            el.style.display = 'none';
          });

          const successDiv = document.createElement('div');
          successDiv.className = 'form-success show';
          successDiv.innerHTML = `
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
              <circle cx="28" cy="28" r="28" fill="#38A169" opacity="0.12"/>
              <path d="M18 28l6 6 14-14" stroke="#38A169" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for reaching out. We'll be in touch within 24 hours.</p>
          `;
          contactForm.appendChild(successDiv);
        }
      }
    });
  }

});
