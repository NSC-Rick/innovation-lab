/**
 * North Star Design System - Search JavaScript
 * Client-side search functionality
 */

(function() {
  'use strict';
  
  const searchInput = document.getElementById('site-search');
  
  if (!searchInput) return;
  
  // ============================================
  // SEARCH DATA
  // ============================================
  
  // This would be populated from a build process or API
  // For now, we'll use a simple static dataset
  const searchData = [
    // Components
    { title: 'Polaris Card', url: 'components/cards.html', category: 'Components', keywords: ['card', 'polaris', 'navigation'] },
    { title: 'Buttons', url: 'components/buttons.html', category: 'Components', keywords: ['button', 'cta', 'action'] },
    { title: 'Forms', url: 'components/forms.html', category: 'Components', keywords: ['form', 'input', 'field'] },
    { title: 'Navigation', url: 'components/navigation.html', category: 'Components', keywords: ['nav', 'menu', 'header'] },
    { title: 'Tables', url: 'components/tables.html', category: 'Components', keywords: ['table', 'data', 'grid'] },
    { title: 'Dialogs', url: 'components/dialogs.html', category: 'Components', keywords: ['dialog', 'modal', 'popup'] },
    { title: 'Alerts', url: 'components/alerts.html', category: 'Components', keywords: ['alert', 'notification', 'message'] },
    
    // Design Tokens
    { title: 'Colors', url: 'tokens/colors.html', category: 'Design Tokens', keywords: ['color', 'palette', 'dark', 'gold'] },
    { title: 'Typography', url: 'tokens/typography.html', category: 'Design Tokens', keywords: ['font', 'text', 'type'] },
    { title: 'Spacing', url: 'tokens/spacing.html', category: 'Design Tokens', keywords: ['spacing', 'margin', 'padding'] },
    { title: 'Shadows', url: 'tokens/shadows.html', category: 'Design Tokens', keywords: ['shadow', 'elevation', 'depth'] },
    { title: 'Motion', url: 'tokens/motion.html', category: 'Design Tokens', keywords: ['motion', 'animation', 'transition'] },
    
    // Documentation
    { title: 'Design Principles', url: 'principles.html', category: 'Documentation', keywords: ['principles', 'philosophy', 'premium', 'calm', 'cinematic'] },
    { title: 'Manifesto', url: 'docs/manifest.html', category: 'Documentation', keywords: ['manifesto', 'philosophy', 'vision'] },
    { title: 'Getting Started', url: 'getting-started.html', category: 'Documentation', keywords: ['start', 'setup', 'install'] },
    { title: 'Component Standards', url: 'docs/standards.html', category: 'Documentation', keywords: ['standards', 'documentation', 'requirements'] },
    { title: 'Naming Conventions', url: 'docs/naming.html', category: 'Documentation', keywords: ['naming', 'conventions', 'bem'] },
    
    // Other
    { title: 'Playground', url: 'playground.html', category: 'Tools', keywords: ['playground', 'demo', 'interactive'] },
    { title: 'Patterns', url: 'patterns.html', category: 'Patterns', keywords: ['patterns', 'best practices'] },
    { title: 'Roadmap', url: 'roadmap.html', category: 'About', keywords: ['roadmap', 'future', 'plans'] },
  ];
  
  // ============================================
  // SEARCH FUNCTIONALITY
  // ============================================
  
  let searchResults = null;
  let selectedIndex = -1;
  
  function performSearch(query) {
    if (!query || query.length < 2) {
      hideResults();
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    
    const results = searchData.filter(item => {
      const titleMatch = item.title.toLowerCase().includes(lowerQuery);
      const categoryMatch = item.category.toLowerCase().includes(lowerQuery);
      const keywordMatch = item.keywords.some(keyword => 
        keyword.toLowerCase().includes(lowerQuery)
      );
      
      return titleMatch || categoryMatch || keywordMatch;
    });
    
    displayResults(results, query);
  }
  
  function displayResults(results, query) {
    // Remove existing results
    hideResults();
    
    if (results.length === 0) {
      showNoResults(query);
      return;
    }
    
    // Create results container
    searchResults = document.createElement('div');
    searchResults.className = 'search-results';
    searchResults.setAttribute('role', 'listbox');
    
    // Group by category
    const grouped = {};
    results.forEach(result => {
      if (!grouped[result.category]) {
        grouped[result.category] = [];
      }
      grouped[result.category].push(result);
    });
    
    // Render grouped results
    Object.keys(grouped).forEach(category => {
      const categorySection = document.createElement('div');
      categorySection.className = 'search-results__category';
      
      const categoryTitle = document.createElement('div');
      categoryTitle.className = 'search-results__category-title';
      categoryTitle.textContent = category;
      categorySection.appendChild(categoryTitle);
      
      grouped[category].forEach((result, index) => {
        const resultItem = document.createElement('a');
        resultItem.className = 'search-results__item';
        resultItem.href = result.url;
        resultItem.setAttribute('role', 'option');
        resultItem.setAttribute('data-index', index);
        
        resultItem.innerHTML = `
          <span class="search-results__item-title">${highlightQuery(result.title, query)}</span>
          <span class="search-results__item-category">${result.category}</span>
        `;
        
        categorySection.appendChild(resultItem);
      });
      
      searchResults.appendChild(categorySection);
    });
    
    // Insert after search input
    const searchContainer = searchInput.closest('.site-nav__search');
    searchContainer.appendChild(searchResults);
    
    selectedIndex = -1;
  }
  
  function highlightQuery(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
  
  function showNoResults(query) {
    searchResults = document.createElement('div');
    searchResults.className = 'search-results search-results--empty';
    searchResults.innerHTML = `
      <div class="search-results__empty">
        <span class="empty-icon">🔍</span>
        <p>No results found for "${query}"</p>
      </div>
    `;
    
    const searchContainer = searchInput.closest('.site-nav__search');
    searchContainer.appendChild(searchResults);
  }
  
  function hideResults() {
    if (searchResults) {
      searchResults.remove();
      searchResults = null;
    }
    selectedIndex = -1;
  }
  
  // ============================================
  // EVENT LISTENERS
  // ============================================
  
  let searchTimeout;
  
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      performSearch(e.target.value);
    }, 200);
  });
  
  searchInput.addEventListener('keydown', (e) => {
    if (!searchResults) return;
    
    const items = searchResults.querySelectorAll('.search-results__item');
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
        updateSelection(items);
        break;
        
      case 'ArrowUp':
        e.preventDefault();
        selectedIndex = Math.max(selectedIndex - 1, -1);
        updateSelection(items);
        break;
        
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && items[selectedIndex]) {
          items[selectedIndex].click();
        }
        break;
        
      case 'Escape':
        e.preventDefault();
        hideResults();
        searchInput.value = '';
        break;
    }
  });
  
  function updateSelection(items) {
    items.forEach((item, index) => {
      if (index === selectedIndex) {
        item.classList.add('is-selected');
        item.setAttribute('aria-selected', 'true');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('is-selected');
        item.setAttribute('aria-selected', 'false');
      }
    });
  }
  
  // Close results when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && searchResults && !searchResults.contains(e.target)) {
      hideResults();
    }
  });
  
  // ============================================
  // KEYBOARD SHORTCUT (CMD/CTRL + K)
  // ============================================
  
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });
  
})();
