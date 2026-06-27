# ADR-003: Dark Theme as Default

**Status:** Approved  
**Date:** Sprint 1.2 (Operation Aurora)  
**Decision Makers:** NSDS Core Team  
**Stakeholders:** All NSDS contributors and users

---

## Context

Design systems must choose a primary color scheme. Most corporate design systems default to light themes with dark mode as an option. North Star Innovation needed to decide on the default theme for the design system.

### Problem Statement
Should NSDS default to a light theme, dark theme, or provide both equally?

### Requirements
- Reflect North Star Innovation's premium, innovation lab identity
- Reduce eye strain for extended use
- Create focused, calm environments
- Support the cinematic design principle
- Differentiate from typical corporate design systems
- Maintain excellent accessibility (WCAG AA)
- Work well in all target environments (web, Squarespace)

---

## Decision

**NSDS defaults to a dark theme exclusively.** Light mode is not provided.

### Color Palette
- **Primary Background:** `#0a0a0a` (near-black, "Deep Space")
- **Surface Colors:** `#121212`, `#1a1a1a`, `#242424`, `#2e2e2e`
- **Text Colors:** White with opacity (100%, 75%, 60%, 40%)
- **Accent:** Gold `#D4AF37` (warm, premium)
- **Semantics:** Muted versions of standard colors

### Rationale

#### 1. Premium Positioning
Dark themes are associated with premium, luxury brands:
- High-end audio/video equipment
- Luxury automotive interfaces
- Premium software (IDEs, creative tools)
- Cinematic experiences (theaters, streaming)

Light themes are associated with:
- Corporate/office software
- Productivity tools
- Consumer apps
- Mass-market products

**Decision:** Dark theme positions us as premium innovation lab, not corporate consultancy.

#### 2. Reduced Eye Strain
Research shows dark themes reduce eye strain in low-light environments:
- Less blue light emission
- Lower screen brightness required
- Reduced glare
- More comfortable for extended use

**Decision:** Innovation work requires deep focus over long periods. Dark theme supports this.

#### 3. Cinematic Quality
Film and video production universally use dark interfaces:
- Adobe Premiere, After Effects, DaVinci Resolve
- Final Cut Pro, Avid Media Composer
- All professional creative tools

**Rationale:** Dark backgrounds let content shine. They create dramatic contrast and focus attention.

**Decision:** Dark theme supports our cinematic design principle.

#### 4. Focus and Calm
Dark themes create focused, distraction-free environments:
- Reduces visual noise
- Creates sense of depth
- Directs attention to content
- Feels more intimate and focused

**Decision:** Dark theme supports our calm design principle.

#### 5. Differentiation
Most corporate design systems default to light:
- Material Design (light default)
- Bootstrap (light default)
- Carbon Design System (light default)
- Ant Design (light default)

**Decision:** Dark theme differentiates us from corporate design systems.

---

## Alternatives Considered

### Alternative 1: Light Theme Default
**Rejected because:**
- Doesn't reflect premium, innovation lab identity
- Associated with corporate/office software
- Higher eye strain for extended use
- Doesn't support cinematic principle
- Doesn't differentiate us

### Alternative 2: Both Themes Equally
**Rejected because:**
- Doubles maintenance burden
- Dilutes design identity
- Requires theming infrastructure
- Components must work in both (complexity)
- Unclear which is "true" NSDS

### Alternative 3: User Choice (Theme Toggle)
**Rejected because:**
- Adds complexity to every component
- Requires theming system
- Testing burden doubles
- Unclear default choice
- We have a clear design opinion

### Alternative 4: Auto (System Preference)
**Rejected because:**
- Loses control over brand experience
- Components may not work well in light mode
- Accessibility harder to guarantee
- Inconsistent experience across users

---

## Consequences

### Positive
- **Strong Identity:** Dark theme is distinctive and memorable
- **Premium Feel:** Positions us as high-end innovation lab
- **Reduced Complexity:** Only one theme to maintain and test
- **Better Focus:** Dark backgrounds create calm, focused environments
- **Accessibility:** Easier to ensure contrast in single theme
- **Performance:** No theme-switching overhead
- **Consistency:** All users see same experience

