# [Component Name] - North Star Design System

> **Template Instructions:** Replace all bracketed placeholders with actual content. Delete this instruction block when creating a real component.

## Overview

**Purpose:** [One sentence describing what this component does]

**Problem Solved:** [What user need or design challenge does this address?]

**Status:** [Draft | Review | Approved | Stable | Deprecated]

**Version:** 1.0.0

**Last Updated:** [Date]

---

## When to Use

Use [Component Name] when:
- [Specific use case 1]
- [Specific use case 2]
- [Specific use case 3]

## When NOT to Use

Avoid [Component Name] when:
- [Anti-pattern 1 - explain why and suggest alternative]
- [Anti-pattern 2 - explain why and suggest alternative]
- [Anti-pattern 3 - explain why and suggest alternative]

---

## Variants

### [Variant Name 1]
**Purpose:** [Why this variant exists]  
**Usage:** [When to use this variant]  
**Example:** See `demo.html` section [X]

### [Variant Name 2]
**Purpose:** [Why this variant exists]  
**Usage:** [When to use this variant]  
**Example:** See `demo.html` section [X]

---

## States

Document all interactive states:

- **Default:** [Description]
- **Hover:** [Description of hover behavior]
- **Focus:** [Description of focus state - must be keyboard accessible]
- **Active/Pressed:** [Description]
- **Disabled:** [Description - explain visual treatment]
- **Loading:** [If applicable]
- **Error:** [If applicable]
- **Success:** [If applicable]

---

## Responsive Behavior

### Mobile (320px - 767px)
- [Specific behavior changes]
- [Layout adjustments]
- [Touch target considerations - minimum 44x44px]

### Tablet (768px - 1023px)
- [Specific behavior changes]
- [Layout adjustments]

### Desktop (1024px+)
- [Default behavior]
- [Hover states available]

---

## Accessibility

### WCAG Compliance
- **Level:** AA (minimum)
- **Contrast Ratios:** [List all text/background combinations with ratios]
- **Focus Indicators:** [Describe visible focus states]

### Keyboard Navigation
- **Tab:** [Behavior]
- **Enter/Space:** [Behavior]
- **Arrow Keys:** [If applicable]
- **Escape:** [If applicable]

### Screen Readers
- **ARIA Roles:** [List all ARIA roles used]
- **ARIA Labels:** [List all aria-label, aria-labelledby, aria-describedby]
- **Live Regions:** [If applicable]
- **Announcements:** [What gets announced and when]

### Motion Preferences
- **Reduced Motion:** [How component behaves with prefers-reduced-motion]
- **Animations Disabled:** [What remains, what's removed]

---

## Design Tokens Used

### Colors
```css
--ns-color-[token-name]: [value] /* [Usage in component] */
--ns-color-[token-name]: [value] /* [Usage in component] */
```

### Typography
```css
--ns-font-[token-name]: [value] /* [Usage in component] */
--ns-font-size-[token-name]: [value] /* [Usage in component] */
```

### Spacing
```css
--ns-space-[token-name]: [value] /* [Usage in component] */
```

### Shadows
```css
--ns-shadow-[token-name]: [value] /* [Usage in component] */
```

### Motion
```css
--ns-duration-[token-name]: [value] /* [Usage in component] */
--ns-ease-[token-name]: [value] /* [Usage in component] */
```

**Token Compliance:** [X]% (Goal: 100% - no hardcoded values)

---

## Dependencies

### CSS Dependencies
- `css/colors.css` - Required
- `css/typography.css` - Required
- `css/spacing.css` - Required
- `css/shadows.css` - [Required/Optional]
- `css/animations.css` - [Required/Optional]

### JavaScript Dependencies
- [None | List any required libraries or modules]
- [Vanilla JS preferred - explain if external library needed]

### Component Dependencies
- [List any other NSDS components this depends on]

---

## Browser Support

| Browser | Version | Status | Notes |
|---------|---------|--------|-------|
| Chrome | Latest 2 | ✅ Supported | [Any specific notes] |
| Firefox | Latest 2 | ✅ Supported | [Any specific notes] |
| Safari | Latest 2 | ✅ Supported | [Any specific notes] |
| Edge | Latest 2 | ✅ Supported | [Any specific notes] |
| Mobile Safari | iOS 14+ | ✅ Supported | [Any specific notes] |
| Chrome Mobile | Latest | ✅ Supported | [Any specific notes] |

**IE11:** ❌ Not Supported (Explain if needed)

---

## Usage Examples

### Basic Usage

```html
<!-- Copy-paste ready example -->
<div class="ns-[component-name]">
  <!-- Component markup -->
</div>
```

### With Variant

```html
<!-- Example with variant class -->
<div class="ns-[component-name] ns-[component-name]--[variant]">
  <!-- Component markup -->
</div>
```

### With JavaScript

```javascript
// Example of JavaScript initialization if needed
const component = new NS.ComponentName({
  // Configuration options
});
```

---

## Squarespace Integration

### Code Block Setup

1. Add CSS to **Design > Custom CSS** or link to hosted file
2. Add HTML to **Code Block** in desired location
3. [Any specific Squarespace considerations]

### Known Squarespace Issues
- [Issue 1 and workaround]
- [Issue 2 and workaround]

---

## Performance

### Metrics
- **First Paint Impact:** [Measurement]
- **JavaScript Size:** [KB if applicable]
- **CSS Size:** [KB]
- **Render Time:** [Measurement]

### Optimization Notes
- [Any performance considerations]
- [Lazy loading recommendations]
- [Critical CSS suggestions]

---

## Known Limitations

1. **[Limitation 1]**
   - **Impact:** [Who/what is affected]
   - **Workaround:** [If available]
   - **Planned Fix:** [If applicable]

2. **[Limitation 2]**
   - **Impact:** [Who/what is affected]
   - **Workaround:** [If available]
   - **Planned Fix:** [If applicable]

---

## Future Enhancements

### Planned Features
- [ ] [Enhancement 1 - brief description]
- [ ] [Enhancement 2 - brief description]
- [ ] [Enhancement 3 - brief description]

### Under Consideration
- [Feature idea 1]
- [Feature idea 2]

---

## Design Philosophy Alignment

### Premium ⭐
[How this component embodies premium quality]

### Calm 🧘
[How this component creates calm experiences]

### Cinematic 🎬
[How this component uses cinematic principles]

### Intelligent 🧠
[How this component demonstrates intelligent design]

### Human ❤️
[How this component is human-centered]

### Exploratory 🔭
[How this component encourages exploration]

### Timeless ⏳
[How this component will age well]

---

## Related Components

- **[Component Name]** - [Relationship/when to use instead]
- **[Component Name]** - [Relationship/when to use instead]

---

## Changelog

See `changelog.md` for detailed version history.

### Latest Changes (v1.0.0)
- Initial release
- [Key feature 1]
- [Key feature 2]

---

## Contributing

See component governance in `/docs/component-lifecycle.md`

**Component Owner:** [Name/Team]  
**Last Review:** [Date]  
**Next Review:** [Date]

---

## Resources

- **Demo:** `demo.html`
- **Accessibility:** `accessibility.md`
- **Design Tokens:** `tokens.md`
- **Test Plan:** `test-plan.md`
- **Changelog:** `changelog.md`

---

**North Star Design System** | [Component Status: [Status]] | Version 1.0.0
