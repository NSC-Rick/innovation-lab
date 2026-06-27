# Featured Insight Component

**North Star Design System v1.0**

A premium editorial component for introducing articles, white papers, frameworks, research, and knowledge assets throughout the Innovation Laboratory.

---

## Overview

The Featured Insight component is designed to feel like discovering an article in a premium magazine—not a blog post or news feed item. It interrupts the page flow in a beautiful, intentional way, inviting visitors to explore deeper content.

---

## Purpose

- Introduce high-value content (articles, white papers, frameworks, research)
- Create editorial moments within knowledge domain pages
- Drive engagement with deeper insights
- Support future content strategy (articles, videos, podcasts, AI discussions)

---

## Visual Design

**Design Principles:**
- Premium editorial aesthetic
- Cinematic imagery
- Generous whitespace
- Gold accent highlights (#D4AF37)
- Soft elevation on hover
- Elegant interactions

**Layout:**
- 40% image / 60% content (desktop)
- Stacked layout (mobile)
- Minimum height: 400px
- Rounded corners (20px)
- Dark premium background

---

## Component Structure

```html
<div class="ns-featured-insight">
  <div class="ns-featured-insight__container">
    
    <!-- Image Section (40%) -->
    <div class="ns-featured-insight__image-container">
      <img class="ns-featured-insight__image" src="..." alt="...">
      <div class="ns-featured-insight__image-overlay"></div>
    </div>
    
    <!-- Content Section (60%) -->
    <div class="ns-featured-insight__content">
      
      <!-- Header -->
      <div class="ns-featured-insight__header">
        <span class="ns-featured-insight__label">Featured Insight</span>
        <div class="ns-featured-insight__meta">
          <span class="ns-featured-insight__category">Category</span>
          <span class="ns-featured-insight__meta-separator"></span>
          <span class="ns-featured-insight__reading-time">8 minute read</span>
        </div>
      </div>
      
      <!-- Title Section -->
      <h3 class="ns-featured-insight__title">Title</h3>
      <p class="ns-featured-insight__subtitle">Subtitle</p>
      <p class="ns-featured-insight__teaser">Teaser text...</p>
      
      <!-- CTAs -->
      <div class="ns-featured-insight__actions">
        <a href="..." class="ns-featured-insight__cta ns-featured-insight__cta--primary">
          Read the Insight →
        </a>
        <a href="..." class="ns-featured-insight__cta ns-featured-insight__cta--secondary">
          Download White Paper
        </a>
      </div>
      
      <!-- Optional Extended Metadata -->
      <div class="ns-featured-insight__extended-meta">
        <!-- Author, Date, Difficulty, etc. -->
      </div>
      
    </div>
  </div>
</div>
```

---

## Usage

### Basic Implementation

1. Copy the component from `featured-insight.html`
2. Paste into your page between major sections
3. Customize content:
   - Image source and alt text
   - Category label
   - Reading time
   - Title and subtitle
   - Teaser text
   - CTA links and labels

### Placement Guidelines

**Recommended placement:**
- Between framework and tools sections
- After key concepts, before practical applications
- Between major content blocks
- 80px margin above and below

**Example flow:**
```
Hero Section
↓
Framework Explanation
↓
⭐ Featured Insight ⭐
↓
Practical Tools
↓
Related Explorations
```

---

## Customization Points

### Required Fields
- `src` - Image URL (1200x800px recommended)
- `alt` - Image description
- `category` - Content category
- `reading-time` - Estimated reading time
- `title` - Main headline
- `subtitle` - Supporting headline
- `teaser` - Short description (2-3 sentences)
- `cta-primary` - Primary action link
- `cta-secondary` - Secondary action link

### Optional Fields
- `author` - Content author
- `published` - Publication date
- `difficulty` - Content difficulty level
- Additional metadata as needed

---

## Metadata Support

### Current Support
- Category
- Reading time
- Author
- Published date
- Difficulty level

### Future Support (Planned)
- Audio version
- Video version
- PDF download
- AI discussion link
- Related content
- Tags

---

## Responsive Behavior

**Desktop (>968px):**
- Side-by-side layout (40/60 split)
- Image height matches content height
- Horizontal hover lift

**Tablet (768px - 968px):**
- Stacked layout
- Image height: 300px
- Reduced padding

**Mobile (<768px):**
- Stacked layout
- Full-width CTAs
- Compact spacing
- Image height: 300px

---

## Hover Interactions

**Container:**
- Lift: `translateY(-4px)`
- Border glow: Gold accent
- Shadow: `0 16px 48px rgba(0, 0, 0, 0.4)`

**Image:**
- Zoom: `scale(1.05)`
- Smooth transition (400ms)

**Primary CTA:**
- Slide right: `translateX(4px)`
- Arrow animation
- Background brighten

**Secondary CTA:**
- Border glow
- Background lighten

---

## Accessibility

### WCAG AA Compliance
- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy (h3)
- ✅ Descriptive alt text required
- ✅ Keyboard navigation support
- ✅ Focus states on CTAs
- ✅ Reduced motion support
- ✅ Color contrast ratios met

### Reduced Motion
All animations disabled when user prefers reduced motion:
```css
@media (prefers-reduced-motion: reduce) {
  /* All transitions set to none */
  /* All transforms disabled on hover */
}
```

### Keyboard Navigation
- Tab through CTAs
- Enter/Space to activate
- Focus indicators visible

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**CSS Features Used:**
- CSS Grid
- CSS Custom Properties (colors)
- CSS Transitions
- CSS Transforms
- Media Queries
- Flexbox

---

## Performance

**Optimization:**
- Lazy loading on images (`loading="lazy"`)
- No external dependencies
- Minimal CSS (self-contained)
- No JavaScript required
- Optimized image sizes (1200x800px recommended)

**Image Guidelines:**
- Format: JPG or WebP
- Dimensions: 1200x800px (3:2 ratio)
- File size: <200KB
- Quality: 80%
- Use Unsplash or similar high-quality sources

---

## Content Guidelines

### Title
- 3-6 words
- Clear and compelling
- Action-oriented when possible
- Example: "Speed to Value"

### Subtitle
- 6-10 words
- Expands on title
- Adds context or benefit
- Example: "Why Innovation Velocity Matters More Than Ever"

### Teaser
- 2-3 sentences
- 40-60 words
- Hook the reader
- Explain value clearly
- Example: "Organizations rarely struggle because they lack ideas. They struggle because value arrives too slowly. Innovation Velocity measures the distance between an idea and measurable impact."

### Category
- Single word or short phrase
- Uppercase
- Matches knowledge domain
- Examples: "Innovation Velocity", "Change Leadership", "Business Competitiveness"

### Reading Time
- Realistic estimate
- Include "minute read"
- Examples: "8 minute read", "12 minute read"

---

## Examples

### Example 1: Innovation Velocity
```html
<div class="ns-featured-insight">
  <div class="ns-featured-insight__container">
    <div class="ns-featured-insight__image-container">
      <img src="velocity-image.jpg" alt="Speed to Value">
      <div class="ns-featured-insight__image-overlay"></div>
    </div>
    <div class="ns-featured-insight__content">
      <div class="ns-featured-insight__header">
        <span class="ns-featured-insight__label">Featured Insight</span>
        <div class="ns-featured-insight__meta">
          <span class="ns-featured-insight__category">Innovation Velocity</span>
          <span class="ns-featured-insight__meta-separator"></span>
          <span class="ns-featured-insight__reading-time">8 minute read</span>
        </div>
      </div>
      <h3 class="ns-featured-insight__title">Speed to Value</h3>
      <p class="ns-featured-insight__subtitle">Why Innovation Velocity Matters More Than Ever</p>
      <p class="ns-featured-insight__teaser">
        Organizations rarely struggle because they lack ideas. They struggle because value arrives too slowly.
      </p>
      <div class="ns-featured-insight__actions">
        <a href="/insights/speed-to-value" class="ns-featured-insight__cta ns-featured-insight__cta--primary">
          Read the Insight →
        </a>
        <a href="/downloads/white-paper" class="ns-featured-insight__cta ns-featured-insight__cta--secondary">
          Download White Paper
        </a>
      </div>
    </div>
  </div>
</div>
```

### Example 2: With Extended Metadata
```html
<!-- Same structure as above, plus: -->
<div class="ns-featured-insight__extended-meta">
  <div class="ns-featured-insight__meta-item">
    <span class="ns-featured-insight__meta-label">Author</span>
    <span class="ns-featured-insight__meta-value">North Star Team</span>
  </div>
  <div class="ns-featured-insight__meta-item">
    <span class="ns-featured-insight__meta-label">Published</span>
    <span class="ns-featured-insight__meta-value">June 2026</span>
  </div>
  <div class="ns-featured-insight__meta-item">
    <span class="ns-featured-insight__meta-label">Difficulty</span>
    <span class="ns-featured-insight__meta-value">Intermediate</span>
  </div>
</div>
```

---

## Integration with Knowledge Domains

### Innovation Velocity
- Insights about speed, momentum, measurement
- Framework deep-dives
- Case studies

### Adoption Engineering
- Change design patterns
- Adoption measurement
- Behavioral insights

### Change Leadership
- Leadership frameworks
- Transformation stories
- Human-centered approaches

### Business Competitiveness with AI
- AI strategy insights
- Competitive advantage frameworks
- Implementation guides

---

## Future Enhancements

**Planned Features:**
- Video thumbnail support
- Audio player integration
- PDF download indicators
- AI discussion links
- Related content suggestions
- Social sharing
- Bookmark functionality
- Progress indicators for long reads

---

## Testing Checklist

- [ ] Image loads correctly
- [ ] Alt text is descriptive
- [ ] All links are functional
- [ ] Hover states work on all interactive elements
- [ ] Responsive layout works on mobile
- [ ] Keyboard navigation functions
- [ ] Reduced motion preference respected
- [ ] Color contrast meets WCAG AA
- [ ] Content is clear and compelling
- [ ] CTAs are action-oriented

---

## Files

- `featured-insight.html` - Production component
- `demo-featured-insight.html` - Standalone demo with examples
- `README-featured-insight.md` - This documentation
- `ACCESSIBILITY-featured-insight.md` - Accessibility documentation

---

## Support

For questions or issues with the Featured Insight component, refer to the North Star Design System documentation or contact the design system team.

**Version:** 1.0  
**Last Updated:** June 2026  
**Status:** Production Ready
