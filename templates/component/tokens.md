# Design Tokens - [Component Name]

## Overview

This document lists all design tokens used in the [Component Name] component. Using design tokens ensures consistency, maintainability, and adherence to the North Star Design System.

**Token Compliance:** [X]% (Goal: 100%)  
**Hardcoded Values:** [X] (Goal: 0)  
**Last Reviewed:** [Date]

---

## Token Usage Summary

| Category | Tokens Used | Hardcoded Values | Compliance |
|----------|-------------|------------------|------------|
| Colors | [X] | [X] | [X]% |
| Typography | [X] | [X] | [X]% |
| Spacing | [X] | [X] | [X]% |
| Shadows | [X] | [X] | [X]% |
| Motion | [X] | [X] | [X]% |
| **Total** | **[X]** | **[X]** | **[X]%** |

---

## Color Tokens

### Background Colors
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-color-dark-900` | #0a0a0a | Main background (if component uses full background) |
| `--ns-color-dark-800` | #121212 | Elevated surfaces |
| `--ns-color-dark-700` | #1a1a1a | Component background, card surface |
| `--ns-color-dark-600` | #242424 | Hover states, interactive backgrounds |
| `--ns-color-dark-500` | #2e2e2e | Borders, dividers |

**Example:**
```css
.ns-[component-name] {
  background-color: var(--ns-color-dark-700);
}
```

### Text Colors
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-color-text-primary` | rgba(255,255,255,1) | Headings, primary text (.ns-[component-name]__title) |
| `--ns-color-text-secondary` | rgba(255,255,255,0.75) | Body text, descriptions (.ns-[component-name]__description) |
| `--ns-color-text-tertiary` | rgba(255,255,255,0.6) | Captions, metadata, labels |
| `--ns-color-text-quaternary` | rgba(255,255,255,0.4) | Disabled text, placeholders |

**Example:**
```css
.ns-[component-name]__title {
  color: var(--ns-color-text-primary);
}
```

### Accent Colors (Gold)
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-color-gold-500` | #D4AF37 | Primary accent, CTAs, focus states |
| `--ns-color-gold-400` | #E0C050 | Hover states on gold elements |
| `--ns-color-gold-600` | #B89B2F | Active/pressed states |
| `--ns-color-gold-300` | #EDD680 | Subtle highlights |
| `--ns-color-gold-700` | #9A8227 | Deep accents, shadows |

**Example:**
```css
.ns-[component-name]__action {
  background-color: var(--ns-color-gold-500);
}

.ns-[component-name]__action:hover {
  background-color: var(--ns-color-gold-400);
}
```

### Semantic Colors
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-color-success` | #10b981 | Success states, confirmations |
| `--ns-color-warning` | #f59e0b | Warning states, cautions |
| `--ns-color-error` | #ef4444 | Error states, validation failures |
| `--ns-color-info` | #3b82f6 | Informational states |

**Example:**
```css
.ns-[component-name].is-error {
  border-color: var(--ns-color-error);
}
```

### Border Colors
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-color-border-subtle` | rgba(255,255,255,0.08) | Very subtle dividers |
| `--ns-color-border-default` | rgba(255,255,255,0.12) | Standard borders |
| `--ns-color-border-emphasis` | rgba(255,255,255,0.18) | Emphasized borders |

**Example:**
```css
.ns-[component-name] {
  border: 1px solid var(--ns-color-border-default);
}
```

---

## Typography Tokens

### Font Families
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-font-primary` | System font stack | All text in component |
| `--ns-font-mono` | Monospace stack | Code snippets (if applicable) |

**Example:**
```css
.ns-[component-name] {
  font-family: var(--ns-font-primary);
}
```

### Font Sizes
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-font-size-xs` | 0.75rem (12px) | Fine print, metadata |
| `--ns-font-size-sm` | 0.875rem (14px) | Small text, captions |
| `--ns-font-size-md` | 1rem (16px) | Body text, default |
| `--ns-font-size-lg` | 1.125rem (18px) | Large body text |
| `--ns-font-size-xl` | 1.25rem (20px) | Small headings |
| `--ns-font-size-2xl` | 1.5rem (24px) | H3, medium headings |
| `--ns-font-size-3xl` | 1.875rem (30px) | H2, large headings |
| `--ns-font-size-4xl` | 2.25rem (36px) | H1, primary headings |

**Example:**
```css
.ns-[component-name]__title {
  font-size: var(--ns-font-size-xl);
}

