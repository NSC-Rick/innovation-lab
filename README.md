# North Star Design System (NSDS)

> A premium, minimal, and cinematic design system for North Star Innovation digital experiences.

---

## 🌟 Overview

The **North Star Design System** is an enterprise-grade, reusable UI component library and design language created to power the entire North Star Innovation ecosystem. This is **not a website**—it's a comprehensive design system that ensures consistency, quality, and efficiency across all digital products.

### Target Applications
- North Star Innovation Website
- Community Intelligence Platform
- Financial Modeler
- Change Navigator
- Future AI Applications

---

## 🎨 Design Principles

### Premium
High-quality materials, refined typography, and meticulous attention to detail create a sophisticated user experience.

### Minimal
Clean, uncluttered interfaces with purposeful use of white space and focus on essential elements.

### Cinematic
Immersive visual experiences with smooth animations, dramatic contrast, and storytelling through design.

### Accessible
WCAG AA compliant, keyboard navigable, screen reader friendly, and respectful of user preferences.

---

## 🎯 Key Features

- **Dark Theme**: Rich, deep backgrounds with high contrast
- **Gold Accents**: Premium gold color (#D4AF37) for emphasis and CTAs
- **Rounded Cards**: Soft, approachable corners (8-16px radius)
- **Smooth Animations**: Cinematic transitions at 60fps
- **Fully Responsive**: Mobile-first, works across all devices
- **Reusable Components**: Modular, composable UI elements
- **Squarespace Compatible**: Works seamlessly in Code Blocks
- **Zero Dependencies**: Vanilla HTML, CSS, and JavaScript

---

## 📁 Project Structure

```
NorthStar-Design-System/
│
├── assets/                 # Static assets
│   ├── images/            # Image files
│   ├── icons/             # Icon files
│   └── fonts/             # Custom fonts
│
├── components/            # Reusable UI components
│   ├── hero/             # Hero section components
│   ├── cards/            # Card components
│   ├── buttons/          # Button components
│   ├── navigation/       # Navigation components
│   ├── layouts/          # Layout components
│   ├── callouts/         # Callout components
│   └── sections/         # Section components
│
├── css/                   # Stylesheets
│   ├── northstar.css     # Main stylesheet
│   ├── typography.css    # Typography system
│   ├── colors.css        # Color palette
│   └── animations.css    # Animation library
│
├── js/                    # JavaScript
│   └── main.js           # Main JavaScript file
│
├── examples/              # Example implementations
│
├── docs/                  # Documentation
│   ├── design-language.md    # Design principles and guidelines
│   ├── component-library.md  # Component catalog
│   └── roadmap.md            # Development roadmap
│
├── prompts/               # AI generation prompts
│   └── ui-prompts.md     # Prompts for AI tools
│
├── index.html             # Design system landing page
└── README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Code editor (VS Code recommended)
- Basic knowledge of HTML, CSS, and JavaScript

### Installation

1. **Clone or download** this repository
2. **Open** `index.html` in your browser to view the design system landing page
3. **Explore** the documentation in the `/docs` folder
4. **Review** the component catalog in `/docs/component-library.md`
5. **Check** the roadmap in `/docs/roadmap.md`

### Usage

This design system is currently in the **Foundation Phase**. Components will be built in subsequent phases.

To use the design system once components are built:

```html
<!-- Include the stylesheets -->
<link rel="stylesheet" href="path/to/css/northstar.css">
<link rel="stylesheet" href="path/to/css/colors.css">
<link rel="stylesheet" href="path/to/css/typography.css">
<link rel="stylesheet" href="path/to/css/animations.css">

<!-- Include the JavaScript -->
<script src="path/to/js/main.js"></script>

<!-- Use components with ns- prefix -->
<button class="ns-button ns-button--primary">Click Me</button>
```

---

## 📖 Documentation

### Core Documentation
- **[Design Language](docs/design-language.md)**: Visual and experiential principles
- **[Component Library](docs/component-library.md)**: Complete component catalog
- **[Roadmap](docs/roadmap.md)**: Development phases and timeline

### Additional Resources
- **[UI Prompts](prompts/ui-prompts.md)**: AI prompts for component generation

---

## 🛠️ Development Roadmap

### ✅ Phase 0: Foundation (Complete)
- [x] Project structure established
- [x] Documentation framework created
- [x] Design principles defined
- [x] Starter files with comprehensive comments

### 📋 Phase 1: Design Language Definition (Next)
- [ ] Define complete color palette
- [ ] Select and implement typography system
- [ ] Create spacing and layout system
- [ ] Define animation library
- [ ] Establish accessibility standards

### 🔮 Future Phases
- Phase 2: Core Components
- Phase 3: Advanced Components
- Phase 4: Integration & Testing
- Phase 5: Documentation & Examples
- Phase 6: Deployment & Adoption

[View complete roadmap →](docs/roadmap.md)

---

## 🎨 Design Language

### Color Palette
- **Primary**: Dark backgrounds (#0a0a0a, #1a1a1a)
- **Accent**: Gold (#D4AF37)
- **Neutral**: Grays for text and borders
- **Semantic**: Success, warning, error, info colors

### Typography
- **Primary Font**: TBD (Premium, modern)
- **Secondary Font**: TBD (Readable, clean)
- **Type Scale**: H1-H6, body, captions

### Spacing
- **Scale**: 4px, 8px, 16px, 24px, 32px, 48px, 64px
- **Grid**: Responsive column system
- **Containers**: Max-width constraints

### Animations
- **Duration**: Fast (0.2s), Normal (0.4s), Slow (0.6s)
- **Easing**: Smooth cubic-bezier curves
- **Performance**: GPU-accelerated, 60fps minimum

[View complete design language →](docs/design-language.md)

---

## 🧩 Component Library

### Planned Components (50+)

#### Hero Components
- Full-Screen Hero
- Split Hero
- Minimal Hero

#### Card Components
- Feature Card
- Project Card
- Stat Card
- Team Card
- Pricing Card

#### Button Components
- Primary Button
- Secondary Button
- Icon Button
- Button Group

#### Navigation Components
- Header Navigation
- Mobile Menu
- Footer Navigation
- Breadcrumbs
- Pagination

#### Layout Components
- Grid Layout
- Section Container
- Split Layout
- Sidebar Layout

#### Callout Components
- Alert
- Banner
- Tooltip
- Modal
- Toast Notification

#### Section Components
- CTA Section
- Feature Section
- Testimonial Section
- FAQ Section
- Contact Section
- Newsletter Section

[View complete component library →](docs/component-library.md)

---

## 🔧 Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS (Flexbox, Grid, Custom Properties)
- **JavaScript**: Vanilla ES6+ (no dependencies)
- **Compatibility**: Modern browsers, Squarespace Code Blocks
- **Accessibility**: WCAG AA compliant
- **Performance**: Optimized for speed and efficiency

---

## ♿ Accessibility

This design system is committed to accessibility:

- **WCAG AA Compliance**: Minimum 4.5:1 contrast for text
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Screen Readers**: Semantic HTML and ARIA labels
- **Motion Preferences**: Respects `prefers-reduced-motion`
- **Touch Targets**: Minimum 44x44px for mobile

---

## 📱 Responsive Design

Mobile-first approach with breakpoints:
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

---

## 🤝 Contributing

This is an internal design system for North Star Innovation. 

### Development Workflow
1. Review the roadmap and component library
2. Follow the design language guidelines
3. Use the naming convention (ns- prefix)
4. Ensure accessibility compliance
5. Test across browsers and devices
6. Document all components

---

## 📝 Naming Conventions

- **CSS Classes**: BEM methodology with `ns-` prefix
  - Block: `.ns-card`
  - Element: `.ns-card__title`
  - Modifier: `.ns-card--featured`

- **JavaScript**: Namespaced under `NorthStar` object
  - `NorthStar.components.hero.init()`

- **Files**: Lowercase with hyphens
  - `feature-card.html`, `primary-button.css`

---

## 🔄 Version History

- **v0.1.0** (Current): Foundation phase complete
  - Project structure established
  - Documentation created
  - Starter files with comprehensive comments
  - Ready for Phase 1 development

---

## 📄 License

Copyright © 2026 North Star Innovation. All rights reserved.

This design system is proprietary and intended for internal use within the North Star Innovation ecosystem.

---

## 📞 Support

For questions, issues, or contributions, please contact the North Star Innovation development team.

---

## 🎯 Next Steps

1. **Review** this README and all documentation
2. **Approve** the project structure and approach
3. **Begin Phase 1**: Design Language Definition
4. **Define** color palette in `css/colors.css`
5. **Select** typography in `css/typography.css`
6. **Create** animation library in `css/animations.css`
7. **Start building** core components

---

**Status**: Foundation Phase Complete ✅  
**Version**: 0.1.0  
**Last Updated**: June 26, 2026  
**Next Phase**: Design Language Definition

---

*Built with precision. Designed for impact. North Star Innovation.*
