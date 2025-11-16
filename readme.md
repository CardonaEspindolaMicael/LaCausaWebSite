# La Causa - Copilot Instructions

## Project Overview
**La Causa** is a corporate portfolio website for a Bolivian software development company. It's a single-page application (SPA) showcasing services, projects, pricing plans, and contact functionality.

**Key Characteristics:**
- Modern dark theme with purple gradient accents (#667eea to #764ba2)
- Single HTML file with separated CSS and JavaScript
- Email form integration via EmailJS service
- Fully responsive design with mobile-first approach

## Architecture & Structure

### File Organization
```
Sitio Web/
├── main.html          # Single SPA structure with all sections
├── styles.css         # Global styles (487 lines, modular by section)
├── script.js          # JavaScript logic (form handling, navigation, scroll effects)
└── .github/
    └── copilot-instructions.md
```

### Component Sections (in HTML order)
1. **Navigation** - Fixed header with logo and menu links
2. **Hero Section** - Full-viewport welcome with CTA button
3. **About (Quiénes Somos)** - Company description
4. **Vision/Mission** - Two-column grid layout
5. **Projects** - Grid of 3 project cards with emoji icons
6. **Contact Form** - Form submission + contact info
7. **Footer** - Copyright notice

## Key Dependencies & Integrations

### External Libraries
- **EmailJS** (`@emailjs/browser@3`) - Handles form email delivery
  - **Setup Details:**
    - Public Key: `5_zqpNWczEGEy6k_i`
    - Service ID: `service_lacausa`
    - Template ID: `template_lacausa`
    - **Email Destination:** cardonaespindolamicael@gmail.com
  - **Form Fields Mapped:** nombre, email, asunto, mensaje

### Email Workflow
1. User submits contact form in `#contacto` section
2. `handleSubmit()` in `script.js` extracts form values
3. EmailJS sends to personal Gmail via pre-configured template
4. User receives confirmation alert; form resets

## Styling Conventions

### Color Palette
- Primary: `#667eea` (purple)
- Secondary: `#764ba2` (dark purple)
- Background: `#0a0a0a` (near black)
- Accent Cards: `#1a1a2e`, `#16213e` (dark blues)
- Text: `#ffffff` (white), `#b0b0b0` (gray)

### Pattern Examples
- **Gradient Text:** Use `background: linear-gradient()` + `background-clip: text` + `-webkit-text-fill-color: transparent`
- **Gradient Buttons:** Applied on `.cta-button` and `.plan-button`
- **Cards:** Use `background: linear-gradient()` + `border: 1px solid rgba(255,255,255,0.1)` + `border-radius: 20px`
- **Hover Effects:** `transform: translateY(-10px)` + enhanced `box-shadow`

### Animations
- `pulse` - 4-5s infinite scale animation (hero background elements)
- `fadeInUp` - entrance animation with staggered delays (0s, 0.2s, 0.4s)

## JavaScript Patterns

### Form Handling
- Form has `id="contactForm"` with individual field IDs (nombre, email, asunto, mensaje)
- `handleSubmit(event)` prevents default and sends via EmailJS
- Always show confirmation alert on success/error

### DOM Manipulation
- Use `document.querySelectorAll()` for multi-element selection
- Smooth scroll: `scrollIntoView({ behavior: 'smooth', block: 'start' })`
- Event listeners use anonymous arrow functions for scope preservation

### Navigation Scroll Effect
```javascript
// Navigation darkens on scroll > 50px
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) { /* darker */ } else { /* lighter */ }
});
```

## Development Workflows

### Local Testing
- Open `main.html` directly in browser (no build step required)
- EmailJS requires internet connection for form submissions
- Test responsive design at 768px breakpoint for mobile menu

### Common Modifications
- **Change Colors:** Update CSS variables in hex format throughout `styles.css`
- **Add Sections:** Insert new `<section>` with matching class/id naming
- **Update Content:** Modify text in HTML; preserve semantic structure
- **Email Setup:** Change `to_email`, Service ID, or Template ID in `script.js` if switching EmailJS account

### Mobile Responsive
- Mobile menu button hidden by default; visible at `@media (max-width: 768px)`
- Hero h1 reduces from 5rem to 3rem on mobile
- Currently mobile nav is structural only (☰ button exists but nav ul hidden)

## Important Notes
1. **Spanish Language:** All content, alerts, and UI text are in Spanish (es)
2. **Static Site:** No backend; all interactivity is client-side
3. **Email Service Dependency:** Form submission fails gracefully if EmailJS unavailable
4. **Inline Styles:** Vision/Mission section uses inline styles for grid layout (not CSS classes)
5. **Accessibility:** Forms use proper `id` and `name` attributes; labels could be improved with `<label>` elements
