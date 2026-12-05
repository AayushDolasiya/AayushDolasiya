// 1. Concept 1 Ink Signature Intro Preloader (shows once per visit/tab, skipped on reload)
const sketchbookIntro = document.getElementById('sketchbook-intro');
if (sketchbookIntro) {
  if (document.documentElement.classList.contains('intro-seen')) {
    sketchbookIntro.remove();
  } else {
    try {
      sessionStorage.setItem('sketchbook_intro_seen', '1');
    } catch (e) {}

    let introRemoved = false;
    const cleanupIntro = () => {
      if (introRemoved) return;
      introRemoved = true;
      sketchbookIntro.remove();
    };

    const dismissIntro = () => {
      if (introRemoved || sketchbookIntro.classList.contains('is-leaving')) return;
      sketchbookIntro.classList.add('is-leaving');
      setTimeout(cleanupIntro, 450);
    };

    sketchbookIntro.addEventListener('animationend', (e) => {
      if (e.target === sketchbookIntro && (e.animationName === 'introSheetExit' || e.animationName === 'introSheetDismiss')) {
        cleanupIntro();
      }
    });

    sketchbookIntro.addEventListener('click', dismissIntro, { once: true });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') dismissIntro();
    }, { once: true });

    // Safety cleanup fallback
    setTimeout(cleanupIntro, 1950);
  }
}

// 2. Custom Hand-Drawn Cursor Logic (Desktop fine-pointer only, GPU-composited + rAF)
const cursor = document.getElementById('custom-cursor');
const cursorDot = document.getElementById('custom-cursor-dot');
const cursorLabel = document.getElementById('cursor-label');
const desktopPointerQuery = window.matchMedia('(pointer: fine) and (min-width: 769px)');

if (cursor && cursorLabel) {
  const isDesktopPointer = () => desktopPointerQuery.matches;
  let mouseX = -100;
  let mouseY = -100;
  let cursorRafPending = false;

  const renderCursor = () => {
    cursorRafPending = false;
    const pos = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    cursor.style.transform = pos;
    cursorLabel.style.transform = pos;
  };

  window.addEventListener('mousemove', (e) => {
    if (!isDesktopPointer()) return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!cursorRafPending) {
      cursorRafPending = true;
      requestAnimationFrame(renderCursor);
    }
  }, { passive: true });

  // Expand on links & buttons
  const dotTarget = cursorDot || cursor;
  document.querySelectorAll('a, button, input, textarea, .tool-sticker').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (!isDesktopPointer()) return;
      dotTarget.style.transform = 'translate(-50%, -50%) scale(2.2)';
      dotTarget.style.backgroundColor = '#E94B3C'; // Red ink accent
    });
    el.addEventListener('mouseleave', () => {
      dotTarget.style.transform = 'translate(-50%, -50%) scale(1)';
      dotTarget.style.backgroundColor = '#171717';
    });
  });

  // Show VIEW ↗ label on project cards
  const labelInner = cursorLabel.firstElementChild || cursorLabel;
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      if (!isDesktopPointer()) return;
      labelInner.style.opacity = '1';
      labelInner.style.transform = 'translate(-50%, -36px) scale(1)';
    });
    card.addEventListener('mouseleave', () => {
      labelInner.style.opacity = '0';
      labelInner.style.transform = 'translate(-50%, -30px) scale(0.75)';
    });
  });
}

// 3. Signature Continuous Ink Scroll Line Animation (rAF-throttled)
const signaturePath = document.getElementById('signature-ink-path');
if (signaturePath) {
  const pathLength = signaturePath.getTotalLength();
  signaturePath.style.strokeDasharray = pathLength;
  signaturePath.style.strokeDashoffset = pathLength;

  let maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  let scrollRafPending = false;
  let lastOffset = -1;

  const updateScrollLine = () => {
    scrollRafPending = false;
    const scrollPercentage = window.scrollY / maxScroll;
    const drawLength = pathLength * Math.min(Math.max(scrollPercentage * 1.1, 0.05), 1);
    const nextOffset = pathLength - drawLength;
    if (Math.abs(nextOffset - lastOffset) > 0.5) {
      lastOffset = nextOffset;
      signaturePath.style.strokeDashoffset = nextOffset;
    }
  };

  const scheduleScrollLine = () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScrollLine);
    }
  };

  window.addEventListener('scroll', scheduleScrollLine, { passive: true });
  window.addEventListener('resize', () => {
    maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    scheduleScrollLine();
  }, { passive: true });
  updateScrollLine();
}

// 4. Active Navigation Observer with Imperfect Oval
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        const oval = link.querySelector('.nav-oval');
        if (link.getAttribute('data-section') === id) {
          link.classList.remove('text-ink-secondary');
          link.classList.add('text-ink-primary', 'font-bold');
          if (oval) oval.style.opacity = '1';
        } else {
          link.classList.remove('text-ink-primary', 'font-bold');
          link.classList.add('text-ink-secondary');
          if (oval) oval.style.opacity = '0';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -45% 0px', threshold: 0 });

sections.forEach(sec => observer.observe(sec));

// 5. Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
let isMenuOpen = false;

if (mobileBtn && mobileMenu) {
  const setMenuOpen = (open) => {
    isMenuOpen = open;
    mobileBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      mobileMenu.classList.remove('-translate-y-full');
    } else {
      mobileMenu.classList.add('-translate-y-full');
    }
  };

  mobileBtn.addEventListener('click', () => {
    setMenuOpen(!isMenuOpen);
  });

  document.querySelectorAll('.mobile-nav-item').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) setMenuOpen(false);
  });
}

// 6. Interactive Contact Form Submission via Web3Forms
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
const sendBtn = document.getElementById('send-btn');

if (contactForm && formFeedback && sendBtn) {
  const originalBtnHTML = sendBtn.innerHTML;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const accessKey = formData.get('access_key');

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      formFeedback.textContent = 'Form key not configured yet — please email aayushdolasiya226@gmail.com directly.';
      formFeedback.style.opacity = '1';
      return;
    }

    sendBtn.disabled = true;
    sendBtn.classList.add('pointer-events-none', 'opacity-75');
    sendBtn.innerHTML = `<span class="relative z-10 flex items-center gap-2 text-ink-primary font-bold">SENDING...</span>`;
    formFeedback.style.opacity = '0';

    try {
      const payload = Object.fromEntries(formData.entries());
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        formFeedback.textContent = "✓ Note delivered! I'll reply within 24h.";
        formFeedback.style.opacity = '1';
        sendBtn.innerHTML = `<span class="relative z-10 flex items-center gap-2 text-accent-red font-bold">✓ NOTE DELIVERED</span>`;
        contactForm.reset();

        setTimeout(() => {
          sendBtn.disabled = false;
          sendBtn.classList.remove('pointer-events-none', 'opacity-75');
          sendBtn.innerHTML = originalBtnHTML;
        }, 4000);
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (error) {
      formFeedback.textContent = 'Could not send note. Please email aayushdolasiya226@gmail.com directly.';
      formFeedback.style.opacity = '1';
      sendBtn.disabled = false;
      sendBtn.classList.remove('pointer-events-none', 'opacity-75');
      sendBtn.innerHTML = originalBtnHTML;
    }
  });
}
