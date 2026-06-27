# North Star Design System - Design Language

## Overview

The North Star Design Language defines the visual and experiential principles that guide all design decisions across the North Star Innovation ecosystem.

---

## Core Principles

### 1. **Premium**
- High-quality materials and finishes
- Attention to detail in every element
- Sophisticated color palette
- Refined typography

### 2. **Minimal**
- Clean, uncluttered interfaces
- Purposeful use of white space
- Focus on essential elements
- Remove unnecessary decoration

### 3. **Cinematic**
- Immersive visual experiences
- Smooth, fluid animations
- Dramatic use of contrast
- Storytelling through design

### 4. **Accessible**
- WCAG AA compliant
- Keyboard navigable
- Screen reader friendly
- Respect user preferences (reduced motion, etc.)

---

## Visual Identity

### Color Palette

#### Primary Colors - Dark Backgrounds
**Purpose:** Create calm, focused environments that reduce eye strain and position us as premium and modern.

- `--ns-color-dark-900: #0a0a0a` - Deep space, primary background
- `--ns-color-dark-800: #121212` - Elevated surfaces
- `--ns-color-dark-700: #1a1a1a` - Card backgrounds
- `--ns-color-dark-600: #242424` - Hover states
- `--ns-color-dark-500: #2e2e2e` - Borders, dividers

**Usage:** Use dark-900 for main backgrounds, dark-700 for cards, dark-600 for hover states.

#### Accent Colors - Gold
**Purpose:** Represents guidance (North Star), premium quality, and aspiration. Warm and inviting, not flashy.

- `--ns-color-gold-500: #D4AF37` - Primary gold, main accent
- `--ns-color-gold-400: #E0C050` - Lighter gold, hover states
- `--ns-color-gold-600: #B89B2F` - Darker gold, active states
- `--ns-color-gold-300: #EDD680` - Pale gold, subtle highlights
- `--ns-color-gold-700: #9A8227` - Deep gold, shadows

**Usage:** Use sparingly for CTAs, highlights, and emphasis. Gold-500 is primary, gold-400 for hovers.

#### Text Colors
**Purpose:** Create hierarchy while maintaining comfortable readability on dark backgrounds.

- `--ns-color-text-primary: rgba(255, 255, 255, 1)` - Headings, primary text
- `--ns-color-text-secondary: rgba(255, 255, 255, 0.75)` - Body text
- `--ns-color-text-tertiary: rgba(255, 255, 255, 0.6)` - Captions, labels
- `--ns-color-text-quaternary: rgba(255, 255, 255, 0.4)` - Disabled, placeholder

**Usage:** Primary for headings, secondary for body text, tertiary for metadata.

#### Semantic Colors
**Purpose:** Communicate meaning instantly while maintaining calm aesthetic.

- **Success:** `#10b981` - Muted green, growth and completion
- **Warning:** `#f59e0b` - Amber, caution without alarm
- **Error:** `#ef4444` - Muted red, issues without panic
- **Info:** `#3b82f6` - Cool blue, information and calm

**Usage:** Use for status indicators, alerts, and feedback. All colors are muted to maintain premium feel.

#### Accessibility
**All color combinations meet WCAG AA standards:**
- White on Dark-900: 19.5:1 ✅
- Text-Secondary on Dark-900: 14.6:1 ✅
- Gold-500 on Dark-900: 8.2:1 ✅

---

### Typography

#### Font Families
**Philosophy:** System fonts for performance, reliability, and native feel.

- **Primary:** `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
- **Monospace:** `'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace`

**Rationale:** System fonts load instantly, feel native, and are optimized for their platforms.

#### Type Scale (1.25 ratio - Major Third)
**Base:** 16px for optimal body text readability

- **Display:** 72px, 60px, 48px (hero sections)
- **Headings:** 36px (H1), 30px (H2), 24px (H3), 20px (H4), 18px (H5), 16px (H6)
- **Body:** 18px (large), 16px (normal), 14px (small), 12px (extra small)

