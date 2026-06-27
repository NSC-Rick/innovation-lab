# Component Scorecard

## Overview

This scorecard provides a quantitative evaluation framework for North Star Design System components. It assigns numerical scores across key quality dimensions to ensure consistent standards.

**Purpose:** Objectively measure component quality and readiness for release.

**Minimum Score for Stable:** 90/100

**Usage:** Complete this scorecard during component review and quarterly audits.

---

## Scoring Summary

| Category | Weight | Max Points | Score | Weighted Score |
|----------|--------|------------|-------|----------------|
| **1. Accessibility** | 25% | 100 | __ | __ |
| **2. Documentation** | 15% | 100 | __ | __ |
| **3. Maintainability** | 10% | 100 | __ | __ |
| **4. Token Usage** | 15% | 100 | __ | __ |
| **5. Performance** | 10% | 100 | __ | __ |
| **6. Responsiveness** | 10% | 100 | __ | __ |
| **7. Visual Consistency** | 15% | 100 | __ | __ |
| **TOTAL** | **100%** | | | **__/100** |

---

## 1. Accessibility (25 points)

**Weight:** 25% (highest priority)

### 1.1 WCAG Compliance (10 points)
- [ ] **10 pts:** WCAG AA fully compliant, all criteria met
- [ ] **7 pts:** WCAG AA mostly compliant, minor issues documented
- [ ] **5 pts:** WCAG AA partially compliant, major issues documented
- [ ] **0 pts:** WCAG AA not compliant

**Score:** __/10

### 1.2 Keyboard Navigation (5 points)
- [ ] **5 pts:** All functionality keyboard accessible, logical tab order, no traps
- [ ] **3 pts:** Mostly keyboard accessible, minor issues
- [ ] **1 pt:** Partially keyboard accessible, major issues
- [ ] **0 pts:** Not keyboard accessible

**Score:** __/5

### 1.3 Screen Reader Support (5 points)
- [ ] **5 pts:** Fully tested with 3+ screen readers, all content accessible
- [ ] **3 pts:** Tested with 1-2 screen readers, mostly accessible
- [ ] **1 pt:** Basic ARIA, not tested
- [ ] **0 pts:** No screen reader support

**Score:** __/5

### 1.4 Focus Indicators (2 points)
- [ ] **2 pts:** Visible focus indicators, 3:1 contrast, all interactive elements
- [ ] **1 pt:** Focus indicators present but insufficient contrast
- [ ] **0 pts:** No visible focus indicators

**Score:** __/2

### 1.5 Reduced Motion (3 points)
- [ ] **3 pts:** Fully supports prefers-reduced-motion, essential motion preserved
- [ ] **2 pts:** Partially supports reduced motion
- [ ] **0 pts:** No reduced motion support

**Score:** __/3

**Accessibility Total:** __/25

---

## 2. Documentation (15 points)

**Weight:** 15%

### 2.1 README Completeness (5 points)
- [ ] **5 pts:** All required sections complete, examples tested, well-written
- [ ] **3 pts:** Most sections complete, minor gaps
- [ ] **1 pt:** Basic documentation, major gaps
- [ ] **0 pts:** Minimal or no documentation

**Score:** __/5

### 2.2 Accessibility Documentation (3 points)
- [ ] **3 pts:** Complete accessibility.md, testing documented, issues noted
- [ ] **2 pts:** Basic accessibility documentation
- [ ] **1 pt:** Minimal accessibility notes
- [ ] **0 pts:** No accessibility documentation

**Score:** __/3

### 2.3 Design Token Documentation (3 points)
- [ ] **3 pts:** Complete tokens.md, all tokens documented, compliance calculated
- [ ] **2 pts:** Most tokens documented
- [ ] **1 pt:** Basic token list
- [ ] **0 pts:** No token documentation

**Score:** __/3