.ns-[component-name]__description {
  font-size: var(--ns-font-size-sm);
}
```

### Font Weights
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-font-weight-light` | 300 | Large display text (rare) |
| `--ns-font-weight-normal` | 400 | Body text |
| `--ns-font-weight-medium` | 500 | Labels, subtle emphasis |
| `--ns-font-weight-semibold` | 600 | Headings, buttons |
| `--ns-font-weight-bold` | 700 | Strong emphasis |

**Example:**
```css
.ns-[component-name]__title {
  font-weight: var(--ns-font-weight-semibold);
}
```

### Line Heights
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-line-height-none` | 1 | Large display text |
| `--ns-line-height-tight` | 1.25 | Headings |
| `--ns-line-height-snug` | 1.375 | Subheadings |
| `--ns-line-height-normal` | 1.5 | Body text |
| `--ns-line-height-relaxed` | 1.625 | Comfortable reading |
| `--ns-line-height-loose` | 2 | Maximum spacing |

**Example:**
```css
.ns-[component-name]__title {
  line-height: var(--ns-line-height-tight);
}

.ns-[component-name]__description {
  line-height: var(--ns-line-height-normal);
}
```

### Letter Spacing
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-letter-spacing-tighter` | -0.05em | Large headings |
| `--ns-letter-spacing-tight` | -0.025em | Headings |
| `--ns-letter-spacing-normal` | 0 | Body text |
| `--ns-letter-spacing-wide` | 0.025em | Slight spacing |
| `--ns-letter-spacing-wider` | 0.05em | Labels, small caps |
| `--ns-letter-spacing-widest` | 0.1em | Maximum spacing |

**Example:**
```css
.ns-[component-name]__title {
  letter-spacing: var(--ns-letter-spacing-tight);
}
```

---

## Spacing Tokens

### Spacing Scale
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-space-xs` | 8px | Tight spacing, icon gaps |
| `--ns-space-sm` | 16px | Small padding, compact spacing |
| `--ns-space-md` | 24px | Standard padding, element spacing |
| `--ns-space-lg` | 32px | Large padding, section spacing |
| `--ns-space-xl` | 48px | Extra large spacing |
| `--ns-space-2xl` | 64px | Section dividers |
| `--ns-space-3xl` | 96px | Major section spacing |

**Example:**
```css
.ns-[component-name] {
  padding: var(--ns-space-md);
}

.ns-[component-name]__header {
  margin-bottom: var(--ns-space-md);
}

.ns-[component-name]__title {
  margin-bottom: var(--ns-space-xs);
}
```

### Component-Specific Spacing
If component defines custom spacing tokens:

| Token | Value | Usage |
|-------|-------|-------|
| `--ns-[component]-gap` | [value] | [Usage] |
| `--ns-[component]-padding` | [value] | [Usage] |

---

## Shadow Tokens

### Elevation Shadows
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-shadow-sm` | Subtle shadow | Minimal elevation |
| `--ns-shadow-md` | Medium shadow | Default card state |
| `--ns-shadow-lg` | Large shadow | Hover state, elevated cards |
| `--ns-shadow-xl` | Extra large shadow | Featured elements |
| `--ns-shadow-2xl` | Maximum shadow | Modals, critical elements |

**Example:**
```css
.ns-[component-name] {
  box-shadow: var(--ns-shadow-md);
}

.ns-[component-name]:hover {
  box-shadow: var(--ns-shadow-lg);
}
```

