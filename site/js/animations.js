/**
 * North Star Design System - Animations JavaScript
 * Scroll animations, intersection observers, and motion effects
 */

(function() {
  'use strict';
  
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // Skip animations if user prefers reduced motion
    return;
  }
  
  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        
        // Optionally unobserve after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements that should animate on scroll
  const animatedElements = document.querySelectorAll('.ns-polaris-card, .principle-card, .stat-card');
  
  animatedElements.forEach((el, index) => {
    // Add slight delay for staggered effect
    el.style.transitionDelay = `${index * 0.05}s`;
    observer.observe(el);
  });
  
  // ============================================
  // PARALLAX SCROLL EFFECT (SUBTLE)
  // ============================================
  
  const heroBackground = document.querySelector('.hero__background');
  
  if (heroBackground) {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.pageYOffset;
          const parallaxSpeed = 0.5;
          
          heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
          
          ticking = false;
        });
        
        ticking = true;
      }
    });
  }
  
  // ============================================
  // SMOOTH SCROLL TO TOP
  // ============================================
  
  // Create scroll to top button
  const scrollTopButton = document.createElement('button');
  scrollTopButton.className = 'scroll-to-top';
  scrollTopButton.setAttribute('aria-label', 'Scroll to top');
  scrollTopButton.innerHTML = '↑';
  document.body.appendChild(scrollTopButton);
  
  // Show/hide based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      scrollTopButton.classList.add('is-visible');
    } else {
      scrollTopButton.classList.remove('is-visible');
    }
  });
  
  // Scroll to top on click
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  // ============================================
  // CARD HOVER EFFECTS
  // ============================================
  
  const cards = document.querySelectorAll('.ns-polaris-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
  
  // ============================================
  // LOADING ANIMATION
  // ============================================
  
  // Add page load animation
  window.addEventListener('load', () => {
    document.body.classList.add('page-loaded');
  });
  
})();
