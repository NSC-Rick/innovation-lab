# ADR-004: Cinematic Motion System

**Status:** Approved  
**Date:** Sprint 1.2 (Operation Aurora)  
**Decision Makers:** NSDS Core Team  
**Stakeholders:** All NSDS contributors and users

---

## Context

Motion and animation are critical to user experience. They provide feedback, guide attention, and create delight. However, poorly implemented motion can cause motion sickness, accessibility issues, and performance problems.

### Problem Statement
How do we create a motion system that feels cinematic and premium while remaining accessible, performant, and purposeful?

### Requirements
- Support cinematic design principle
- Remain calm and purposeful (not flashy)
- Achieve 60fps minimum
- Respect user motion preferences
- Work on all target platforms
- Be consistent across components
- Provide clear guidelines for usage

---

## Decision

We implement a **Cinematic Motion System** based on film-inspired easing curves, purposeful timing, and strict performance standards.

### Core Principles

#### 1. Calm Over Flashy
Motion should feel natural, not jarring. Every animation must have a purpose.

#### 2. Purposeful Motion
Animations serve three purposes only:
- **Feedback:** Confirm user actions (hover, click)
- **Guidance:** Direct attention (scroll reveals, transitions)
- **Delight:** Create memorable moments (subtle effects)

#### 3. Performance First
- 60fps minimum (no exceptions)
- GPU-accelerated only (`transform`, `opacity`, `filter`)
- Never animate layout properties (`width`, `height`, `top`, `left`)

#### 4. Accessibility Mandatory
- Respect `prefers-reduced-motion`
- Keep essential feedback, remove decorative motion
- Never rely on motion alone to convey information

#### 5. Cinematic Timing
Use film-inspired easing curves, not linear or robotic motion.

---

## Motion Specifications

### Duration Tokens
```css
--ns-duration-instant: 100ms;   /* Instant feedback */
--ns-duration-fast: 200ms;      /* Quick transitions */
--ns-duration-normal: 300ms;    /* Standard (most common) */
--ns-duration-moderate: 400ms;  /* Cards, modals */
--ns-duration-slow: 600ms;      /* Page transitions */
--ns-duration-slower: 800ms;    /* Dramatic reveals */
```

**Rationale:**
- 300ms is the sweet spot for most UI (feels responsive but not rushed)
- 400ms for larger elements (cards need slightly more time)
- < 100ms feels instant, > 800ms feels sluggish

### Easing Functions

#### Primary: Ease-Out (Most Common)
```css
--ns-ease-out: cubic-bezier(0, 0, 0.2, 1);
```
**Usage:** Entrances, most UI transitions  
**Rationale:** Starts fast (immediate feedback), ends slow (settles naturally)

#### Cinematic
```css
--ns-ease-cinematic: cubic-bezier(0.83, 0, 0.17, 1);
```
**Usage:** Hero sections, dramatic reveals  
**Rationale:** Film-inspired curve, creates emotional impact

#### Smooth (General Purpose)
```css
--ns-ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
```
**Usage:** When unsure, use this  
**Rationale:** Balanced, works for most situations

#### Ease-In (Exits)
```css
--ns-ease-in: cubic-bezier(0.4, 0, 1, 1);
```
**Usage:** Exits, dismissals  
**Rationale:** Starts slow, ends fast (element leaving)

#### Ease-Out-Back (Subtle Bounce)
```css
--ns-ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
```
**Usage:** Playful interactions (use sparingly)  
**Rationale:** Slight overshoot creates delight

---

## Performance Standards

### GPU-Accelerated Properties Only
**Allowed:**
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (blur, etc.)

**Forbidden:**
- `width`, `height` (triggers layout)
- `top`, `left`, `right`, `bottom` (triggers layout)
- `margin`, `padding` (triggers layout)
- `font-size` (triggers layout)

**Rationale:** Layout-triggering properties cause repaints and reflows, killing performance.

### 60fps Requirement
All animations must maintain 60fps (16.67ms per frame).

**Testing:** Chrome DevTools Performance tab  
**Enforcement:** Component review includes performance testing

### Will-Change Optimization
```css
.ns-will-animate {
  will-change: transform, opacity;
}
```
**Usage:** Add before animation, remove after  
**Rationale:** Hints browser to optimize, but don't overuse (memory cost)

---

## Accessibility

### Reduced Motion Support (Mandatory)
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Rationale:**
- Some users experience motion sickness
- Vestibular disorders make motion painful
- Respecting user preferences is non-negotiable

**Implementation:**
- Disable decorative animations
- Keep essential feedback (focus indicators)
- Reduce to near-instant (0.01ms, not 0ms to preserve state changes)

### Never Motion-Only
Information must never be conveyed through motion alone.

**Bad:** Shake animation to indicate error  
**Good:** Shake + red border + error message + ARIA announcement

---

## Animation Types

### Hover Effects
```css
.ns-hover-lift {
  transition: transform var(--ns-duration-normal) var(--ns-ease-out);
}
.ns-hover-lift:hover {
  transform: translateY(-4px);
}
```
**Purpose:** Feedback, indicates interactivity  
**Duration:** 300ms (normal)  
**Easing:** Ease-out

