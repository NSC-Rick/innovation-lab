# North Star Design System - Component Library

**Version 1.0**

A collection of premium, reusable components for the North Star Innovation Laboratory.

---

## Components

### 1. Polaris Card
**Status:** ✅ Production  
**Location:** `components/polaris-card.html`  
**Purpose:** Primary navigation card for knowledge domains and explorations

**Features:**
- Cinematic imagery with overlay
- Category badge
- Title and description
- Hover effects (lift, image zoom, gold border)
- Responsive grid layout
- Accessibility compliant

**Usage:**
- Areas of Exploration grid
- Related explorations sections
- Knowledge domain navigation
- Case study previews

---

### 2. Featured Insight
**Status:** ✅ Production  
**Location:** `components/featured-insight.html`  
**Purpose:** Premium editorial component for introducing articles, white papers, frameworks, and research

**Features:**
- 40/60 image/content split (desktop)
- Cinematic imagery with gradient overlay
- Category and reading time metadata
- Title, subtitle, and teaser text
- Primary and secondary CTAs
- Optional extended metadata (author, date, difficulty)
- Premium hover interactions
- Fully responsive
- WCAG AA compliant

**Usage:**
- Between major page sections
- Introducing deep-dive content
- Highlighting white papers
- Promoting frameworks
- Featured research
- Case study introductions

**Documentation:**
- `README-featured-insight.md` - Usage guide
- `ACCESSIBILITY-featured-insight.md` - Accessibility documentation
- `demo-featured-insight.html` - Live examples

---

## Design Principles

All North Star components follow these principles:

### Visual
- **Dark premium backgrounds** - `rgba(26, 26, 26, 0.6)`
- **Gold accent** - `#D4AF37`
- **Generous whitespace** - Breathing room
- **Rounded corners** - 12-20px
- **Soft elevation** - Subtle shadows on hover

### Motion
- **Smooth transitions** - 300-400ms
- **Subtle animations** - Lift, zoom, slide
- **Reduced motion support** - Respects user preferences
- **Premium interactions** - Elegant hover states

### Typography
- **System fonts** - -apple-system, BlinkMacSystemFont, Segoe UI
- **Responsive sizing** - clamp() for fluid typography
- **Clear hierarchy** - Distinct heading levels
- **Readable line lengths** - Max 700px for body text

### Accessibility
- **WCAG AA compliance** - All components
- **Semantic HTML** - Proper structure
- **Keyboard navigation** - Full support
- **Screen reader friendly** - Clear announcements
- **Color contrast** - Exceeds requirements

---

## Component Patterns

### Card Pattern
Used by: Polaris Card, Featured Insight

**Structure:**
```
Container
  ├─ Image Container
  │   ├─ Image
  │   └─ Overlay
  └─ Content Container
      ├─ Metadata
      ├─ Title
      ├─ Description
      └─ CTA
```

**Hover Behavior:**
- Container lifts (`translateY(-4px)`)
- Border glows (gold accent)
- Image zooms (`scale(1.05)`)
- Shadow deepens

### Metadata Pattern
Used by: Featured Insight, Future components

**Structure:**
```
Metadata Container
  ├─ Category
  ├─ Separator (•)
  └─ Reading Time / Date / Other
```

