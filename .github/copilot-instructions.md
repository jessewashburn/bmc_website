<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Baltimore Metal Crafters - React Website

## Project Context
This is a Next.js 14 React application for Baltimore Metal Crafters, a family-owned metal restoration business in Baltimore, MD since 1975. The site showcases their services in brass, silver, copper, and iron restoration.

## Code Style & Standards
- Use TypeScript for all components and utilities
- Follow Next.js 14 App Router conventions
- Use Tailwind CSS for styling with custom design system
- Implement responsive design (mobile-first approach)
- Use Framer Motion for animations
- Follow React best practices and hooks patterns

## Design System
- **Colors**: Primary blues, metallic accents (bronze, brass, copper, silver, gold), neutral grays
- **Typography**: Playfair Display for headings, Inter for body text
- **Components**: Card-based layouts, professional business styling
- **Animations**: Subtle, professional animations that enhance UX

## Component Guidelines
- Create reusable UI components in `/components/ui/`
- Use proper TypeScript interfaces for props
- Implement accessibility best practices
- Follow the established naming conventions
- Use the custom CSS classes defined in globals.css

## Business Requirements
- Professional, trustworthy design suitable for 50-year-old business
- Showcase before/after restoration work prominently
- Clear contact information and call-to-actions
- Mobile-friendly design for on-the-go customers
- SEO optimized for local Baltimore market

## Key Features
- Hero section with compelling messaging
- Interactive before/after gallery
- Service showcase with detailed descriptions
- Contact forms with validation
- Responsive navigation
- Professional footer with business info

## File Organization
- Layout components in `/components/layout/`
- Page sections in `/components/sections/`
- Reusable UI in `/components/ui/`
- Use absolute imports with `@/` prefix

When writing code, prioritize:
1. Professional, clean design
2. Mobile responsiveness
3. Performance optimization
4. Accessibility compliance
5. SEO best practices
