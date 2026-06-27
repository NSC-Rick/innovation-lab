# Component Lifecycle Management

## Overview

This document defines the lifecycle stages for North Star Design System components, including entrance criteria, exit criteria, and responsibilities at each stage.

**Purpose:** Ensure components progress through a structured development process with clear quality gates.

**Scope:** All NSDS components, from initial concept to deprecation.

---

## Lifecycle Stages

```
Draft → Review → Approved → Stable → Deprecated → Archived
```

### Stage Progression
- Components move forward through stages as they meet criteria
- Components can move backward if issues are discovered
- Each stage has specific entrance and exit criteria
- Each stage has defined responsibilities and deliverables

---

## Stage 1: Draft

**Status Badge:** `🟡 Draft`

### Purpose
Experimental development phase where component is being built and iterated.

### Entrance Criteria
- [ ] Component concept approved by design system lead
- [ ] Use case documented
- [ ] Initial design sketches or wireframes created
- [ ] Component name assigned (following naming conventions)
- [ ] Component folder created from template

### Characteristics
- **Stability:** Unstable - breaking changes expected
- **Documentation:** Minimal - work in progress
- **Testing:** Basic functional testing only
- **Usage:** Internal development only, not for production
- **Versioning:** 0.x.x versions

### Required Deliverables
- [ ] Basic HTML structure
- [ ] Basic CSS styles (may use hardcoded values temporarily)
- [ ] Basic JavaScript (if needed)
- [ ] README with purpose and basic usage
- [ ] Demo page showing basic functionality

### Responsibilities
- **Component Author:** Build component, iterate on design
- **Design System Lead:** Provide guidance, review direction
- **Team:** Provide feedback on demos

### Exit Criteria
To move to **Review**:
- [ ] All required deliverables complete
- [ ] Component is functionally complete
- [ ] Basic accessibility implemented
- [ ] Ready for formal review
- [ ] Author requests review

### Timeline
- **Target Duration:** 1-4 weeks
- **Maximum Duration:** 8 weeks (or component is archived)

---

## Stage 2: Review

**Status Badge:** `🟠 Review`

### Purpose
Formal review phase where component is evaluated against NSDS standards.

### Entrance Criteria
- [ ] All Draft exit criteria met
- [ ] Component author requests review
- [ ] Review scheduled with design system team

### Characteristics
- **Stability:** Stabilizing - minor changes expected
- **Documentation:** Complete but may need refinement
- **Testing:** Comprehensive testing in progress
- **Usage:** Internal testing only, not for production
- **Versioning:** 0.x.x versions

### Required Deliverables
- [ ] Complete HTML with semantic structure and ARIA
- [ ] Complete CSS using design tokens (≥95% compliance)
- [ ] Complete JavaScript with error handling
- [ ] Complete README with all sections
- [ ] Complete accessibility.md
- [ ] Complete tokens.md
- [ ] Complete test-plan.md
- [ ] Complete changelog.md
- [ ] Functional demo.html
- [ ] All variants implemented
- [ ] All states implemented
- [ ] Responsive design implemented
- [ ] Browser testing completed
- [ ] Accessibility testing completed

### Review Process
1. **Self-Review:** Author completes component checklist
2. **Peer Review:** At least one peer reviews code and documentation
3. **Accessibility Review:** Accessibility specialist reviews compliance
4. **Design Review:** Design system lead reviews alignment with principles
5. **Technical Review:** Technical lead reviews code quality and performance

### Review Checklist
- [ ] Component checklist score ≥ 90/100
- [ ] Design token compliance ≥ 95%
- [ ] WCAG AA compliance verified
- [ ] All browsers tested
- [ ] Performance benchmarks met
- [ ] Documentation complete
- [ ] Code quality standards met
- [ ] Design philosophy alignment verified

### Responsibilities
- **Component Author:** Address review feedback, make revisions
- **Peer Reviewers:** Review code, documentation, functionality
- **Accessibility Specialist:** Verify WCAG compliance
- **Design System Lead:** Ensure alignment with NSDS principles
- **Technical Lead:** Verify code quality and performance

### Exit Criteria
To move to **Approved**:
- [ ] All review feedback addressed
- [ ] All reviewers approve
- [ ] Component checklist score ≥ 90/100
- [ ] No blocking issues remain
- [ ] Design system lead approves

To return to **Draft**:
- [ ] Major issues discovered requiring significant rework
- [ ] Component concept needs revision
- [ ] Author requests more time

### Timeline
- **Target Duration:** 1-2 weeks
- **Maximum Duration:** 4 weeks (then returns to Draft or is archived)

---

## Stage 3: Approved

