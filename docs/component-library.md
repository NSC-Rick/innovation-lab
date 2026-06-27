# North Star Design System - Component Library

## Overview

This document catalogs all components in the North Star Design System, their variants, usage guidelines, and implementation status.

---

## Component Categories

### 1. Hero Components
**Location**: `/components/hero/`

#### Planned Components:
- [ ] **Full-Screen Hero**
  - Description: Cinematic full-viewport hero section
  - Variants: With/without video background, with/without CTA
  - Status: Not started
  
- [ ] **Split Hero**
  - Description: Hero with content on one side, media on the other
  - Variants: Left/right orientation, image/video media
  - Status: Not started

- [ ] **Minimal Hero**
  - Description: Simple centered hero with headline and subtext
  - Variants: With/without background image
  - Status: Not started

---

### 2. Card Components
**Location**: `/components/cards/`

#### Completed Components:

- [x] **Polaris Card** ⭐ *Flagship Component*
  - **Description**: Premium navigation card representing an area of exploration. Designed with a magazine-cover aesthetic that invites curiosity rather than sells.
  - **Purpose**: Primary navigation component for the North Star Innovation ecosystem
  - **Status**: ✅ Complete (v1.0.0)
  - **Files**: 
    - `components/cards/polaris-card.html`
    - `css/components/polaris-card.css`
    - `examples/polaris-card-demo.html`
  
  **Visual Design**:
  - Large hero image (70% of card height)
  - Gradient overlay for text readability
  - Dark glass effect with backdrop blur
  - Rounded corners (20px desktop, 16px tablet, 12px mobile)
  - Soft shadow with gold accent on hover
  - Smooth lift animation (8px translateY)
  - Subtle image zoom (1.03 scale)
  
  **Layout Structure**:
  - Hero image section (70%)
  - Content section (30%) containing:
    - Category title (H3)
    - One-sentence description
    - Optional metadata (article/framework/experiment counts)
    - "Explore →" CTA with animated arrow
  
  **Variants**:
  - **Default**: Full-featured with metadata
  - **Minimal**: Without metadata section
  - **Custom Image**: Easily customizable via inline style or data attribute
  
  **Typography**:
  - Category: 24px (desktop), 22px (tablet), 20px (mobile)
  - Description: 15px (desktop), 14px (tablet), 13px (mobile)
  - Metadata count: 18px gold accent
  - Metadata label: 11px uppercase, 0.05em letter-spacing
  
  **Responsive Behavior**:
  - **Desktop (1440px+)**: 460px × 640px
  - **Desktop (default)**: 420px × 600px
  - **Tablet (768px)**: 100% width × 520px
  - **Mobile (480px)**: 100% width × 480px, image 65%/content 35%
  - Fluid typography scaling
  - Touch-friendly spacing on mobile
  
  **Accessibility**:
  - ✅ WCAG AA compliant
  - ✅ Keyboard accessible (tab navigation)
  - ✅ Visible focus states (3px gold outline)
  - ✅ ARIA labels for screen readers
  - ✅ Semantic HTML (article, role="article")
  - ✅ Respects prefers-reduced-motion
  - ✅ High contrast text (white on dark)
  - ✅ Descriptive link labels
  
  **Performance**:
  - No external dependencies
  - GPU-accelerated animations (transform, opacity)
  - Optimized for 60fps
  - Efficient CSS with will-change hints
  - Minimal DOM structure
  
  **Squarespace Compatibility**:
  - ✅ Works in Code Blocks
  - ✅ Self-contained CSS
  - ✅ No JavaScript required
  - ✅ Responsive within Squarespace grid
  - ✅ No conflicts with Squarespace styles (ns- prefix)
  
  **Usage Example**:
  ```html
  <link rel="stylesheet" href="css/components/polaris-card.css">
  
  <article class="ns-polaris-card" role="article">
    <a href="#" class="ns-polaris-card__link" aria-label="Explore [Category]">
      <div class="ns-polaris-card__image" 
           style="background-image: url('[IMAGE_URL]');"
           role="img" aria-label="[Description]">
        <div class="ns-polaris-card__overlay"></div>
      </div>
      <div class="ns-polaris-card__content">
        <h3 class="ns-polaris-card__category">[Category]</h3>
        <p class="ns-polaris-card__description">[Description]</p>
        <span class="ns-polaris-card__cta">
          Explore <span class="ns-polaris-card__arrow">→</span>
        </span>
      </div>
    </a>
  </article>
  ```
  
  **Design Philosophy**:
  - Premium, cinematic, calm, intelligent, minimal, aspirational
  - Invites curiosity rather than sells
  - Timeless design (not trendy)
  - Comparable to Apple, IBM Design, Microsoft Design, IDEO
  - Signature component of the North Star Design System

---

#### Planned Components:

- [ ] **Feature Card**
  - Description: Card highlighting a feature or service
  - Variants: Icon top, icon left, image top
  - Status: Not started

- [ ] **Project Card**
  - Description: Card showcasing a project or case study
  - Variants: Horizontal, vertical, with overlay
  - Status: Not started

- [ ] **Stat Card**
  - Description: Card displaying a key metric or statistic
  - Variants: Minimal, detailed, animated
  - Status: Not started

- [ ] **Team Card**
  - Description: Card for team member profiles
  - Variants: With/without social links, hover effects
  - Status: Not started

- [ ] **Pricing Card**
  - Description: Card for pricing tiers
  - Variants: Basic, featured, comparison
  - Status: Not started

---

### 3. Button Components
**Location**: `/components/buttons/`