**Styling:**
- Small uppercase labels
- Muted colors (#808080 - #a0a0a0)
- Letter spacing for readability

### CTA Pattern
Used by: All interactive components

**Primary CTA:**
- Gold background (`#D4AF37`)
- Dark text (`#0a0a0a`)
- Arrow indicator (→)
- Slide animation on hover

**Secondary CTA:**
- Transparent background with border
- White text
- Border glow on hover

---

## Responsive Breakpoints

```css
/* Desktop */
@media (min-width: 969px) {
  /* Full layout */
}

/* Tablet */
@media (max-width: 968px) {
  /* Adjusted layout */
}

/* Mobile */
@media (max-width: 768px) {
  /* Stacked layout */
  /* Full-width CTAs */
  /* Compact spacing */
}
```

---

## Color Palette

### Primary Colors
- **Background:** `rgba(10, 10, 10, 0.15)` - Page background
- **Card Background:** `rgba(26, 26, 26, 0.6)` - Component background
- **Gold Accent:** `#D4AF37` - Primary accent color
- **Gold Hover:** `#e5c158` - Hover state

### Text Colors
- **Primary Text:** `#ffffff` - Headings, important text
- **Secondary Text:** `#b0b0b0` - Body text, descriptions
- **Muted Text:** `#a0a0a0` - Metadata, labels
- **Subtle Text:** `#808080` - Supporting information

### Border Colors
- **Default:** `rgba(255, 255, 255, 0.08)` - Subtle borders
- **Hover:** `rgba(212, 175, 55, 0.4)` - Gold glow
- **Separator:** `#404040` - Metadata separators

---

## Spacing System

```css
/* Margins */
--spacing-xs: 8px;
--spacing-sm: 16px;
--spacing-md: 24px;
--spacing-lg: 32px;
--spacing-xl: 48px;
--spacing-2xl: 64px;
--spacing-3xl: 80px;

/* Component spacing */
Section padding: 100px (desktop), 60px (mobile)
Card padding: 48px (desktop), 32px (mobile)
Element gaps: 16-24px
```

---

## Typography Scale

```css
/* Headings */
h1: clamp(48px, 8vw, 80px)  /* Hero titles */
h2: clamp(36px, 5vw, 48px)  /* Section titles */
h3: clamp(28px, 4vw, 36px)  /* Component titles */

/* Body */
Large: clamp(16px, 2vw, 20px)  /* Intros, subtitles */
Normal: 16px                    /* Body text */
Small: 14-15px                  /* Metadata, labels */
Tiny: 11-13px                   /* Uppercase labels */
```

---

## Motion Standards

### Transitions
```css
/* Standard */
transition: all 0.3s ease;

/* Slow (images, containers) */
transition: all 0.4s ease;

/* Fast (small elements) */
transition: all 0.2s ease;
```

### Transforms
```css
/* Lift */
transform: translateY(-4px);

/* Slide */
transform: translateX(8px);

/* Zoom */
transform: scale(1.05);
```

### Shadows
```css
/* Default */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);

/* Hover */
box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);
```

---

## Browser Support

All components support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Required CSS Features:**
- CSS Grid
- Flexbox
- CSS Transitions
- CSS Transforms
- Media Queries
- clamp()

---

## Accessibility Standards

All components meet:
- ✅ WCAG 2.1 Level AA
- ✅ Semantic HTML
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Color contrast requirements
- ✅ Reduced motion support
- ✅ Touch target sizes (44x44px minimum)
- ✅ Zoom support (200%)

---

## Usage Guidelines

### When to Use Polaris Card
- Navigating between knowledge domains
- Displaying related explorations
- Previewing case studies
- Grid layouts (3x3, 2x2, etc.)

### When to Use Featured Insight
- Introducing articles or white papers
- Highlighting frameworks
- Promoting research
- Creating editorial moments
- Between major page sections

### When to Create New Components
- Pattern appears 3+ times
- Reusability across pages
- Consistent behavior needed
- Accessibility requirements

---

## Component Development Checklist

When creating new components:

**Design:**
- [ ] Follows North Star visual principles
- [ ] Uses established color palette
- [ ] Implements spacing system
- [ ] Includes hover states
- [ ] Responsive across breakpoints

**Code:**
- [ ] Semantic HTML structure
- [ ] Self-contained CSS
- [ ] No external dependencies
- [ ] Proper class naming (BEM-style)
- [ ] Commented code

**Accessibility:**
- [ ] WCAG AA compliant
- [ ] Keyboard navigable
- [ ] Screen reader tested
- [ ] Reduced motion support
- [ ] Color contrast verified

**Documentation:**
- [ ] README with usage guide
- [ ] Accessibility documentation
- [ ] Demo page with examples
- [ ] Integration instructions
- [ ] Testing checklist

---

## Future Components (Planned)

### Content Components
- Article Card (smaller than Featured Insight)
- Video Player
- Audio Player
- PDF Viewer
- Code Block

### Navigation Components
- Breadcrumb (standardized)
- Table of Contents
- Progress Indicator
- Pagination

### Interactive Components
- Accordion
- Tabs
- Modal
- Tooltip
- Dropdown

### Data Components
- Metric Tile (like Adoption Signals)
- Chart Container
- Table
- Timeline

---

## Component Naming Convention

**Pattern:** `ns-[component]-[element]--[modifier]`

**Examples:**
```css
.ns-polaris-card                    /* Component */
.ns-polaris-card__image             /* Element */
.ns-polaris-card__image-container   /* Sub-element */
.ns-polaris-card--featured          /* Modifier */
```

**Rules:**
- Prefix all classes with `ns-`
- Use lowercase with hyphens
- Use `__` for elements
- Use `--` for modifiers
- Keep names descriptive

---

## Testing

### Manual Testing
- Visual review in all browsers
- Keyboard navigation
- Screen reader testing
- Mobile device testing
- Zoom testing (200%)
- Reduced motion testing

### Automated Testing
- HTML validation
- CSS validation
- Lighthouse accessibility audit
- axe DevTools
- WAVE browser extension
- Color contrast checker

---

## Version History

**v1.0** (June 2026)
- Initial component library
- Polaris Card component
- Featured Insight component
- Design system documentation

---

## Support

For questions about components or the design system:
- Review component README files
- Check accessibility documentation
- View demo pages for examples
- Contact design system team

**Status:** Active Development  
**Last Updated:** June 2026  
**Maintained By:** North Star Design System Team