**Status Badge:** `🟢 Approved`

### Purpose
Component is approved for use but not yet battle-tested in production.

### Entrance Criteria
- [ ] All Review exit criteria met
- [ ] Design system lead approval
- [ ] All reviewers sign off
- [ ] Version 1.0.0-rc.1 (release candidate) assigned

### Characteristics
- **Stability:** Stable - no breaking changes without major version
- **Documentation:** Complete and polished
- **Testing:** Fully tested and verified
- **Usage:** Approved for production use (with caution)
- **Versioning:** 1.0.0-rc.x versions

### Required Deliverables
- [ ] All Review deliverables finalized
- [ ] Release notes prepared
- [ ] Migration guide (if replacing existing component)
- [ ] Usage examples for common scenarios
- [ ] Integration examples with other components

### Responsibilities
- **Component Author:** Monitor usage, address issues
- **Design System Team:** Promote component, gather feedback
- **Users:** Test in real projects, report issues

### Activities
- Component added to component library documentation
- Demo deployed to design system site
- Team notified of new component
- Usage examples shared
- Early adopters encouraged to test

### Exit Criteria
To move to **Stable**:
- [ ] Used in at least 2 production projects
- [ ] No critical issues reported
- [ ] Positive feedback from users
- [ ] At least 30 days in Approved status
- [ ] Version 1.0.0 ready for release

To return to **Review**:
- [ ] Critical issues discovered
- [ ] Significant changes needed
- [ ] Accessibility issues found

### Timeline
- **Minimum Duration:** 30 days
- **Target Duration:** 30-90 days
- **Maximum Duration:** 180 days (then reviewed for Stable or Deprecated)

---

## Stage 4: Stable

**Status Badge:** `✅ Stable`

### Purpose
Production-ready component with proven track record.

### Entrance Criteria
- [ ] All Approved exit criteria met
- [ ] Battle-tested in production
- [ ] No critical issues
- [ ] Version 1.0.0 released

### Characteristics
- **Stability:** Highly stable - breaking changes only in major versions
- **Documentation:** Complete, accurate, maintained
- **Testing:** Comprehensive, automated where possible
- **Usage:** Recommended for all production use
- **Versioning:** Semantic versioning (1.x.x, 2.x.x, etc.)

### Maintenance Requirements
- [ ] Quarterly review of component
- [ ] Annual accessibility audit
- [ ] Browser compatibility testing with major browser releases
- [ ] Performance monitoring
- [ ] Issue tracking and resolution
- [ ] Documentation updates as needed

### Responsibilities
- **Component Owner:** Maintain component, address issues, plan enhancements
- **Design System Team:** Support users, monitor usage, gather feedback
- **Users:** Report issues, request features, contribute improvements

### Version Management
- **Patch (1.0.x):** Bug fixes, documentation updates, performance improvements
- **Minor (1.x.0):** New features, new variants, backward-compatible changes
- **Major (x.0.0):** Breaking changes, significant redesigns

### Exit Criteria
To move to **Deprecated**:
- [ ] Component is being replaced by better alternative
- [ ] Component no longer aligns with design system direction
- [ ] Component has critical unfixable issues
- [ ] Usage has dropped significantly
- [ ] Deprecation approved by design system lead

### Timeline
- **Duration:** Indefinite (as long as component is useful and maintained)
- **Review Cadence:** Quarterly

---

## Stage 5: Deprecated

**Status Badge:** `⚠️ Deprecated`

### Purpose
Component is no longer recommended but still supported for migration period.

### Entrance Criteria
- [ ] Deprecation decision approved by design system lead
- [ ] Replacement component available (if applicable)
- [ ] Migration guide prepared
- [ ] Deprecation timeline established

### Characteristics
- **Stability:** Frozen - no new features, only critical bug fixes
- **Documentation:** Marked as deprecated with migration guide
- **Testing:** Minimal - only critical issues addressed
- **Usage:** Discouraged - migration recommended
- **Versioning:** Final version marked as deprecated

### Required Actions
- [ ] Add deprecation notice to README
- [ ] Add deprecation notice to demo page
- [ ] Update component library documentation
- [ ] Create migration guide
- [ ] Notify all known users
- [ ] Set end-of-life date (minimum 6 months)

### Deprecation Notice Template
```markdown
## ⚠️ DEPRECATED

This component is deprecated and will be removed in [Version/Date].

**Reason:** [Why component is deprecated]

**Replacement:** [Link to replacement component]

**Migration Guide:** [Link to migration guide]

**Support Timeline:**
- Now - [Date]: Full support, critical bug fixes only
- [Date] - [Date]: Limited support, security fixes only
- After [Date]: No support, component archived
```

