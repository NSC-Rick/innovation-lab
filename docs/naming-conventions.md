# Naming Conventions

## Overview

Consistent naming is critical for maintainability, discoverability, and developer experience. This document defines naming standards for all North Star Design System elements.

**Purpose:** Ensure consistent, predictable naming across the entire design system.

**Scope:** Components, CSS classes, variables, files, documentation, and all other NSDS elements.

---

## Core Principles

### 1. Clarity Over Brevity
Names should be descriptive and self-documenting.

**Good:** `.ns-navigation-menu__item--active`  
**Bad:** `.ns-nav-i-a`

### 2. Consistency
Use the same patterns throughout the system.

**Good:** All components use `ns-` prefix  
**Bad:** Some use `ns-`, some use `northstar-`, some have no prefix

### 3. Predictability
Developers should be able to guess names correctly.

**Good:** `.ns-button--primary`, `.ns-button--secondary`  
**Bad:** `.ns-button--main`, `.ns-button--alt`

### 4. Scalability
Names should work as the system grows.

**Good:** `.ns-color-gold-500`, `.ns-color-gold-600`  
**Bad:** `.ns-gold`, `.ns-gold-light` (what comes after light?)

---

## Namespace Prefix

### Global Prefix: `ns-`

All NSDS elements use the `ns-` prefix to:
- Prevent naming conflicts with other libraries
- Clearly identify NSDS elements
- Enable easy searching in codebases

**Usage:**
- CSS classes: `.ns-*`
- CSS custom properties: `--ns-*`
- JavaScript namespace: `window.NS.*`
- Data attributes: `data-ns-*`
- File prefixes: Not required (folder structure provides context)

---

## Component Names

### Format
`ns-[component-name]`

### Rules
- Use **kebab-case** (lowercase with hyphens)
- Be descriptive and specific
- Use common, recognizable terms
- Avoid abbreviations unless universally understood
- Singular form preferred (unless plural is more natural)

### Examples
**Good:**
- `ns-polaris-card`
- `ns-navigation-menu`
- `ns-hero-section`
- `ns-button`
- `ns-modal-dialog`

**Bad:**
- `ns-pc` (unclear abbreviation)
- `ns-nav` (too abbreviated)
- `ns-PolarisCard` (wrong case)
- `polaris-card` (missing prefix)
- `ns-polaris_card` (wrong separator)

### Compound Names
Use hyphens to separate words:
- `ns-data-table`
- `ns-file-upload`
- `ns-progress-bar`

### Branded Names
Preserve brand names but use kebab-case:
- `ns-polaris-card` (Polaris is our brand)
- `ns-north-star-logo`

---

## CSS Class Names

### BEM Methodology

We use BEM (Block Element Modifier) for CSS class naming.

**Format:**
```
.ns-[block]__[element]--[modifier]
```

**Components:**
- **Block:** The component itself (`.ns-button`)
- **Element:** A part of the component (`.ns-button__icon`)
- **Modifier:** A variation or state (`.ns-button--primary`)

### Block (Component)
```css
.ns-component-name { }
```

**Examples:**
- `.ns-polaris-card`
- `.ns-navigation-menu`
- `.ns-button`

### Element
```css
.ns-component-name__element-name { }
```

**Examples:**
- `.ns-polaris-card__image`
- `.ns-polaris-card__title`
- `.ns-polaris-card__description`
- `.ns-navigation-menu__item`
- `.ns-navigation-menu__link`

**Rules:**
- Elements are always scoped to their block
- Never nest elements (no `.ns-block__element__subelement`)
- If nesting is needed, consider if it should be a separate component

### Modifier
```css
.ns-component-name--modifier-name { }
.ns-component-name__element--modifier-name { }
```

**Examples:**
- `.ns-button--primary`
- `.ns-button--secondary`
- `.ns-button--large`
- `.ns-polaris-card--featured`
- `.ns-polaris-card__image--rounded`

**Rules:**
- Modifiers describe variations or states
- Use descriptive names, not values (`.ns-button--large`, not `.ns-button--24px`)
- Can be applied to blocks or elements
- Multiple modifiers can coexist

### State Classes
Use `is-` or `has-` prefix for state classes:

```css
.is-active { }
.is-disabled { }
.is-loading { }
.is-error { }
.is-success { }
.is-focused { }
.is-expanded { }
.is-collapsed { }
.has-icon { }
.has-dropdown { }
```

**Usage:**
```html
<div class="ns-button ns-button--primary is-disabled">
  Disabled Button
</div>
```

**Rules:**
- State classes are global utilities
- Don't use BEM for state classes
- Can be combined with any component
- JavaScript can toggle these classes