### Scroll Reveals
```css
.ns-scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity var(--ns-duration-moderate) var(--ns-ease-out),
              transform var(--ns-duration-moderate) var(--ns-ease-out);
}
.ns-scroll-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```
**Purpose:** Guidance, creates discovery  
**Duration:** 400ms (moderate)  
**Easing:** Ease-out  
**Trigger:** Intersection Observer

### Loading States
```css
@keyframes ns-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.ns-spinner {
  animation: ns-spin 0.8s linear infinite;
}
```
**Purpose:** Feedback, indicates processing  
**Duration:** 800ms per rotation  
**Easing:** Linear (continuous motion)

---

## Alternatives Considered

### Alternative 1: No Animations
**Rejected because:**
- Doesn't support cinematic principle
- Feels dated and static
- Misses opportunity for feedback and delight
- Modern users expect smooth transitions

### Alternative 2: Spring-Based Physics
**Rejected because:**
- Requires JavaScript library (complexity)
- Harder to control and predict
- Performance overhead
- CSS easing curves sufficient for our needs

### Alternative 3: Aggressive Animations (Flashy)
**Rejected because:**
- Violates calm principle
- Causes motion sickness
- Feels gimmicky, not premium
- Ages poorly

### Alternative 4: Linear Timing
**Rejected because:**
- Feels robotic and unnatural
- Doesn't support cinematic principle
- Less premium feel
- Easing curves are standard practice

---

## Consequences

### Positive
- **Cinematic Feel:** Film-inspired curves create premium experience
- **Performance:** GPU-only animations ensure 60fps
- **Accessibility:** Reduced motion support protects users
- **Consistency:** Design tokens ensure uniform timing
- **Purposeful:** Every animation has documented reason
- **Maintainable:** Clear guidelines prevent animation bloat

### Negative
- **Complexity:** Contributors must understand easing curves
- **Testing:** Performance testing adds review overhead
- **Limitations:** Can't animate all properties
- **Reduced Motion:** Must design for motion-free experience

### Mitigation Strategies
- **Documentation:** Comprehensive motion guidelines
- **Examples:** Reference implementations in components
- **Review:** Performance testing in component checklist
- **Tooling:** DevTools performance profiling
- **Education:** Motion system training for contributors

---

## Implementation

### Phase 1: Foundation (Sprint 1.2) ✅
- Create `animations.css` with duration and easing tokens
- Define keyframe animations
- Document motion principles
- Establish performance standards

### Phase 2: Component Integration (Sprint 1.3) ✅
- Component template includes motion best practices
- Component checklist verifies reduced motion support
- Demo pages show animation examples
- Performance testing in review process

### Phase 3: Continuous Improvement
- Monitor animation performance
- Gather user feedback on motion
- Refine easing curves based on usage
- Add new animations as needed

---

## Usage Guidelines

### When to Animate
✅ **Do Animate:**
- Hover states (feedback)
- Focus states (accessibility)
- Loading states (feedback)
- Scroll reveals (guidance)
- Modal entrances/exits (context)
- State changes (feedback)

❌ **Don't Animate:**
- Static content (no purpose)
- Critical information (accessibility)
- Continuous motion (distraction)
- Layout shifts (performance)

### How to Choose Duration
- **Instant (100ms):** Hover feedback
- **Fast (200ms):** Tooltips, dropdowns
- **Normal (300ms):** Most UI transitions ← **Default choice**
- **Moderate (400ms):** Cards, modals
- **Slow (600ms):** Page transitions
- **Slower (800ms):** Hero reveals

### How to Choose Easing
- **Ease-Out:** Entrances, most UI ← **Default choice**
- **Ease-In:** Exits, dismissals
- **Smooth:** When unsure
- **Cinematic:** Hero sections, dramatic moments
- **Ease-Out-Back:** Playful interactions (rare)

---

## Validation

### Success Criteria
- All animations maintain 60fps ✅
- Reduced motion fully supported ✅
- Users describe motion as "smooth" and "premium" ⏳
- No motion sickness complaints ⏳
- Performance benchmarks met ✅

### Measurement
- Chrome DevTools Performance profiling
- User feedback on motion quality
- Accessibility audits
- Component scorecard performance scores

---

## Related Decisions
- ADR-001: Design Philosophy (Cinematic, Calm principles)
- ADR-002: Design Tokens (Motion token structure)
- ADR-003: Dark Theme (Animations on dark backgrounds)

---

## References
- [Motion System](../css/animations.css)
- [Design Language](../docs/design-language.md)
- [Component Checklist](../docs/component-checklist.md)
- [WCAG Motion Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)
- [Easing Functions](https://easings.net/)

---

## Revision History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | Sprint 1.2 | Cinematic motion system established | NSDS Core Team |

---

**Status:** Approved  
**Last Reviewed:** Sprint 1.3  
**Next Review:** Sprint 2.0
