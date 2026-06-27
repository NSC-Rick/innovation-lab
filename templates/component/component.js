/**
 * North Star Design System - [Component Name]
 * 
 * TEMPLATE INSTRUCTIONS:
 * 1. Replace [ComponentName] with actual component name (PascalCase)
 * 2. Use vanilla JavaScript - avoid external dependencies when possible
 * 3. Follow ES6+ standards
 * 4. Include error handling
 * 5. Support accessibility (keyboard, screen readers)
 * 6. Delete this comment block when creating real component
 * 
 * JAVASCRIPT GUIDELINES:
 * ☐ Use vanilla JS (no jQuery)
 * ☐ ES6+ syntax (const, let, arrow functions, classes)
 * ☐ Proper error handling (try/catch)
 * ☐ Event delegation where appropriate
 * ☐ Memory leak prevention (remove event listeners)
 * ☐ Keyboard accessibility
 * ☐ Screen reader announcements (ARIA live regions)
 * ☐ Respect prefers-reduced-motion
 */

(function(window, document) {
  'use strict';

  /**
   * [ComponentName] Class
   * 
   * @class
   * @param {HTMLElement} element - The component root element
   * @param {Object} options - Configuration options
   */
  class ComponentName {
    
    /**
     * Default configuration
     * @static
     */
    static defaults = {
      // Animation settings
      animationDuration: 300,
      animationEasing: 'ease-out',
      
      // Behavior settings
      autoInit: true,
      closeOnEscape: true,
      closeOnOutsideClick: false,
      
      // Accessibility settings
      announceChanges: true,
      respectReducedMotion: true,
      
      // Callbacks
      onInit: null,
      onChange: null,
      onDestroy: null
    };

    /**
     * Constructor
     * @param {HTMLElement} element - Component root element
     * @param {Object} options - User configuration
     */
    constructor(element, options = {}) {
      // Validate element
      if (!element || !(element instanceof HTMLElement)) {
        throw new Error('[ComponentName]: Invalid element provided');
      }

      // Store references
      this.element = element;
      this.options = { ...ComponentName.defaults, ...options };
      
      // Component state
      this.state = {
        initialized: false,
        active: false,
        disabled: false
      };

      // Bind methods to maintain context
      this.handleClick = this.handleClick.bind(this);
      this.handleKeydown = this.handleKeydown.bind(this);
      this.handleFocus = this.handleFocus.bind(this);
      this.handleBlur = this.handleBlur.bind(this);

      // Initialize if autoInit is true
      if (this.options.autoInit) {
        this.init();
      }
    }

    /**
     * Initialize component
     * @public
     */
    init() {
      if (this.state.initialized) {
        console.warn('[ComponentName]: Already initialized');
        return;
      }

      try {
        // Cache DOM elements
        this.cacheElements();
        
        // Set up event listeners
        this.bindEvents();
        
        // Set initial ARIA attributes
        this.setAriaAttributes();
        
        // Check for reduced motion preference
        this.checkReducedMotion();
        
        // Mark as initialized
        this.state.initialized = true;
        this.element.classList.add('ns-[component-name]--initialized');
        
        // Trigger callback
        if (typeof this.options.onInit === 'function') {
          this.options.onInit(this);
        }
        
        console.log('[ComponentName]: Initialized successfully');
      } catch (error) {
        console.error('[ComponentName]: Initialization failed', error);
        throw error;
      }
    }

    /**
     * Cache DOM elements for performance
     * @private
     */
    cacheElements() {
      // Cache frequently accessed elements
      this.elements = {
        trigger: this.element.querySelector('.ns-[component-name]__action'),
        content: this.element.querySelector('.ns-[component-name]__content'),
        // Add more cached elements as needed
      };

      // Validate required elements
      if (!this.elements.trigger) {
        throw new Error('[ComponentName]: Required trigger element not found');
      }
    }

    /**
     * Bind event listeners
     * @private
     */
    bindEvents() {
      // Click events
      this.elements.trigger.addEventListener('click', this.handleClick);
      
      // Keyboard events
      this.element.addEventListener('keydown', this.handleKeydown);
      
      // Focus events
      this.element.addEventListener('focus', this.handleFocus, true);
      this.element.addEventListener('blur', this.handleBlur, true);
      
      // Escape key to close (if applicable)
      if (this.options.closeOnEscape) {
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && this.state.active) {
            this.close();
          }
        });
      }
    }

    /**
     * Set ARIA attributes for accessibility
     * @private
     */
    setAriaAttributes() {
      // Set appropriate ARIA roles and attributes
      this.element.setAttribute('role', 'region');
      this.element.setAttribute('aria-label', '[Component description]');
      
      // Set initial state
      if (this.elements.trigger) {
        this.elements.trigger.setAttribute('aria-expanded', 'false');
        this.elements.trigger.setAttribute('aria-controls', this.elements.content?.id || '');
      }
    }

    /**
     * Check for reduced motion preference
     * @private
     */
    checkReducedMotion() {
      if (!this.options.respectReducedMotion) return;
      
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      if (prefersReducedMotion) {
        this.element.classList.add('ns-[component-name]--reduced-motion');
        this.options.animationDuration = 0;
      }
    }

    /**
     * Handle click events
     * @private
     * @param {Event} event - Click event
     */
    handleClick(event) {
      event.preventDefault();
      
      if (this.state.disabled) return;
      
      // Toggle active state
      this.toggle();
    }

    /**
     * Handle keyboard events
     * @private
     * @param {KeyboardEvent} event - Keyboard event
     */
    handleKeydown(event) {
      if (this.state.disabled) return;
      
      // Handle specific keys
      switch (event.key) {
        case 'Enter':
        case ' ': // Space
          event.preventDefault();
          this.toggle();
          break;
        case 'Escape':
          if (this.state.active) {
            event.preventDefault();
            this.close();
          }
          break;
        // Add arrow key navigation if needed
        case 'ArrowDown':
        case 'ArrowUp':
          // Handle navigation
          break;
      }
    }

    /**
     * Handle focus events
     * @private
     */
    handleFocus() {
      this.element.classList.add('is-focused');
    }

    /**
     * Handle blur events
     * @private
     */
    handleBlur() {
      this.element.classList.remove('is-focused');
    }

    /**
     * Toggle component state
     * @public
     */
    toggle() {
      if (this.state.active) {
        this.close();
      } else {
        this.open();
      }
    }

    /**
     * Open/activate component
     * @public
     */
    open() {
      if (this.state.active || this.state.disabled) return;
      
      this.state.active = true;
      this.element.classList.add('is-active');
      
      // Update ARIA
      if (this.elements.trigger) {
        this.elements.trigger.setAttribute('aria-expanded', 'true');
      }
      
      // Announce to screen readers
      this.announce('Component opened');
      
      // Trigger callback
      if (typeof this.options.onChange === 'function') {
        this.options.onChange(this, 'open');
      }
    }

    /**
     * Close/deactivate component
     * @public
     */
    close() {
      if (!this.state.active) return;
      
      this.state.active = false;
      this.element.classList.remove('is-active');
      
      // Update ARIA
      if (this.elements.trigger) {
        this.elements.trigger.setAttribute('aria-expanded', 'false');
      }
      
      // Announce to screen readers
      this.announce('Component closed');
      
      // Trigger callback
      if (typeof this.options.onChange === 'function') {
        this.options.onChange(this, 'close');
      }
    }

    /**
     * Enable component
     * @public
     */
    enable() {
      this.state.disabled = false;
      this.element.classList.remove('is-disabled');
      this.element.removeAttribute('aria-disabled');
    }

    /**
     * Disable component
     * @public
     */
    disable() {
      this.state.disabled = true;
      this.element.classList.add('is-disabled');
      this.element.setAttribute('aria-disabled', 'true');
      
      // Close if active
      if (this.state.active) {
        this.close();
      }
    }

    /**
     * Announce message to screen readers
     * @private
     * @param {string} message - Message to announce
     */
    announce(message) {
      if (!this.options.announceChanges) return;
      
      // Create or get live region
      let liveRegion = document.getElementById('ns-live-region');
      
      if (!liveRegion) {
        liveRegion = document.createElement('div');
        liveRegion.id = 'ns-live-region';
        liveRegion.setAttribute('role', 'status');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden;';
        document.body.appendChild(liveRegion);
      }
      
      // Announce message
      liveRegion.textContent = message;
      
      // Clear after announcement
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }

    /**
     * Update component options
     * @public
     * @param {Object} newOptions - New options to merge
     */
    updateOptions(newOptions) {
      this.options = { ...this.options, ...newOptions };
    }

    /**
     * Destroy component and clean up
     * @public
     */
    destroy() {
      if (!this.state.initialized) return;
      
      try {
        // Remove event listeners
        this.elements.trigger?.removeEventListener('click', this.handleClick);
        this.element.removeEventListener('keydown', this.handleKeydown);
        this.element.removeEventListener('focus', this.handleFocus, true);
        this.element.removeEventListener('blur', this.handleBlur, true);
        
        // Remove classes
        this.element.classList.remove('ns-[component-name]--initialized', 'is-active', 'is-disabled');
        
        // Clear state
        this.state.initialized = false;
        this.state.active = false;
        
        // Trigger callback
        if (typeof this.options.onDestroy === 'function') {
          this.options.onDestroy(this);
        }
        
        console.log('[ComponentName]: Destroyed successfully');
      } catch (error) {
        console.error('[ComponentName]: Destruction failed', error);
      }
    }

    /**
     * Get current state
     * @public
     * @returns {Object} Current component state
     */
    getState() {
      return { ...this.state };
    }
  }

  // ============================================
  // AUTO-INITIALIZATION
  // ============================================

  /**
   * Auto-initialize all components on page load
   */
  function autoInit() {
    const elements = document.querySelectorAll('[data-ns-component="[component-name]"]');
    
    elements.forEach(element => {
      // Skip if already initialized
      if (element.classList.contains('ns-[component-name]--initialized')) {
        return;
      }
      
      // Get options from data attributes
      const options = {
        // Parse data attributes for configuration
        // Example: data-animation-duration="500"
      };
      
      // Initialize component
      try {
        new ComponentName(element, options);
      } catch (error) {
        console.error('[ComponentName]: Auto-initialization failed', error);
      }
    });
  }

  // Run auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }

  // ============================================
  // EXPORT
  // ============================================

  // Export to global namespace
  window.NS = window.NS || {};
  window.NS.ComponentName = ComponentName;

  // Export for module systems (if needed)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ComponentName;
  }

})(window, document);

/**
 * USAGE EXAMPLES:
 * 
 * // Manual initialization
 * const element = document.querySelector('.ns-[component-name]');
 * const component = new NS.ComponentName(element, {
 *   animationDuration: 500,
 *   onInit: (instance) => console.log('Initialized!'),
 *   onChange: (instance, action) => console.log('Changed:', action)
 * });
 * 
 * // Auto-initialization via data attribute
 * <div class="ns-[component-name]" data-ns-component="[component-name]">
 *   ...
 * </div>
 * 
 * // Programmatic control
 * component.open();
 * component.close();
 * component.toggle();
 * component.disable();
 * component.enable();
 * component.destroy();
 * 
 * // Get state
 * const state = component.getState();
 * console.log(state.active); // true/false
 */
