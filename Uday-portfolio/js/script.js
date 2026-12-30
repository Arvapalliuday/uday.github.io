/* ==========================================================================
   ARVAPALLI UDAY PORTFOLIO — VANILLA JAVASCRIPT
   Lightweight interactions using CSS transitions + Intersection Observer:
     1. Sequential hero reveal on page load
     2. Top scroll-progress bar
     3. Smooth anchor scrolling with header offset
     4. Mobile navigation menu toggle
     5. Header border transition on scroll
     6. Active navigation link tracking
     7. Progressive scroll-reveal animations (respecting reduced motion)
     8. Contact form validation & feedback
     9. Automatic footer year
   ========================================================================== */

// Always start at the top (Home) on page load or refresh
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

if (window.location.hash) {
  history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search
  );
}

window.scrollTo(0, 0);

window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

window.addEventListener('pageshow', () => {
  window.scrollTo(0, 0);
});

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // ------------------------------------------------------------------------
  // 1. SEQUENTIAL HERO ENTRANCE (double rAF ensures initial frame paints first)
  // ------------------------------------------------------------------------
  if (prefersReducedMotion) {
    document.body.classList.add('is-loaded');
  } else {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.add('is-loaded');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. TOP SCROLL-PROGRESS INDICATOR
  // ------------------------------------------------------------------------
  if (!prefersReducedMotion) {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.prepend(progressBar);

    let isTicking = false;

    function updateScrollProgress() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
      isTicking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!isTicking) {
          requestAnimationFrame(updateScrollProgress);
          isTicking = true;
        }
      },
      { passive: true }
    );

    updateScrollProgress();
  }

  // ------------------------------------------------------------------------
  // 2B. DARK / LIGHT THEME TOGGLE (persisted in localStorage)
  // ------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const rootEl = document.documentElement;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    if (theme === 'light') {
      rootEl.setAttribute('data-theme', 'light');
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#F6F4EF');
      if (themeToggle) themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      rootEl.removeAttribute('data-theme');
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#0C0E12');
      if (themeToggle) themeToggle.setAttribute('aria-pressed', 'false');
    }
  }

  try {
    applyTheme(localStorage.getItem('uday-portfolio-theme') || 'dark');
  } catch (e) {
    applyTheme('dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme =
        rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('uday-portfolio-theme', nextTheme);
      } catch (e) {}
    });
  }

  // ------------------------------------------------------------------------
  // 2C. PROJECT CATEGORY FILTERING
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const featuredProject = document.querySelector('.project-featured');
  const trioGrid = document.getElementById('projects-trio');
  const trioItems = document.querySelectorAll('.projects-trio .project-item');

  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';

        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

        if (featuredProject) {
          const cat = featuredProject.getAttribute('data-category');
          const showFeatured = filter === 'all' || cat === filter;
          featuredProject.classList.toggle('is-filtered-out', !showFeatured);
          if (showFeatured) featuredProject.classList.add('visible');
        }

        let visibleTrioCount = 0;
        trioItems.forEach((item) => {
          const cat = item.getAttribute('data-category');
          const showItem = filter === 'all' || cat === filter;
          item.classList.toggle('is-filtered-out', !showItem);
          if (showItem) {
            visibleTrioCount += 1;
            item.classList.add('visible');
          }
        });

        if (trioGrid) {
          trioGrid.classList.toggle('is-empty', visibleTrioCount === 0);
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. MOBILE NAVIGATION MENU TOGGLE & SMOOTH ANCHOR SCROLLING
  // ------------------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.getElementById('header');

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  // Smooth scrolling for all internal section links (including buttons & Top ↑)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      closeMenu();

      const headerOffset = header ? header.offsetHeight + 20 : 0;
      const targetY =
        targetId === '#home'
          ? 0
          : targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  // ------------------------------------------------------------------------
  // 4. HEADER SCROLL STATE
  // ------------------------------------------------------------------------
  function updateHeaderOnScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 16);
  }

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  // ------------------------------------------------------------------------
  // 5. ACTIVE NAVIGATION LINK HIGHLIGHTING
  // ------------------------------------------------------------------------
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('active', isMatch);
    });
  }

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 150;
    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 40;

    if (nearBottom && sections.length > 0) {
      setActiveLink(sections[sections.length - 1].id);
      return;
    }

    for (const section of sections) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        setActiveLink(section.id);
        break;
      }
    }
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  // ------------------------------------------------------------------------
  // 6. PROGRESSIVE SCROLL-REVEAL ANIMATIONS (IntersectionObserver)
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -75px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // ------------------------------------------------------------------------
  // 7. CONTACT FORM VALIDATION & WEB3FORMS SUBMISSION (with mailto fallback)
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const accessKeyInput = contactForm.querySelector('input[name="access_key"]');
      const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '';

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !subject || !message) {
        formStatus.textContent = 'Please fill in all fields before sending.';
        formStatus.className = 'form-status error';
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.className = 'form-status error';
        return;
      }

      // If Web3Forms key is not configured yet, open mail client cleanly
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`
        );
        window.location.href = `mailto:arvapalliuday09@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        formStatus.textContent =
          'Opening your email app to send to arvapalliuday09@gmail.com (add your Web3Forms key in index.html for instant direct delivery).';
        formStatus.className = 'form-status success';
        return;
      }

      try {
        if (submitBtn) submitBtn.disabled = true;
        formStatus.textContent = 'Sending message...';
        formStatus.className = 'form-status';

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            from_name: 'Arvapalli Uday Portfolio',
            name,
            email,
            subject,
            message,
          }),
        });

        const data = await response.json();
        if (response.ok && data.success) {
          formStatus.textContent = `Thank you, ${name}. Your message has been sent!`;
          formStatus.className = 'form-status success';
          contactForm.reset();
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } catch (err) {
        formStatus.textContent =
          'Could not send automatically. Please email arvapalliuday09@gmail.com directly.';
        formStatus.className = 'form-status error';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 8. LIQUID GLASS RESUME POPUP (Quick Look + Download)
  // ------------------------------------------------------------------------
  const resumeTriggers = document.querySelectorAll('.resume-trigger');
  const resumeBackdrop = document.getElementById('resume-modal-backdrop');
  const resumeModal = document.getElementById('resume-modal');
  const resumeCloseBtn = document.getElementById('resume-modal-close');
  const resumeQuickLookBtn = document.getElementById('resume-quicklook-btn');
  const resumeQuickLookLabel = document.getElementById('resume-quicklook-label');
  const resumeDownloadBtn = document.getElementById('resume-download-btn');
  const resumePreviewPane = document.getElementById('resume-preview-pane');
  const resumePreviewFrame = document.getElementById('resume-preview-frame');

  let lastTriggerEl = null;

  function closeResumeModal() {
    if (!resumeBackdrop || !resumeModal) return;
    resumeBackdrop.classList.remove('is-open');
    resumeBackdrop.setAttribute('aria-hidden', 'true');
    resumeModal.classList.remove('is-preview-open');
    if (resumePreviewPane) resumePreviewPane.hidden = true;
    if (resumeQuickLookLabel) resumeQuickLookLabel.textContent = 'Quick Look';
    document.body.style.overflow = '';
    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openResumeModal(triggerEl, resumeUrl) {
    if (!resumeBackdrop || !resumeModal) return;
    lastTriggerEl = triggerEl;
    closeMenu();

    if (resumeDownloadBtn && resumeUrl) {
      resumeDownloadBtn.setAttribute('href', resumeUrl);
    }

    resumeModal.classList.remove('is-preview-open');
    if (resumePreviewPane) resumePreviewPane.hidden = true;
    if (resumeQuickLookLabel) resumeQuickLookLabel.textContent = 'Quick Look';

    resumeBackdrop.classList.add('is-open');
    resumeBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (resumeQuickLookBtn) {
      resumeQuickLookBtn.focus();
    }
  }

  if (resumeTriggers.length && resumeBackdrop && resumeModal) {
    resumeTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        const url =
          trigger.getAttribute('data-resume-url') ||
          trigger.getAttribute('href') ||
          'assets/resume/Arvapalli_Uday_Resume.pdf';
        openResumeModal(trigger, url);
      });
    });

    if (resumeQuickLookBtn && resumePreviewPane && resumePreviewFrame) {
      resumeQuickLookBtn.addEventListener('click', () => {
        const isShowing = !resumePreviewPane.hidden;
        if (isShowing) {
          resumePreviewPane.hidden = true;
          resumeModal.classList.remove('is-preview-open');
          if (resumeQuickLookLabel) resumeQuickLookLabel.textContent = 'Quick Look';
        } else {
          const pdfUrl =
            (resumeDownloadBtn && resumeDownloadBtn.getAttribute('href')) ||
            'assets/resume/Arvapalli_Uday_Resume.pdf';
          if (!resumePreviewFrame.getAttribute('src')) {
            resumePreviewFrame.setAttribute(
              'src',
              `${pdfUrl}#toolbar=0&navpanes=0`
            );
          }
          resumePreviewPane.hidden = false;
          resumeModal.classList.add('is-preview-open');
          if (resumeQuickLookLabel) resumeQuickLookLabel.textContent = 'Hide Preview';
        }
      });
    }

    if (resumeCloseBtn) {
      resumeCloseBtn.addEventListener('click', closeResumeModal);
    }

    resumeBackdrop.addEventListener('click', (event) => {
      if (event.target === resumeBackdrop) {
        closeResumeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        resumeBackdrop.classList.contains('is-open')
      ) {
        closeResumeModal();
      }
    });
  }

  // ------------------------------------------------------------------------
  // 9. AUTOMATIC FOOTER COPYRIGHT YEAR
  // ------------------------------------------------------------------------
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
});