### 2.4 Test Plan (2 points)
- [ ] **2 pts:** Complete test-plan.md, test cases defined, results logged
- [ ] **1 pt:** Basic test plan
- [ ] **0 pts:** No test plan

**Score:** __/2

### 2.5 Demo Quality (2 points)
- [ ] **2 pts:** Comprehensive demo, all variants shown, interactive, polished
- [ ] **1 pt:** Basic demo, limited examples
- [ ] **0 pts:** No demo or broken demo

**Score:** __/2

**Documentation Total:** __/15

---

## 3. Maintainability (10 points)

**Weight:** 10%

### 3.1 Code Quality (4 points)
- [ ] **4 pts:** Clean, readable, well-organized, follows conventions
- [ ] **3 pts:** Good code quality, minor issues
- [ ] **2 pts:** Acceptable code, some issues
- [ ] **0 pts:** Poor code quality

**Score:** __/4

### 3.2 Code Comments (2 points)
- [ ] **2 pts:** Well-commented, explains WHY, not just WHAT
- [ ] **1 pt:** Some comments, mostly WHAT
- [ ] **0 pts:** No comments or excessive comments

**Score:** __/2

### 3.3 Naming Conventions (2 points)
- [ ] **2 pts:** Follows NSDS naming conventions consistently
- [ ] **1 pt:** Mostly follows conventions, minor deviations
- [ ] **0 pts:** Inconsistent or unclear naming

**Score:** __/2

### 3.4 Modularity (2 points)
- [ ] **2 pts:** Well-structured, reusable, minimal dependencies
- [ ] **1 pt:** Somewhat modular
- [ ] **0 pts:** Monolithic or tightly coupled

**Score:** __/2

**Maintainability Total:** __/10

---

## 4. Token Usage (15 points)

**Weight:** 15%

### 4.1 Color Token Compliance (4 points)
- [ ] **4 pts:** 100% color tokens, no hardcoded colors
- [ ] **3 pts:** ≥95% color tokens
- [ ] **2 pts:** ≥80% color tokens
- [ ] **1 pt:** ≥50% color tokens
- [ ] **0 pts:** <50% color tokens

**Score:** __/4

### 4.2 Typography Token Compliance (3 points)
- [ ] **3 pts:** 100% typography tokens
- [ ] **2 pts:** ≥90% typography tokens
- [ ] **1 pt:** ≥70% typography tokens
- [ ] **0 pts:** <70% typography tokens

**Score:** __/3

### 4.3 Spacing Token Compliance (3 points)
- [ ] **3 pts:** 100% spacing tokens
- [ ] **2 pts:** ≥90% spacing tokens
- [ ] **1 pt:** ≥70% spacing tokens
- [ ] **0 pts:** <70% spacing tokens

**Score:** __/3

### 4.4 Shadow Token Compliance (2 points)
- [ ] **2 pts:** 100% shadow tokens
- [ ] **1 pt:** ≥80% shadow tokens
- [ ] **0 pts:** <80% shadow tokens

**Score:** __/2

### 4.5 Motion Token Compliance (2 points)
- [ ] **2 pts:** 100% motion tokens
- [ ] **1 pt:** ≥80% motion tokens
- [ ] **0 pts:** <80% motion tokens

**Score:** __/2

### 4.6 Hardcoded Values Justification (1 point)
- [ ] **1 pt:** All hardcoded values justified in tokens.md
- [ ] **0 pts:** Hardcoded values not justified

**Score:** __/1

**Token Usage Total:** __/15

---

## 5. Performance (10 points)

**Weight:** 10%

### 5.1 Load Performance (3 points)
- [ ] **3 pts:** Loads in <1s, no blocking resources, optimized
- [ ] **2 pts:** Loads in 1-2s, mostly optimized
- [ ] **1 pt:** Loads in 2-3s, needs optimization
- [ ] **0 pts:** Loads in >3s or has blocking issues

**Score:** __/3