**Responsive:** Scales down 10-20% on mobile while maintaining hierarchy.

#### Font Weights
- **300 (Light):** Rare use, large display text
- **400 (Normal):** Body text, default
- **500 (Medium):** Subtle emphasis, labels
- **600 (Semibold):** Headings, strong emphasis
- **700 (Bold):** Maximum emphasis

**Usage:** Semibold for headings, normal for body, medium for labels.

#### Line Heights
- **1.0:** Large display text (tight)
- **1.25:** Headings
- **1.5:** Body text (optimal readability)
- **1.625:** Comfortable reading

#### Letter Spacing
- **-0.05em:** Large headings (tighter)
- **-0.025em:** Headings
- **0:** Body text (normal)
- **0.05em:** Labels, small caps (wider)

---

### Spacing & Layout

#### Spacing Scale (8px base unit)
**Philosophy:** Mathematical consistency creates visual rhythm. 8px divides evenly across screens.

**Micro:** 4px, 8px, 12px (tight spacing, icon gaps)
**Standard:** 16px, 20px, 24px, 32px (element spacing)
**Macro:** 40px, 48px, 64px, 80px, 96px, 128px (section spacing)

**Semantic Names:**
- `xs: 8px`, `sm: 16px`, `md: 24px`, `lg: 32px`, `xl: 48px`, `2xl: 64px`, `3xl: 96px`

**Usage:** Use larger spacing values for premium, calm feel. Generous breathing room.

#### Breakpoints
- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px - 1439px
- **Large Desktop:** 1440px+

**Strategy:** Mobile-first approach, progressive enhancement.

#### Grid System
- **Columns:** Flexible (2, 3, 4 column layouts)
- **Gutter:** 24px (desktop), 20px (tablet), 16px (mobile)
- **Container Max-Width:** 1400px
- **Container Padding:** 24px (desktop), 20px (tablet), 16px (mobile)

---

### Shapes & Borders

#### Border Radius
**Philosophy:** Rounded corners feel approachable and premium. Not too sharp, not too pill-shaped.

- **Small:** 8px - Buttons, inputs
- **Medium:** 12px - Small cards
- **Large:** 16-20px - Large cards, modals (Polaris Card uses 20px)
- **Extra Large:** 24px - Hero sections

**Usage:** Larger radius for larger elements. Consistent across similar components.

#### Borders
**Philosophy:** Subtle borders maintain minimal aesthetic while providing structure.

- **Width:** 1px standard, 2px for emphasis
- **Colors:**
  - `rgba(255, 255, 255, 0.08)` - Very subtle dividers
  - `rgba(255, 255, 255, 0.12)` - Standard borders
  - `rgba(255, 255, 255, 0.18)` - Emphasized borders
  - Gold alpha for accent borders

**Usage:** Use sparingly. Prefer spacing and shadows over borders when possible.

---

### Shadows & Depth

#### Elevation System (0-5)
**Philosophy:** Multi-layered shadows create realistic depth on dark backgrounds.

**Level 0 (Flat):** No shadow - flush elements
**Level 1 (Raised):** Subtle lift - cards at rest
- `0 1px 2px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.1)`

**Level 2 (Floating):** Moderate - interactive elements, Polaris Card
- `0 4px 6px rgba(0,0,0,0.15), 0 8px 16px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.05)`

**Level 3 (Elevated):** Higher - hover states, featured cards
- `0 8px 12px rgba(0,0,0,0.15), 0 16px 32px rgba(0,0,0,0.15), 0 4px 8px rgba(0,0,0,0.1)`

**Level 4 (Prominent):** Significant - modals, popovers
- `0 12px 24px rgba(0,0,0,0.2), 0 24px 48px rgba(0,0,0,0.15), 0 8px 16px rgba(0,0,0,0.1)`

