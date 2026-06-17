document.addEventListener('DOMContentLoaded', () => {
  // Navigation elements
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section');

  // Toggle mobile drawer navigation
  function toggleDrawer(isOpen) {
    const shouldOpen = typeof isOpen === 'boolean' ? isOpen : !mobileDrawer.classList.contains('active');
    
    if (shouldOpen) {
      hamburgerBtn.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      hamburgerBtn.setAttribute('aria-label', 'Close Navigation Menu');
      
      mobileDrawer.classList.add('active');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      
      drawerOverlay.classList.add('active');
      drawerOverlay.setAttribute('aria-hidden', 'false');
      
      document.body.classList.add('drawer-open');
      
      // Accessibility: focus on close button first after drawer slides open
      setTimeout(() => {
        drawerCloseBtn.focus();
      }, 50);
    } else {
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      hamburgerBtn.setAttribute('aria-label', 'Open Navigation Menu');
      
      mobileDrawer.classList.remove('active');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      
      drawerOverlay.classList.remove('active');
      drawerOverlay.setAttribute('aria-hidden', 'true');
      
      document.body.classList.remove('drawer-open');
      
      // Accessibility: return focus to trigger button
      hamburgerBtn.focus();
    }
  }

  // Hamburger trigger click
  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDrawer();
  });

  // Drawer Close Button click
  drawerCloseBtn.addEventListener('click', () => {
    toggleDrawer(false);
  });

  // Drawer Overlay backdrop click
  drawerOverlay.addEventListener('click', () => {
    toggleDrawer(false);
  });

  // Close drawer when clicking mobile links
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleDrawer(false);
    });
  });

  // Escape key closes mobile drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
      toggleDrawer(false);
    }
  });

  // Focus Trapping within Drawer
  mobileDrawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    const focusableEls = mobileDrawer.querySelectorAll('a[href], button');
    const firstEl = focusableEls[0];
    const lastEl = focusableEls[focusableEls.length - 1];

    if (e.shiftKey) {
      // Shift + Tab: Wrap from first to last
      if (document.activeElement === firstEl) {
        lastEl.focus();
        e.preventDefault();
      }
    } else {
      // Tab: Wrap from last to first
      if (document.activeElement === lastEl) {
        firstEl.focus();
        e.preventDefault();
      }
    }
  });

  // Active navigation styling based on scroll position
  function highlightNavigation() {
    let activeSectionId = '';
    const scrollPos = window.scrollY + 120; // offset header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        activeSectionId = section.getAttribute('id');
      }
    });

    // Default to 'home' at the top of the page
    if (!activeSectionId && window.scrollY < 150) {
      activeSectionId = 'home';
    }

    // Toggle active classes on desktop links
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSectionId}`) {
        link.classList.add('active');
      }
    });

    // Toggle active classes on mobile links
    mobileNavLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // Smooth scrolling adjustment for anchor link clicks
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const headerOffset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const sectionRect = targetSection.getBoundingClientRect().top;
        const offsetPosition = sectionRect - bodyRect - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Scroll event listeners
  window.addEventListener('scroll', () => {
    highlightNavigation();
  });

  // Set initial state
  highlightNavigation();
});
