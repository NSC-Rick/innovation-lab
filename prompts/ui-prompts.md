# North Star Design System - UI Prompts

## Overview

This document contains AI prompts and guidelines for generating components, content, and designs that align with the North Star Design System principles.

---

## Design System Context

When working with AI tools (ChatGPT, Claude, Midjourney, etc.) to create components or content for the North Star Design System, use these prompts as a foundation.

### Core Design Language
```
Design Language: Premium, minimal, cinematic
Color Scheme: Dark theme with gold accents
Typography: Modern, clean, highly readable
Shapes: Rounded corners on cards and containers
Animation: Smooth, subtle, cinematic transitions
Accessibility: WCAG AA compliant
Platform: Squarespace Code Block compatible
```

---

## Component Generation Prompts

### General Component Prompt Template
```
Create a [COMPONENT_NAME] for the North Star Design System with the following characteristics:

Design Style:
- Premium and minimal aesthetic
- Cinematic feel with smooth animations
- Dark background (#0a0a0a or similar)
- Gold accent color (#D4AF37 or similar) for CTAs and highlights
- Rounded corners (8-16px border-radius)
- Subtle shadows for depth

Technical Requirements:
- Semantic HTML5
- Modern CSS (flexbox/grid)
- Vanilla JavaScript (no dependencies)
- Fully responsive (mobile-first)
- WCAG AA accessible
- Works in Squarespace Code Blocks
- 60fps animations

Component Specifics:
[Add specific requirements for the component]

Please provide:
1. HTML structure
2. CSS styles
3. JavaScript (if needed)
4. Usage documentation
```

---

## Specific Component Prompts

### Hero Section Prompt
```
Create a full-screen cinematic hero section for the North Star Design System:

Visual Design:
- Full viewport height (100vh)
- Dark gradient background (deep black to dark gray)
- Large, bold headline with premium typography
- Subtle gold accent on key words or underlines
- Smooth fade-in animation on load
- Optional: Subtle particle effect or animated gradient

Content:
- Main headline (H1)
- Supporting subtext
- Primary CTA button (gold)
- Secondary CTA button (outline)
- Optional: Background video or image with overlay

Interactions:
- Smooth scroll indicator
- Parallax effect on scroll (subtle)
- Button hover animations
- Responsive text sizing

Technical:
- Mobile-first responsive
- Optimized for performance
- Accessible keyboard navigation
```

### Card Component Prompt
```
Create a feature card component for the North Star Design System:

Visual Design:
- Dark background (#1a1a1a)
- Rounded corners (12px)
- Subtle shadow for depth
- Gold accent on hover or for icon
- Clean typography hierarchy

Structure:
- Icon or image at top
- Headline (H3)
- Description text
- Optional: CTA link or button

Interactions:
- Smooth hover effect (lift + glow)
- Fade-in on scroll
- Icon animation on hover

Variants:
- Standard card
- Featured card (gold border)
- Image card (with background image)

Technical:
- CSS Grid or Flexbox layout
- Responsive (stack on mobile)
- Accessible focus states
```

### Button Component Prompt
```
Create button components for the North Star Design System:

Primary Button:
- Gold background (#D4AF37)
- Dark text for contrast
- Rounded corners (8px)
- Smooth hover effect (darken + scale)
- Active state feedback
- Disabled state (reduced opacity)

Secondary Button:
- Transparent background
- Gold border (2px)
- Gold text
- Hover: Fill with gold
- Smooth transition

Icon Button:
- Circular or square
- Icon only
- Tooltip on hover
- Accessible label

Technical:
- Consistent padding and sizing
- Focus visible for keyboard users
- Ripple effect on click (optional)
- Loading state option
```

### Navigation Prompt
```
Create a header navigation for the North Star Design System:

Desktop Navigation:
- Fixed or sticky header
- Dark background with subtle transparency
- Logo on left
- Navigation links center or right
- Gold underline on active/hover
- Smooth transitions

Mobile Navigation:
- Hamburger menu icon
- Slide-in or full-screen menu
- Smooth open/close animation
- Touch-friendly targets (44px min)
- Close on link click

Features:
- Scroll-triggered background opacity
- Active page indicator
- Dropdown menus (if needed)
- Search integration (optional)

Technical:
- Accessible keyboard navigation
- ARIA labels for screen readers
- Smooth animations (respect reduced motion)
```

---