**Level 5 (Maximum):** Highest - critical modals
- `0 20px 40px rgba(0,0,0,0.25), 0 40px 80px rgba(0,0,0,0.2), 0 12px 24px rgba(0,0,0,0.15)`

**Special Effects:**
- **Gold Glow:** `0 0 20px rgba(212,175,55,0.15)` - Premium accents
- **Focus Ring:** `0 0 0 3px rgba(212,175,55,0.5)` - Accessibility

**Usage:** Cards use Level 2 at rest, Level 3 on hover. Modals use Level 4.

---

### Motion & Animation

#### Animation Principles
- **Calm over flashy:** Natural, not jarring
- **Purposeful:** Every animation has a reason
- **Performance:** 60fps minimum, GPU-accelerated
- **Respectful:** Honor prefers-reduced-motion
- **Cinematic:** Film-inspired easing curves

#### Duration Tokens
- **Instant:** 100ms - Hover feedback
- **Fast:** 200ms - Tooltips, dropdowns
- **Normal:** 300ms - Standard transitions (most common)
- **Moderate:** 400ms - Cards, modals (Polaris Card)
- **Slow:** 600ms - Page transitions
- **Slower:** 800ms - Dramatic reveals

#### Easing Functions
**Philosophy:** Physics-based motion feels organic and premium.

- **Smooth:** `cubic-bezier(0.4, 0, 0.2, 1)` - General purpose
- **Ease Out:** `cubic-bezier(0, 0, 0.2, 1)` - Entrances (most common)
- **Ease In:** `cubic-bezier(0.4, 0, 1, 1)` - Exits
- **Cinematic:** `cubic-bezier(0.83, 0, 0.17, 1)` - Film-inspired
- **Ease Out Back:** `cubic-bezier(0.34, 1.56, 0.64, 1)` - Subtle bounce

**Usage:** Ease-out for most UI (starts fast, ends slow). Cinematic for hero sections.

#### Animation Types
- **Fade:** Opacity 0 to 1 (300ms, smooth)
- **Slide:** Translate + fade (400ms, ease-out)
- **Scale:** Scale 0.95 to 1 + fade (300ms, ease-out)
- **Lift:** TranslateY -4px to -8px (300ms, ease-out)
- **Glow:** Box-shadow intensity (300ms, smooth)

#### Scroll Reveals
- **Trigger:** Intersection Observer when element enters viewport
- **Effect:** Fade + translateY(30px) to 0
- **Timing:** 400ms with ease-out
- **Stagger:** 100ms delay between sequential items

**Usage:** Use for content sections, not navigation. Respect reduced motion.

---

## Responsive Design

### Breakpoints
- TODO: Define mobile breakpoint
- TODO: Define tablet breakpoint
- TODO: Define desktop breakpoint
- TODO: Define large desktop breakpoint

### Responsive Strategies
- TODO: Define mobile-first approach
- TODO: Define touch target sizes
- TODO: Define responsive typography rules
- TODO: Define responsive spacing rules

---

## Accessibility Standards

### Color Contrast
- Minimum 4.5:1 for normal text
- Minimum 3:1 for large text
- Minimum 3:1 for UI components

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Visible focus indicators required
- Logical tab order

### Screen Readers
- Semantic HTML required
- ARIA labels where needed
- Alt text for all images

### Motion
- Respect prefers-reduced-motion
- Provide alternatives to motion-dependent content

---

## Squarespace Compatibility

### Code Block Integration
- All components must work within Squarespace Code Blocks
- No external dependencies that conflict with Squarespace
- Self-contained CSS and JavaScript
- Responsive within Squarespace's grid system

---

## Usage Guidelines

TODO: Add specific guidelines for:
- When to use gold accents
- How to combine components
- Spacing between sections
- Image treatment
- Icon usage
- Button hierarchy
- Form styling
- Error states
- Loading states

---

## Examples

TODO: Add visual examples and mockups demonstrating:
- Color combinations
- Typography in use
- Layout patterns
- Component compositions
- Animation examples
