/**
 * North Star Design System - Navigation JavaScript
 * Mobile menu, collapsible sections, keyboard navigation
 */

(function() {
  'use strict';
  
  // ============================================
  // MOBILE MENU TOGGLE
  // ============================================
  
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  const body = document.body;
  
  if (mobileMenuToggle && siteNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      
      mobileMenuToggle.setAttribute('aria-expanded', !isOpen);
      siteNav.classList.toggle('is-open');
      body.classList.toggle('nav-open');
      
      // Focus first link when opening
      if (!isOpen) {
        const firstLink = siteNav.querySelector('.site-nav__link');
        if (firstLink) {
          setTimeout(() => firstLink.focus(), 300);
        }
      }
    });
    
    // Close menu when clicking overlay
    body.addEventListener('click', (e) => {
      if (body.classList.contains('nav-open') && 
          !siteNav.contains(e.target) && 
          !mobileMenuToggle.contains(e.target)) {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
        body.classList.remove('nav-open');
      }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
        body.classList.remove('nav-open');
        mobileMenuToggle.focus();
      }
    });
  }
  
  // ============================================
  // COLLAPSIBLE NAVIGATION SECTIONS
  // ============================================
  
  const sectionToggles = document.querySelectorAll('.site-nav__section-toggle');
  
  sectionToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !isExpanded);
      
      // Update icon
      const icon = toggle.querySelector('.toggle-icon');
      if (icon) {
        icon.textContent = isExpanded ? '▶' : '▼';
      }
    });
  });
  
  // ============================================
  // ACTIVE LINK HIGHLIGHTING
  // ============================================
  
  function setActiveLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.site-nav__link');
    
    navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;
      
      if (linkPath === currentPath) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
        
        // Expand parent section if link is in submenu
        const parentSection = link.closest('.site-nav__section');
        if (parentSection) {
          const toggle = parentSection.querySelector('.site-nav__section-toggle');
          if (toggle) {
            toggle.setAttribute('aria-expanded', 'true');
            const icon = toggle.querySelector('.toggle-icon');
            if (icon) icon.textContent = '▼';
          }
        }
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  }
  
  setActiveLink();
  
  // ============================================
  // KEYBOARD NAVIGATION
  // ============================================
  
  const navMenu = document.querySelector('.site-nav__menu');
  
  if (navMenu) {
    navMenu.addEventListener('keydown', (e) => {
      const focusableElements = navMenu.querySelectorAll(
        '.site-nav__link, .site-nav__section-toggle'
      );
      const focusedIndex = Array.from(focusableElements).indexOf(document.activeElement);
      
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          if (focusedIndex < focusableElements.length - 1) {
            focusableElements[focusedIndex + 1].focus();
          }
          break;
          
        case 'ArrowUp':
          e.preventDefault();
          if (focusedIndex > 0) {
            focusableElements[focusedIndex - 1].focus();
          }
          break;
          
        case 'Home':
          e.preventDefault();
          focusableElements[0].focus();
          break;
          
        case 'End':
          e.preventDefault();
          focusableElements[focusableElements.length - 1].focus();
          break;
      }
    });
  }
  
  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#"
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (body.classList.contains('nav-open')) {
          mobileMenuToggle.setAttribute('aria-expanded', 'false');
          siteNav.classList.remove('is-open');
          body.classList.remove('nav-open');
        }
        
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Focus target for accessibility
        target.focus();
      }
    });
  });
  
})();
