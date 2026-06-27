# ADR-002: Design Tokens Over Hardcoded Values

**Status:** Approved  
**Date:** Sprint 1.2 (Operation Aurora)  
**Decision Makers:** NSDS Core Team  
**Stakeholders:** All NSDS contributors and users

---

## Context

Design systems require consistent visual properties (colors, spacing, typography, etc.) across all components. Without a systematic approach, components use hardcoded values leading to inconsistency, difficult maintenance, and inability to theme or scale.

### Problem Statement
How do we ensure visual consistency across 100+ components while maintaining flexibility for future changes, theming, and platform variations?

### Requirements
- Centralized source of truth for all design values
- Easy to update globally
- Self-documenting (names explain purpose)
- Scalable to many components
- Support for theming (if needed in future)
- Performance-friendly
- Works in Squarespace and all target platforms

---

## Decision

We use **CSS Custom Properties (CSS Variables)** as design tokens for all visual properties.

### Token Structure
```css
--ns-[category]-[property]-[variant]
```

### Token Categories
1. **Colors:** `--ns-color-*`
2. **Typography:** `--ns-font-*`, `--ns-font-size-*`, `--ns-font-weight-*`
3. **Spacing:** `--ns-space-*`
4. **Shadows:** `--ns-shadow-*`
5. **Motion:** `--ns-duration-*`, `--ns-ease-*`

### Token Compliance Target
**95% minimum** - Components must use tokens for 95%+ of visual properties.

### Hardcoded Values Policy
Hardcoded values are permitted only when:
- No appropriate token exists
- Value is truly component-specific
- Justified in component's `tokens.md`
- Proposed as new token for design system

---

## Rationale

### Why CSS Custom Properties?
1. **Native CSS:** No build step required, works everywhere
2. **Runtime Theming:** Can be changed dynamically with JavaScript
3. **Cascade Support:** Inherit and override naturally
4. **Browser Support:** Excellent (all modern browsers)
5. **Performance:** No runtime cost, compiled by browser
6. **DevTools:** Inspectable and debuggable

### Why Not Sass Variables?
- Require build step
- Not runtime-changeable
- Less flexible for theming
- Additional tooling complexity

### Why Not JavaScript Objects?
- Requires JavaScript for styling
- Performance overhead
- Doesn't work with pure CSS
- Harder to debug

### Why 95% Compliance (Not 100%)?
- Some component-specific values are legitimate
- Allows flexibility for edge cases
- Prevents token bloat with single-use tokens
- Pragmatic vs. dogmatic approach

---

## Token Philosophy

### Semantic Naming
Tokens describe **purpose**, not **value**.

**Good:**
- `--ns-color-text-primary` (describes purpose)
- `--ns-space-md` (describes relative size)
- `--ns-shadow-lg` (describes elevation)

**Bad:**
- `--ns-color-white-100` (describes value)
- `--ns-space-24px` (describes value)
- `--ns-shadow-0-4-8` (describes value)

### Mathematical Scales
Tokens follow mathematical progressions for visual harmony.

**Typography:** 1.25 ratio (major third)
- 12px, 14px, 16px, 18px, 20px, 24px, 30px, 36px...

**Spacing:** 8px base unit
- 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px...

**Shadows:** Progressive elevation
- sm, md, lg, xl, 2xl (increasing depth)

### Documentation Requirement
Every token must include:
- **Value:** The actual CSS value
- **Purpose:** Why this token exists
- **Usage:** When and how to use it
- **Examples:** Real-world applications

---

## Alternatives Considered

### Alternative 1: Hardcoded Values
**Rejected because:**
- Impossible to maintain consistency across 100+ components
- Global changes require finding/replacing everywhere
- No single source of truth
- Difficult to theme or customize

### Alternative 2: Sass Variables
**Rejected because:**
- Requires build step (complexity)
- Not runtime-changeable (limits theming)
- Doesn't work in Squarespace without preprocessing
- CSS Custom Properties are now standard

### Alternative 3: Tailwind-Style Utility Classes
**Rejected because:**
- Verbose HTML (class bloat)
- Harder to customize per-component
- Doesn't prevent hardcoded values in custom CSS
- We want semantic component classes, not utility soup

### Alternative 4: Design Token Specification (JSON)
**Rejected because:**
- Requires build tooling to convert to CSS
- Adds complexity without clear benefit
- CSS Custom Properties serve our needs
- Can adopt later if multi-platform need arises

---

## Consequences

### Positive
- **Consistency:** All components use same visual language
- **Maintainability:** Update once, apply everywhere
- **Scalability:** Easy to add new components
- **Flexibility:** Can theme or customize without touching components
- **Documentation:** Token names are self-documenting
- **Quality:** Token compliance is measurable (scorecard)
- **Performance:** No runtime cost, native CSS

### Negative
- **Learning Curve:** Contributors must learn token system
- **Verbosity:** `var(--ns-color-gold-500)` vs `#D4AF37`
- **Token Bloat:** Risk of too many single-use tokens
- **Naming Debates:** Requires consensus on token names
- **Refactoring:** Existing components need token migration

### Mitigation Strategies
- **Documentation:** Comprehensive token documentation in `tokens.md` template
- **Tooling:** Editor autocomplete for token names
- **Review:** Token compliance checked in component review
- **Scorecard:** Quantitative measurement of compliance
- **Justification:** Hardcoded values must be justified

---

## Implementation

### Phase 1: Foundation (Sprint 1.2) ✅
- Create token files: `colors.css`, `typography.css`, `spacing.css`, `shadows.css`, `animations.css`
- Document all tokens with purpose and usage
- Establish 95% compliance target
- Create token documentation template

### Phase 2: Component Integration (Sprint 1.3) ✅
- Component template uses tokens exclusively
- Component checklist includes token compliance
- Component scorecard measures token usage (15% weight)
- `tokens.md` required for all components

### Phase 3: Enforcement (Ongoing)
- Code reviews verify token usage
- Automated linting (future enhancement)
- Quarterly audits of token compliance
- Refactor non-compliant components

---

## Token Governance

### Adding New Tokens
1. Identify need (component requires value not in system)
2. Propose token name following conventions
3. Document purpose and usage
4. Get design system lead approval
5. Add to appropriate token file
6. Update documentation
7. Announce to team

### Deprecating Tokens
1. Identify unused or redundant token
2. Find all usages
3. Provide migration path
4. Mark as deprecated (minimum 2 versions)
5. Remove in major version

### Token Ownership
- **Design System Lead:** Final approval on new tokens
- **Core Team:** Propose and review tokens
- **Contributors:** Request tokens, follow standards

---

## Validation

### Success Criteria
- 95%+ token compliance across all Stable components ✅
- Zero hardcoded colors in Stable components ✅
- Token documentation complete ✅
- Contributors can find appropriate tokens easily ⏳
- Global theme changes are trivial ⏳

### Measurement
- Component scorecard token compliance scores
- Automated token usage analysis (future)
- Code review feedback
- Contributor surveys

---

## Related Decisions
- ADR-001: Design Philosophy
- ADR-003: Dark Theme
- ADR-004: Motion System

---

## References
- [Design Tokens Documentation](../css/colors.css)
- [Component Token Template](../templates/component/tokens.md)
- [Component Scorecard](../docs/component-scorecard.md)
- [Naming Conventions](../docs/naming-conventions.md)

---

## Revision History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | Sprint 1.2 | Initial token system established | NSDS Core Team |

---

**Status:** Approved  
**Last Reviewed:** Sprint 1.3  
**Next Review:** Sprint 2.0