#### Planned Components:
- [ ] **Primary Button**
  - Description: Main call-to-action button
  - Variants: Default, hover, active, disabled
  - Status: Not started

- [ ] **Secondary Button**
  - Description: Secondary action button
  - Variants: Outline, ghost, disabled
  - Status: Not started

- [ ] **Icon Button**
  - Description: Button with icon only
  - Variants: Small, medium, large, with tooltip
  - Status: Not started

- [ ] **Button Group**
  - Description: Multiple buttons grouped together
  - Variants: Horizontal, vertical, segmented
  - Status: Not started

---

### 4. Navigation Components
**Location**: `/components/navigation/`

#### Planned Components:
- [ ] **Header Navigation**
  - Description: Main site header with navigation
  - Variants: Fixed, sticky, transparent
  - Status: Not started

- [ ] **Mobile Menu**
  - Description: Responsive mobile navigation
  - Variants: Slide-in, dropdown, full-screen
  - Status: Not started

- [ ] **Footer Navigation**
  - Description: Site footer with links and info
  - Variants: Simple, multi-column, with newsletter
  - Status: Not started

- [ ] **Breadcrumbs**
  - Description: Navigation breadcrumb trail
  - Variants: With/without icons, collapsible
  - Status: Not started

- [ ] **Pagination**
  - Description: Page navigation for content
  - Variants: Numbered, prev/next, infinite scroll
  - Status: Not started

---

### 5. Layout Components
**Location**: `/components/layouts/`

#### Planned Components:
- [ ] **Grid Layout**
  - Description: Responsive grid system
  - Variants: 2-column, 3-column, 4-column, masonry
  - Status: Not started

- [ ] **Section Container**
  - Description: Standard section wrapper with spacing
  - Variants: Full-width, contained, with background
  - Status: Not started

- [ ] **Split Layout**
  - Description: Two-column split layout
  - Variants: 50/50, 60/40, 70/30
  - Status: Not started

- [ ] **Sidebar Layout**
  - Description: Main content with sidebar
  - Variants: Left sidebar, right sidebar, sticky
  - Status: Not started

---

### 6. Callout Components
**Location**: `/components/callouts/`

#### Planned Components:
- [ ] **Alert**
  - Description: Important message or notification
  - Variants: Success, warning, error, info
  - Status: Not started

- [ ] **Banner**
  - Description: Full-width announcement banner
  - Variants: Top, bottom, dismissible
  - Status: Not started

- [ ] **Tooltip**
  - Description: Contextual information on hover
  - Variants: Top, bottom, left, right
  - Status: Not started

- [ ] **Modal**
  - Description: Overlay dialog box
  - Variants: Small, medium, large, full-screen
  - Status: Not started

- [ ] **Toast Notification**
  - Description: Temporary notification message
  - Variants: Success, error, info, with action
  - Status: Not started

---

### 7. Section Components
**Location**: `/components/sections/`

#### Planned Components:
- [ ] **CTA Section**
  - Description: Call-to-action section
  - Variants: Centered, split, with background
  - Status: Not started

- [ ] **Feature Section**
  - Description: Showcase features or benefits
  - Variants: Grid, alternating, with icons
  - Status: Not started

- [ ] **Testimonial Section**
  - Description: Display customer testimonials
  - Variants: Carousel, grid, featured
  - Status: Not started

- [ ] **FAQ Section**
  - Description: Frequently asked questions
  - Variants: Accordion, grid, search
  - Status: Not started

- [ ] **Contact Section**
  - Description: Contact form and information
  - Variants: Simple, with map, split
  - Status: Not started

- [ ] **Newsletter Section**
  - Description: Email signup section
  - Variants: Inline, modal, footer
  - Status: Not started

---

## Component Development Guidelines

### Structure
Each component should include:
- HTML structure
- Component-specific CSS
- JavaScript (if interactive)
- Usage documentation
- Accessibility notes
- Responsive behavior

### Naming Convention
- Use BEM methodology (Block Element Modifier)
- Prefix all classes with `ns-` (NorthStar)
- Example: `ns-card`, `ns-card__title`, `ns-card--featured`

### File Organization
```
/components/[category]/
  ├── [component-name].html
  ├── [component-name].css
  ├── [component-name].js (if needed)
  └── README.md
```

### Documentation Requirements
Each component must document:
- Purpose and use cases
- Props/options/variants
- Accessibility features
- Browser compatibility
- Squarespace integration notes
- Code examples

---

## Implementation Priority

### Phase 1 (Foundation)
1. Primary Button
2. Feature Card
3. Section Container
4. Header Navigation

### Phase 2 (Core Components)
1. Full-Screen Hero
2. Grid Layout
3. Footer Navigation
4. CTA Section

### Phase 3 (Extended Components)
1. Modal
2. Form Components
3. Testimonial Section
4. FAQ Section

### Phase 4 (Advanced Components)
1. Advanced animations
2. Interactive components
3. Data visualization components
4. Custom integrations

---

## Testing Checklist

For each component, verify:
- [ ] Responsive across all breakpoints
- [ ] Accessible (keyboard, screen reader)
- [ ] Works in Squarespace Code Block
- [ ] Smooth animations (60fps)
- [ ] Dark theme compatible
- [ ] Cross-browser compatible
- [ ] Performance optimized

---

## Version History

- **Version 1.1.0** (Current): Polaris Card component complete
  - Added flagship Polaris Card component (v1.0.0)
  - First production-ready component
  - Comprehensive documentation and demo page
  
- **Version 1.0.0**: Initial component library structure
