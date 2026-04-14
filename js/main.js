// ============================================
// SERENITY SPA & WELLNESS - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initNavbar();
  initMobileMenu();
  initGallery();
  initBookingForm();
  initScrollAnimations();
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const menuClose = document.querySelector('.mobile-menu-close');
  const mobileMenu = document.querySelector('.mobile-menu');
  const menuOverlay = document.querySelector('.mobile-menu-overlay');

  if (!menuBtn || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('open');
    if (menuOverlay) menuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    if (menuOverlay) menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);

  // Close menu when clicking on links
  const menuLinks = mobileMenu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ============================================
// GALLERY & LIGHTBOX
// ============================================
function initGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  
  if (!galleryItems.length || !lightbox) return;

  const lightboxImg = lightbox.querySelector('img');
  const lightboxCategory = lightbox.querySelector('.lightbox-category');
  const lightboxTitle = lightbox.querySelector('.lightbox-title');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let currentIndex = 0;
  let visibleItems = [];

  // Filter functionality
  const filters = document.querySelectorAll('.gallery-filter');
  filters.forEach(filter => {
    filter.addEventListener('click', function() {
      const category = this.dataset.category;
      
      // Update active filter
      filters.forEach(f => f.classList.remove('active'));
      this.classList.add('active');

      // Filter items
      galleryItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });

      // Update visible items
      updateVisibleItems();
    });
  });

  function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => 
      item.style.display !== 'none'
    );
  }

  updateVisibleItems();

  // Open lightbox
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', function() {
      const img = this.querySelector('img');
      const category = this.dataset.category;
      const title = this.querySelector('.gallery-item-title')?.textContent || '';

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCategory) lightboxCategory.textContent = category;
      if (lightboxTitle) lightboxTitle.textContent = title;

      currentIndex = visibleItems.indexOf(this);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  // Navigate
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      currentIndex = currentIndex > 0 ? currentIndex - 1 : visibleItems.length - 1;
      updateLightbox();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      currentIndex = currentIndex < visibleItems.length - 1 ? currentIndex + 1 : 0;
      updateLightbox();
    });
  }

  function updateLightbox() {
    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    const category = item.dataset.category;
    const title = item.querySelector('.gallery-item-title')?.textContent || '';

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCategory) lightboxCategory.textContent = category;
    if (lightboxTitle) lightboxTitle.textContent = title;
  }

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('open')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
  });

  // Close on background click
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLightbox();
  });
}

// ============================================
// BOOKING FORM
// ============================================
function initBookingForm() {
  const form = document.querySelector('.booking-form');
  const modal = document.querySelector('.modal');
  const modalClose = document.querySelector('.modal-close');

  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Here you would normally send data to server
    // For now, just show success modal
    if (modal) {
      modal.classList.add('open');
    }
    
    // Reset form
    form.reset();
  });

  if (modalClose) {
    modalClose.addEventListener('click', function() {
      modal.classList.remove('open');
    });
  }

  // Close modal on background click
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-animate]');
  
  if (!animatedElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
