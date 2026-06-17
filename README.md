# Research Analyst Compliance Landing Page

A high-fidelity, pixel-perfect Figma-to-HTML implementation for a Research Analyst Compliance platform. This layout has been optimized for Desktop (1440px), 1280px, 1024px, Tablet (768px), 480px, and Mobile (375px) views.

## Project Structure

```
/
├── index.html          # HTML5 Semantic structure, accessibility markup & inline SVG icons
├── style.css           # CSS3 stylesheet containing variables, animations & layout rules
├── script.js           # Vanilla JS controlling interactions, active scroll, and accessible drawer
├── README.md           # Documentation guide
└── assets/
    ├── images/         # High-resolution vector-style PNG illustrations
    ├── icons/          # Vector icons
    └── logo/           # Branding logos
```

## Features & Visual Highlights

- **Branded Navigation Bar (80px)**: Features horizontal link lists, active scroll tracking, and a primary CTA. Collapses into a hamburger icon on screen sizes under 768px.
- **Accessible Side Drawer Navigation**: Replaceable mobile layout with a slide-from-right drawer taking 60% of the screen space on tablets and 80% on mobile. Features overlay fade-ins, backdrop blurs, and background scroll locks.
- **Button Hover Inversions**: Implements scale modifications (`scale(1.05)`) with inversions. Primary buttons transition to a white background with a blue border/text, while secondary buttons invert to a blue background with white text on hover.
- **Elevated Feature Cards**: Info cards transition their border colors to primary blue, raise slightly (`translateY(-4px)`), expand drop shadows, and turn their titles blue when hovered.
- **Curved Underline Decoration**: Includes an inline SVG custom underline beneath the word "Compliance" in the hero header.
- **State-of-the-Art Accessibility**:
  - Visible focus outlines (`focus-visible`) for keyboard navigation.
  - Active focus trapping within the open drawer, routing tab selection back to the close button or footer CTA.
  - `Escape` key close listener and background scroll locks.
  - Full ARIA landmarks (`aria-expanded`, `aria-hidden`, and `aria-label`).
- **No external frameworks**: Hand-coded purely in HTML5, CSS3, and Vanilla JavaScript.

## Responsive Design

Adheres to responsive layout structures:
- **Desktop (1440px / 1280px)**: Side-by-side grids, full navigation, absolute floating badges, and proportional typography.
- **Tablet (1024px / 768px)**: Stacks grids vertically. Nav collapses into a hamburger icon and opens the 60% drawer. Checkmarks and info cards adapt to container width.
- **Mobile (480px / 375px)**: Buttons stack vertically, text is centered, illustration dimensions resize, and side drawer width updates to 80% with no horizontal layout overflow.

## Local Setup & Deployment

### Local Testing
Simply open `index.html` inside any browser. Alternatively, serve it locally using Python:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

### Deployment Steps
The project is completely static and ready for direct deployment on Vercel or Netlify.
1. Connect this project folder to your GitHub repository.
2. In your Vercel or Netlify dashboard, click **Add New Project**.
3. Choose the directory, keep build settings empty, and submit.
4. Your landing page will go live immediately!