### Complete Example
```html
<!-- Block -->
<div class="ns-polaris-card">
  
  <!-- Element -->
  <div class="ns-polaris-card__image-container">
    <img class="ns-polaris-card__image" src="..." alt="...">
  </div>
  
  <!-- Element -->
  <div class="ns-polaris-card__content">
    <!-- Element -->
    <h3 class="ns-polaris-card__title">Title</h3>
    <!-- Element -->
    <p class="ns-polaris-card__description">Description</p>
  </div>
  
</div>

<!-- Block with Modifier -->
<div class="ns-polaris-card ns-polaris-card--featured">
  ...
</div>

<!-- Block with State -->
<div class="ns-polaris-card is-loading">
  ...
</div>
```

---

## CSS Custom Properties (Design Tokens)

### Format
`--ns-[category]-[property]-[variant]`

### Color Tokens
```css
--ns-color-[palette]-[shade]
--ns-color-[semantic]-[variant]
```

**Examples:**
- `--ns-color-dark-900`
- `--ns-color-gold-500`
- `--ns-color-text-primary`
- `--ns-color-success`
- `--ns-color-border-default`

### Typography Tokens
```css
--ns-font-[property]-[variant]
--ns-font-size-[size]
```

**Examples:**
- `--ns-font-primary`
- `--ns-font-mono`
- `--ns-font-size-md`
- `--ns-font-weight-semibold`
- `--ns-line-height-normal`
- `--ns-letter-spacing-tight`

### Spacing Tokens
```css
--ns-space-[size]
```

**Examples:**
- `--ns-space-xs`
- `--ns-space-sm`
- `--ns-space-md`
- `--ns-space-lg`
- `--ns-space-xl`
- `--ns-space-2xl`
- `--ns-space-3xl`

### Shadow Tokens
```css
--ns-shadow-[size]
--ns-shadow-[special]
```

**Examples:**
- `--ns-shadow-sm`
- `--ns-shadow-md`
- `--ns-shadow-lg`
- `--ns-shadow-xl`
- `--ns-shadow-2xl`
- `--ns-shadow-gold-glow`
- `--ns-shadow-focus`

### Motion Tokens
```css
--ns-duration-[speed]
--ns-ease-[curve]
```

**Examples:**
- `--ns-duration-instant`
- `--ns-duration-fast`
- `--ns-duration-normal`
- `--ns-ease-smooth`
- `--ns-ease-out`
- `--ns-ease-cinematic`

### Component-Specific Tokens
```css
--ns-[component]-[property]
```

**Examples:**
- `--ns-button-height`
- `--ns-card-border-radius`
- `--ns-modal-max-width`

---

## Utility Classes

### Format
`.ns-[property]-[value]`

### Examples
```css
/* Text utilities */
.ns-text-left { }
.ns-text-center { }
.ns-text-right { }

/* Font utilities */
.ns-font-bold { }
.ns-font-semibold { }
.ns-text-lg { }
.ns-text-xl { }

/* Spacing utilities */
.ns-m-md { }      /* margin */
.ns-mt-lg { }     /* margin-top */
.ns-p-sm { }      /* padding */
.ns-px-md { }     /* padding-left and padding-right */

/* Display utilities */
.ns-flex { }
.ns-grid { }
.ns-hidden { }

/* Color utilities */
.ns-bg-dark-700 { }
.ns-text-gold-500 { }
.ns-border-gold-500 { }
```

### Responsive Utilities
Add breakpoint suffix:
```css
.ns-hidden-mobile { }
.ns-flex-tablet { }
.ns-grid-desktop { }
```

---

## JavaScript

### Namespace
All NSDS JavaScript uses the `NS` global namespace:

```javascript
window.NS = window.NS || {};
```

### Class Names
Use **PascalCase** for classes:

```javascript
class PolarisCard { }
class NavigationMenu { }
class ModalDialog { }
```

**Export to namespace:**
```javascript
window.NS.PolarisCard = PolarisCard;
window.NS.NavigationMenu = NavigationMenu;
```

### Method Names
Use **camelCase** for methods:

```javascript
init()
destroy()
open()
close()
toggle()
enable()
disable()
updateOptions()
handleClick()
handleKeydown()
```

### Private Methods
Prefix with underscore:

```javascript
_cacheElements()
_bindEvents()
_setAriaAttributes()
```

### Constants
Use **SCREAMING_SNAKE_CASE** for constants:

```javascript
const DEFAULT_DURATION = 300;
const MAX_ITEMS = 10;
const API_ENDPOINT = '/api/data';
```

### Data Attributes
Use `data-ns-` prefix:

```html
<div data-ns-component="polaris-card">
<div data-ns-toggle="menu">
<div data-ns-target="modal">
```

---

## File Names

### Component Files
Use **kebab-case** matching component name:

```
polaris-card.html
polaris-card.css
polaris-card.js
polaris-card-demo.html
```

### Documentation Files
Use **kebab-case**:

```
README.md
accessibility.md
tokens.md
test-plan.md
changelog.md
component-standard.md
naming-conventions.md
```