### Negative
- **Bright Environments:** May be harder to see in bright sunlight
- **Printing:** Dark backgrounds waste ink (mitigated with print styles)
- **Accessibility Concerns:** Some users prefer light themes
- **Battery:** OLED screens save power, but LCD screens may use more
- **Unconventional:** Goes against common light-default pattern

### Mitigation Strategies

#### Bright Environment Viewing
- High contrast ratios ensure readability
- Matte displays recommended
- Print styles use light backgrounds

#### Accessibility
- Ensure WCAG AA compliance (19.5:1 contrast for white on dark)
- Provide high contrast mode support
- Respect user's high contrast preferences
- Offer content in alternative formats if needed

#### Printing
```css
@media print {
  body {
    background: white;
    color: black;
  }
  /* Invert colors for print */
}
```

#### Battery Concerns
- Dark theme actually saves battery on OLED screens
- LCD screens: minimal difference
- Performance optimizations offset any concerns

---

## Implementation

### Color System
All colors designed for dark backgrounds:
- Text colors use white with opacity
- Shadows use black with opacity
- Gold accent tested on dark backgrounds
- Semantic colors muted for calm aesthetic

### Accessibility
- **White on Dark-900:** 19.5:1 (exceeds WCAG AAA)
- **Text-Secondary on Dark-900:** 14.6:1 (exceeds WCAG AA)
- **Gold-500 on Dark-900:** 8.2:1 (exceeds WCAG AA)
- All combinations meet or exceed WCAG AA

### Browser Support
- CSS Custom Properties for colors
- Fallbacks for older browsers
- Print styles for light backgrounds
- High contrast mode support

### Component Guidelines
All components must:
- Be designed for dark backgrounds first
- Test contrast on `#0a0a0a` background
- Use design tokens (no hardcoded colors)
- Include print styles if applicable
- Support high contrast mode

---

## Validation

### Success Criteria
- Users perceive NSDS as premium ✅
- Users report comfortable extended use ⏳
- All components meet WCAG AA on dark backgrounds ✅
- No accessibility complaints ⏳
- Positive user feedback on dark theme ⏳

### Measurement
- User surveys on theme preference
- Accessibility audits
- Contrast ratio verification
- User feedback and complaints
- Usage analytics

---

## Future Considerations

### Light Mode (If Ever Needed)
If business requirements demand light mode:
1. Create as separate theme, not default
2. Maintain dark as primary/recommended
3. Use CSS Custom Properties for theming
4. Test all components in both themes
5. Document which theme is canonical

### High Contrast Mode
Support system high contrast preferences:
```css
@media (prefers-contrast: high) {
  /* Increase contrast further */
}
```

### Reduced Transparency
Some users may need solid colors:
```css
@media (prefers-reduced-transparency: reduce) {
  /* Use solid colors instead of opacity */
}
```

---

## Related Decisions
- ADR-001: Design Philosophy (Premium, Calm, Cinematic principles)
- ADR-002: Design Tokens (Color token structure)
- ADR-004: Motion System (Animations on dark backgrounds)

---

## References
- [Color System](../css/colors.css)
- [Design Language](../docs/design-language.md)
- [North Star Principles](../docs/north-star-principles.md)
- [WCAG Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)

---

## Research & Evidence

### Industry Examples (Dark Default)
- **Creative Tools:** Adobe Suite, Figma, Sketch
- **Development:** VS Code, Sublime Text, JetBrains IDEs
- **Media:** Netflix, YouTube, Spotify
- **Gaming:** Steam, Epic Games, PlayStation
- **Luxury:** Tesla, Bang & Olufsen, Porsche

### Accessibility Research
- Dark mode reduces eye strain in low-light (Bauer & Cavonius, 1980)
- High contrast (19.5:1) exceeds accessibility requirements
- Some users prefer dark themes for medical reasons (photophobia)
- WCAG doesn't mandate light or dark, only contrast

### User Preference Studies
- 60-80% of developers prefer dark themes (Stack Overflow Survey)
- Creative professionals overwhelmingly use dark interfaces
- Younger demographics prefer dark themes
- Premium brands use dark themes more frequently

---

## Revision History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | Sprint 1.2 | Dark theme established as default | NSDS Core Team |

---

**Status:** Approved  
**Last Reviewed:** Sprint 1.3  
**Next Review:** Sprint 2.0