### 5.2 Animation Performance (3 points)
- [ ] **3 pts:** Consistent 60fps, GPU-accelerated, no jank
- [ ] **2 pts:** Mostly 60fps, minor jank
- [ ] **1 pt:** Frequent jank, performance issues
- [ ] **0 pts:** Severe performance problems

**Score:** __/3

### 5.3 Memory Management (2 points)
- [ ] **2 pts:** No memory leaks, proper cleanup, tested
- [ ] **1 pt:** Potential minor leaks
- [ ] **0 pts:** Memory leaks present

**Score:** __/2

### 5.4 File Size (2 points)
- [ ] **2 pts:** CSS <10KB, JS <15KB (unminified)
- [ ] **1 pt:** CSS 10-20KB, JS 15-30KB
- [ ] **0 pts:** Exceeds size targets

**Score:** __/2

**Performance Total:** __/10

---

## 6. Responsiveness (10 points)

**Weight:** 10%

### 6.1 Mobile Support (4 points)
- [ ] **4 pts:** Fully functional 320px+, tested on devices, touch targets ≥44px
- [ ] **3 pts:** Works at 375px+, mostly functional
- [ ] **2 pts:** Works at 480px+, limited functionality
- [ ] **0 pts:** Not mobile-friendly

**Score:** __/4

### 6.2 Tablet Support (2 points)
- [ ] **2 pts:** Optimized for tablet, tested on devices
- [ ] **1 pt:** Works on tablet, not optimized
- [ ] **0 pts:** Broken on tablet

**Score:** __/2

### 6.3 Desktop Support (2 points)
- [ ] **2 pts:** Optimized for desktop, tested at multiple widths
- [ ] **1 pt:** Works on desktop, not optimized
- [ ] **0 pts:** Issues on desktop

**Score:** __/2

### 6.4 Reflow (2 points)
- [ ] **2 pts:** Content reflows to 320px, no horizontal scroll, 200% zoom works
- [ ] **1 pt:** Reflows with minor issues
- [ ] **0 pts:** Does not reflow properly

**Score:** __/2

**Responsiveness Total:** __/10

---

## 7. Visual Consistency (15 points)

**Weight:** 15%

### 7.1 Design Philosophy Alignment (5 points)
- [ ] **5 pts:** Embodies all 7 principles (premium, calm, cinematic, intelligent, human, exploratory, timeless)
- [ ] **4 pts:** Embodies 5-6 principles
- [ ] **3 pts:** Embodies 3-4 principles
- [ ] **2 pts:** Embodies 1-2 principles
- [ ] **0 pts:** Does not align with principles

**Score:** __/5

### 7.2 Visual Polish (3 points)
- [ ] **3 pts:** Highly polished, attention to detail, premium feel
- [ ] **2 pts:** Good polish, minor rough edges
- [ ] **1 pt:** Acceptable, needs refinement
- [ ] **0 pts:** Rough, unpolished

**Score:** __/3

### 7.3 Consistency with Other Components (3 points)
- [ ] **3 pts:** Perfectly consistent with existing components
- [ ] **2 pts:** Mostly consistent, minor deviations
- [ ] **1 pt:** Some inconsistencies
- [ ] **0 pts:** Inconsistent with design system

**Score:** __/3

### 7.4 Spacing & Rhythm (2 points)
- [ ] **2 pts:** Perfect spacing, visual rhythm, follows 8px grid
- [ ] **1 pt:** Good spacing, minor issues
- [ ] **0 pts:** Poor spacing or rhythm

**Score:** __/2

### 7.5 Typography Hierarchy (2 points)
- [ ] **2 pts:** Clear hierarchy, proper scale, excellent readability
- [ ] **1 pt:** Adequate hierarchy, readable
- [ ] **0 pts:** Poor hierarchy or readability

**Score:** __/2

**Visual Consistency Total:** __/15

---

## Final Calculation