### Responsibilities
- **Component Owner:** Provide migration support, fix critical bugs
- **Design System Team:** Communicate deprecation, assist with migration
- **Users:** Plan migration, update projects

### Exit Criteria
To move to **Archived**:
- [ ] End-of-life date reached
- [ ] All known users have migrated (or been notified)
- [ ] No critical issues remain
- [ ] Final version released
- [ ] Archival approved

### Timeline
- **Minimum Duration:** 6 months
- **Typical Duration:** 6-12 months
- **Maximum Duration:** 24 months

---

## Stage 6: Archived

**Status Badge:** `📦 Archived`

### Purpose
Component is no longer supported or maintained.

### Entrance Criteria
- [ ] All Deprecated exit criteria met
- [ ] End-of-life date reached
- [ ] Archival approved by design system lead

### Characteristics
- **Stability:** Frozen - no changes
- **Documentation:** Archived, read-only
- **Testing:** None
- **Usage:** Not supported - use at own risk
- **Versioning:** Final version locked

### Archival Process
- [ ] Remove from component library
- [ ] Move documentation to archive folder
- [ ] Add archived notice to all files
- [ ] Remove from active demos
- [ ] Update component index
- [ ] Preserve code in archive branch
- [ ] Document archival in changelog

### Archived Notice Template
```markdown
## 📦 ARCHIVED

This component was archived on [Date] and is no longer maintained.

**Reason:** [Why component was archived]

**Replacement:** [Link to replacement if available]

**Last Version:** [Version number]

**Archive Location:** [Link to archived code]

This component is preserved for historical reference only.
```

### Responsibilities
- **Design System Team:** Maintain archive, redirect users to alternatives
- **Users:** Migrate to supported alternatives

### Resurrection
Archived components can be resurrected if:
- [ ] Significant user demand
- [ ] No suitable alternative exists
- [ ] Component can be updated to current standards
- [ ] Owner willing to maintain
- [ ] Design system lead approves

Resurrected components start at **Draft** stage.

---

## Lifecycle Management

### Component Registry
Maintain a registry of all components with:
- Component name
- Current stage
- Version
- Owner
- Last review date
- Next review date
- Status notes

### Review Schedule
- **Draft:** As needed
- **Review:** Continuous until approved
- **Approved:** Monthly check-in
- **Stable:** Quarterly review
- **Deprecated:** Monthly until archived
- **Archived:** Annual audit

### Metrics
Track for each component:
- Time in each stage
- Number of issues reported
- Number of users
- Usage frequency
- Satisfaction score
- Accessibility score
- Performance score

### Reporting
- Monthly component status report
- Quarterly component health review
- Annual design system audit

---

## Governance

### Decision Authority
- **Component Author:** Day-to-day decisions, minor changes
- **Design System Lead:** Stage transitions, deprecations, major changes
- **Design System Team:** Collective decisions on direction and standards

### Escalation Path
1. Component Author
2. Design System Lead
3. Design System Team
4. Technical Leadership

### Change Management
- **Minor changes:** Component author approval
- **Major changes:** Design system lead approval
- **Breaking changes:** Design system team approval
- **Deprecation:** Design system lead approval
- **Archival:** Design system lead approval

---

## Best Practices

### For Component Authors
- Start with clear use case
- Use component template
- Follow naming conventions
- Communicate progress
- Request reviews early
- Address feedback promptly
- Document decisions
- Test thoroughly

### For Reviewers
- Review promptly (within 1 week)
- Provide constructive feedback
- Focus on standards compliance
- Suggest improvements
- Approve when ready
- Document concerns

### For Users
- Use Stable components for production
- Test Approved components in development
- Report issues promptly
- Provide feedback
- Contribute improvements
- Plan for deprecations

---

## Templates and Tools

### Status Badge Usage
Add to README.md:
```markdown
**Status:** 🟡 Draft | 🟠 Review | 🟢 Approved | ✅ Stable | ⚠️ Deprecated | 📦 Archived
```

### Version Badge Usage
Add to README.md:
```markdown
**Version:** 1.0.0
```

### Lifecycle Checklist
Use component checklist at each stage transition.

---

## Resources

- [Component Template](/templates/component/)
- [Component Standard](component-standard.md)
- [Component Checklist](component-checklist.md)
- [Component Scorecard](component-scorecard.md)
- [Naming Conventions](naming-conventions.md)

---

## Revision History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | Sprint 1.3 | Initial lifecycle framework | NSDS Core Team |

---

**Version:** 1.0.0  
**Last Updated:** Sprint 1.3  
**Owner:** NSDS Core Team  
**Status:** Approved