### Folder Names
Use **kebab-case**:

```
/components/cards/
/components/navigation/
/css/components/
/docs/
/templates/component/
```

---

## Documentation

### Headings
Use **Title Case** for main headings:

```markdown
# Component Documentation Standard
## Overview
### Required Sections
```

### Code References
Use backticks for inline code:

```markdown
The `.ns-button` class applies base button styles.
Use the `--ns-color-gold-500` token for gold accents.
Call the `init()` method to initialize.
```

### File Paths
Use backticks and absolute paths from project root:

```markdown
See `/templates/component/README.md`
Edit `/css/colors.css`
```

---

## Version Numbers

### Semantic Versioning
Use **MAJOR.MINOR.PATCH** format:

```
1.0.0
1.2.3
2.0.0-beta.1
```

**Rules:**
- **MAJOR:** Breaking changes
- **MINOR:** New features (backward-compatible)
- **PATCH:** Bug fixes (backward-compatible)
- **Pre-release:** `-alpha.1`, `-beta.2`, `-rc.3`

---

## Git Branches

### Format
`[type]/[description]`

### Types
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation only
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

### Examples
```
feature/polaris-card-component
fix/button-focus-state
docs/update-accessibility-guide
refactor/spacing-tokens
```

---

## Commit Messages

### Format
```
[type]: [short description]

[optional longer description]

[optional footer]
```

### Types
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting, missing semicolons
- `refactor:` - Code restructuring
- `test:` - Adding tests
- `chore:` - Maintenance

### Examples
```
feat: add Polaris Card component

fix: correct button focus state contrast

docs: update accessibility documentation

refactor: consolidate spacing tokens
```

---

## Naming Anti-Patterns

### ❌ Avoid

**Abbreviations:**
- `ns-btn` → Use `ns-button`
- `ns-nav` → Use `ns-navigation-menu`
- `ns-desc` → Use `ns-description`

**Unclear Names:**
- `ns-box` → Too generic, use `ns-card` or `ns-container`
- `ns-thing` → Not descriptive
- `ns-wrapper` → What does it wrap?

**Inconsistent Casing:**
- `ns-PolarisCard` → Use `ns-polaris-card`
- `ns_button` → Use `ns-button`
- `nsButton` → Use `ns-button`

**Missing Prefix:**
- `button` → Use `ns-button`
- `card` → Use `ns-card`

**Value-Based Names:**
- `--color-d4af37` → Use `--ns-color-gold-500`
- `.text-16px` → Use `.ns-text-md`
- `.margin-24` → Use `.ns-m-md`

**Overly Specific:**
- `.ns-button-with-icon-on-left-side` → Use `.ns-button` with `.ns-button__icon--left`

---

## Naming Checklist

Before finalizing any name:

- [ ] Uses appropriate prefix (`ns-`)
- [ ] Uses correct case (kebab-case for CSS, PascalCase for JS classes, camelCase for JS methods)
- [ ] Is descriptive and clear
- [ ] Follows established patterns
- [ ] Is predictable and guessable
- [ ] Scales well (room for growth)
- [ ] No abbreviations (unless universal)
- [ ] Consistent with similar elements
- [ ] Documented if non-obvious

---

## Quick Reference

| Element | Format | Example |
|---------|--------|---------|
| Component | `ns-[name]` | `ns-polaris-card` |
| CSS Block | `.ns-[block]` | `.ns-button` |
| CSS Element | `.ns-[block]__[element]` | `.ns-button__icon` |
| CSS Modifier | `.ns-[block]--[modifier]` | `.ns-button--primary` |
| State Class | `.is-[state]` | `.is-active` |
| Color Token | `--ns-color-[palette]-[shade]` | `--ns-color-gold-500` |
| Typography Token | `--ns-font-[property]-[variant]` | `--ns-font-size-md` |
| Spacing Token | `--ns-space-[size]` | `--ns-space-lg` |
| Shadow Token | `--ns-shadow-[size]` | `--ns-shadow-md` |
| Motion Token | `--ns-duration-[speed]` | `--ns-duration-normal` |
| JS Class | `PascalCase` | `PolarisCard` |
| JS Method | `camelCase` | `handleClick` |
| JS Constant | `SCREAMING_SNAKE_CASE` | `DEFAULT_DURATION` |
| Data Attribute | `data-ns-[name]` | `data-ns-component` |
| File Name | `kebab-case.ext` | `polaris-card.css` |
| Folder Name | `kebab-case` | `/components/cards/` |

---

## Resources

- [BEM Methodology](http://getbem.com/)
- [Semantic Versioning](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Component Template](/templates/component/)
- [Component Standard](component-standard.md)

---

**Version:** 1.0.0  
**Last Updated:** Sprint 1.3  
**Owner:** NSDS Core Team  
**Status:** Approved