### Category Scores
1. Accessibility: __/25 × 25% = __
2. Documentation: __/15 × 15% = __
3. Maintainability: __/10 × 10% = __
4. Token Usage: __/15 × 15% = __
5. Performance: __/10 × 10% = __
6. Responsiveness: __/10 × 10% = __
7. Visual Consistency: __/15 × 15% = __

### **Total Score: __/100**

---

## Score Interpretation

### 90-100: Excellent ✅
**Status:** Ready for Stable  
**Action:** Approve for release  
**Notes:** Meets or exceeds all standards

### 80-89: Good 🟢
**Status:** Ready for Approved (with minor improvements)  
**Action:** Address minor issues, then approve  
**Notes:** Solid component, minor refinements needed

### 70-79: Acceptable 🟡
**Status:** Needs improvement  
**Action:** Address issues, re-score  
**Notes:** Functional but needs work in key areas

### 60-69: Poor 🟠
**Status:** Significant issues  
**Action:** Major revisions required  
**Notes:** Not ready for release, return to Draft

### Below 60: Failing ❌
**Status:** Not acceptable  
**Action:** Complete redesign or abandon  
**Notes:** Does not meet minimum standards

---

## Action Items

Based on score, identify specific improvements:

### High Priority (Required for Stable)
- [ ] [Action item based on low scores]
- [ ] [Action item based on low scores]
- [ ] [Action item based on low scores]

### Medium Priority (Recommended)
- [ ] [Improvement opportunity]
- [ ] [Improvement opportunity]

### Low Priority (Nice to have)
- [ ] [Enhancement idea]
- [ ] [Enhancement idea]

---

## Scoring History

Track scores over time:

| Date | Version | Total Score | Accessibility | Documentation | Maintainability | Tokens | Performance | Responsive | Visual | Status |
|------|---------|-------------|---------------|---------------|-----------------|--------|-------------|------------|--------|--------|
| [Date] | [Ver] | __/100 | __/25 | __/15 | __/10 | __/15 | __/10 | __/10 | __/15 | [Status] |

---

## Reviewer Information

**Component Name:** [Component Name]  
**Component Version:** [Version]  
**Reviewer:** [Name]  
**Review Date:** [Date]  
**Review Type:** [Initial / Quarterly / Pre-Release]

**Overall Assessment:**
[Brief summary of component strengths and weaknesses]

**Recommendation:**
- [ ] Approve for Stable
- [ ] Approve for Approved (with conditions)
- [ ] Return to Review (minor issues)
- [ ] Return to Draft (major issues)
- [ ] Reject (not viable)

**Conditions (if applicable):**
1. [Condition for approval]
2. [Condition for approval]

**Signature:** ________________  
**Date:** ________________

---

## Benchmark Scores

### Polaris Card (Reference Component)
- **Total:** 95/100
- Accessibility: 24/25
- Documentation: 14/15
- Maintainability: 9/10
- Token Usage: 15/15
- Performance: 10/10
- Responsiveness: 10/10
- Visual Consistency: 13/15

**Notes:** Polaris Card serves as the quality benchmark for all NSDS components.

---

## Continuous Improvement

### Quarterly Review
All Stable components should be re-scored quarterly to:
- Ensure continued compliance
- Identify improvement opportunities
- Track quality trends
- Update for new standards

### Annual Audit
Comprehensive annual review including:
- Full accessibility audit
- Browser compatibility retest
- Performance benchmarking
- Documentation review
- Design alignment check

---

## Resources

- [Component Checklist](component-checklist.md)
- [Component Standard](component-standard.md)
- [Component Lifecycle](component-lifecycle.md)
- [Naming Conventions](naming-conventions.md)
- [Design Language](design-language.md)
- [North Star Principles](north-star-principles.md)

---

**Version:** 1.0.0  
**Last Updated:** Sprint 1.3  
**Owner:** NSDS Core Team  
**Status:** Approved