## Content Generation Prompts

### Headline Writing Prompt
```
Write headlines for the North Star Design System that are:
- Bold and confident
- Clear and concise
- Premium but not pretentious
- Action-oriented
- Aligned with innovation and transformation themes

Examples:
- "Navigate Change with Confidence"
- "Intelligence That Drives Impact"
- "Your North Star for Innovation"
```

### Microcopy Prompt
```
Write UI microcopy (buttons, labels, tooltips) that is:
- Clear and direct
- Friendly but professional
- Action-oriented
- Accessible (avoid jargon)
- Concise (2-4 words for buttons)

Examples:
- Button: "Get Started" not "Click Here"
- Tooltip: "View project details"
- Label: "Your email address"
```

---

## Image Generation Prompts (Midjourney/DALL-E)

### Hero Background Image
```
Cinematic abstract background, dark theme, deep blacks and grays, subtle gold light rays, minimal geometric shapes, premium feel, high contrast, 4K resolution, wide aspect ratio 16:9, professional photography style
```

### Icon Set
```
Minimalist line icons, gold color (#D4AF37), dark background, clean geometric shapes, consistent stroke width, premium feel, modern style, set of [NUMBER] icons for [TOPIC]
```

### Illustration Style
```
Abstract geometric illustration, dark background, gold accents, minimal shapes, premium aesthetic, cinematic lighting, subtle gradients, modern and sophisticated
```

---

## Animation Prompts

### Scroll Animation Prompt
```
Create scroll-triggered animations for the North Star Design System:

Effects:
- Fade in from bottom
- Slide in from sides
- Scale up subtly
- Stagger animation for groups

Timing:
- Duration: 0.6-0.8 seconds
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Stagger delay: 0.1s between items

Technical:
- Use Intersection Observer API
- Respect prefers-reduced-motion
- GPU-accelerated (transform, opacity)
- Trigger once or repeat
```

### Hover Animation Prompt
```
Create hover animations for interactive elements:

Effects:
- Subtle scale (1.02-1.05)
- Glow effect (gold shadow)
- Color transition
- Icon movement

Timing:
- Duration: 0.3 seconds
- Easing: ease-out
- Smooth return to default

Technical:
- CSS transitions
- No layout shift
- Performant (transform only)
```

---

## Accessibility Prompts

### Accessibility Audit Prompt
```
Audit this component for WCAG AA compliance:

Check:
- Color contrast ratios (4.5:1 for text, 3:1 for UI)
- Keyboard navigation (tab order, focus visible)
- Screen reader compatibility (ARIA labels, semantic HTML)
- Touch target sizes (44x44px minimum)
- Motion preferences (prefers-reduced-motion)
- Form labels and error messages
- Alt text for images

Provide:
- Issues found
- Recommendations
- Code fixes
```

---

## Testing Prompts

### Responsive Testing Prompt
```
Test this component at these breakpoints:
- Mobile: 320px, 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1440px, 1920px

Verify:
- Layout doesn't break
- Text remains readable
- Touch targets are adequate
- Images scale properly
- Animations perform smoothly
```

### Performance Testing Prompt
```
Optimize this component for performance:

Check:
- CSS efficiency (avoid expensive selectors)
- JavaScript performance (debounce, throttle)
- Animation performance (60fps)
- Image optimization
- Code minification
- Lazy loading opportunities

Target:
- Lighthouse score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
```

---

## Integration Prompts

### Squarespace Integration Prompt
```
Adapt this component for Squarespace Code Block:

Requirements:
- Self-contained HTML/CSS/JS
- No external dependencies
- Namespace CSS classes (ns-)
- Avoid conflicts with Squarespace styles
- Responsive within Squarespace grid
- Works with Squarespace's jQuery

Provide:
- Complete code block
- Installation instructions
- Customization guide
```

---

## Version Control

**Last Updated**: Initial creation  
**Version**: 0.1.0  
**Status**: Template prompts created

---

## Usage Notes

1. **Customize**: Adapt these prompts for specific needs
2. **Iterate**: Refine outputs with follow-up prompts
3. **Test**: Always test AI-generated code before deploying
4. **Document**: Keep track of successful prompts
5. **Update**: Refine prompts based on results

---

## Future Additions

TODO: Add prompts for:
- Form components
- Data visualization
- Complex interactions
- Email templates
- Social media graphics
- Print materials
- Video content guidelines
