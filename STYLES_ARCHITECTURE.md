# Styles Architecture

This document outlines the new styles architecture after the big refactor that moved all inline styles to separate CSS modules.

## 📁 Structure

```
src/styles/
├── variables.css           # CSS custom properties (brand colors, fonts)
├── index.ts               # Centralized style exports
└── components/
    ├── Header.module.css
    ├── Footer.module.css
    ├── AboutUs.module.css
    ├── ContactUs.module.css
    ├── OurServices.module.css
    ├── OurWork.module.css
    └── SectionBanner.module.css
```

## 🎨 Design System

### CSS Variables (variables.css)
- **Brand Colors**: Primary burgundy, accent red, gold highlights
- **Typography**: Heading, subheading, and body font stacks
- **Common Values**: Header height, border radius, shadows

### Component Modules
Each component has its own CSS module with:
- Typography styles (font families, weights)
- Brand color applications
- Component-specific styling

## 🔧 Usage

### Importing Styles
```tsx
// Individual import (recommended)
import styles from '@/styles/components/Header.module.css'

// Centralized import (for multiple components)
import { HeaderStyles, FooterStyles } from '@/styles'
```

### CSS Variables
All components now use CSS custom properties:
```css
.heading {
  font-family: var(--font-heading);
  color: var(--color-primary);
}
```

## ✅ Benefits

1. **Maintainability**: All styles in dedicated files
2. **Consistency**: Shared variables ensure brand consistency
3. **Performance**: CSS modules provide scope isolation
4. **Reusability**: Common styles can be easily shared
5. **Type Safety**: TypeScript integration with CSS modules

## 🔄 Migration Summary

**Before**: Inline styles scattered throughout components
```tsx
<h1 style={{ fontFamily: 'Playfair Display', color: '#333' }}>
```

**After**: Clean CSS modules with semantic class names
```tsx
<h1 className={styles.mainHeading}>
```

## 📝 Component Mapping

| Component | CSS Module | Key Classes |
|-----------|------------|-------------|
| Header | Header.module.css | companyName, navItem, contactInfo |
| Footer | Footer.module.css | footerBackground, footerText |
| AboutUs | AboutUs.module.css | mainHeading, subtitle |
| ContactUs | ContactUs.module.css | contactHeading, mapFrame |
| OurServices | OurServices.module.css | sectionHeading, ctaButton |
| OurWork | OurWork.module.css | galleryBackground, overlayText |
| SectionBanner | SectionBanner.module.css | bannerTitle, bottomTriangle |

## 🚀 Future Enhancements

- Add theme switching support via CSS variables
- Implement responsive breakpoint variables
- Create shared animation classes
- Add dark mode color variables