### Special Shadows
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-shadow-gold-glow` | Gold glow effect | Premium accents |
| `--ns-shadow-focus` | Focus ring | Keyboard focus indicator |
| `--ns-shadow-inner` | Inner shadow | Inset effects |

**Example:**
```css
.ns-[component-name]:focus-visible {
  box-shadow: var(--ns-shadow-focus);
}
```

---

## Motion Tokens

### Duration
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-duration-instant` | 100ms | Instant feedback |
| `--ns-duration-fast` | 200ms | Quick transitions |
| `--ns-duration-normal` | 300ms | Standard transitions |
| `--ns-duration-moderate` | 400ms | Moderate transitions |
| `--ns-duration-slow` | 600ms | Slow transitions |
| `--ns-duration-slower` | 800ms | Very slow transitions |

**Example:**
```css
.ns-[component-name] {
  transition: transform var(--ns-duration-normal) var(--ns-ease-smooth);
}

.ns-[component-name]__action:hover {
  transition: background-color var(--ns-duration-fast) var(--ns-ease-smooth);
}
```

### Easing Functions
| Token | Value | Usage in Component |
|-------|-------|-------------------|
| `--ns-ease-smooth` | cubic-bezier(0.4, 0, 0.2, 1) | General purpose |
| `--ns-ease-out` | cubic-bezier(0, 0, 0.2, 1) | Entrances |
| `--ns-ease-in` | cubic-bezier(0.4, 0, 1, 1) | Exits |
| `--ns-ease-in-out` | cubic-bezier(0.4, 0, 0.6, 1) | Continuous motion |
| `--ns-ease-cinematic` | cubic-bezier(0.83, 0, 0.17, 1) | Dramatic effects |
| `--ns-ease-out-back` | cubic-bezier(0.34, 1.56, 0.64, 1) | Subtle bounce |

**Example:**
```css
.ns-[component-name]:hover {
  transition: 
    box-shadow var(--ns-duration-normal) var(--ns-ease-smooth),
    transform var(--ns-duration-normal) var(--ns-ease-out);
}
```

---

## Hardcoded Values

### Acceptable Hardcoded Values
Some values may be hardcoded if they are component-specific and don't belong in the global design system:

| Property | Value | Justification |
|----------|-------|---------------|
| `border-radius` | 16px | Component-specific, not a global token yet |
| [Add more] | | |

### Values That Should Be Tokenized
List any hardcoded values that should become tokens:

| Current Value | Suggested Token | Priority |
|---------------|----------------|----------|
| [Value] | `--ns-[token-name]` | [High/Medium/Low] |

---

## Token Compliance Report

### Compliance by Category
- **Colors:** [X]% compliant
- **Typography:** [X]% compliant
- **Spacing:** [X]% compliant
- **Shadows:** [X]% compliant
- **Motion:** [X]% compliant

### Action Items
- [ ] Replace hardcoded color `[value]` with `[token]`
- [ ] Replace hardcoded spacing `[value]` with `[token]`
- [ ] Propose new token `[name]` for `[use case]`
- [ ] Remove magic number `[value]` from `[property]`

---

## Token Dependencies

### Required Token Files
This component requires the following CSS files to be loaded:

```html
<link rel="stylesheet" href="css/colors.css">
<link rel="stylesheet" href="css/typography.css">
<link rel="stylesheet" href="css/spacing.css">
<link rel="stylesheet" href="css/shadows.css">
<link rel="stylesheet" href="css/animations.css">
```

### Load Order
Tokens must be loaded before component CSS:
1. `colors.css`
2. `typography.css`
3. `spacing.css`
4. `shadows.css`
5. `animations.css`
6. `component.css` ← Component styles

---

## Future Token Needs

### Proposed New Tokens
Document tokens that should be added to the design system:

| Proposed Token | Value | Use Case | Priority |
|----------------|-------|----------|----------|
| `--ns-[name]` | [value] | [Use case] | [High/Medium/Low] |

---

## References

- [Color System](../../css/colors.css)
- [Typography System](../../css/typography.css)
- [Spacing System](../../css/spacing.css)
- [Shadow System](../../css/shadows.css)
- [Motion System](../../css/animations.css)
- [Design Language](../../docs/design-language.md)

---

**Last Updated:** [Date]  
**Document Version:** 1.0.0  
**Component Version:** 1.0.0
