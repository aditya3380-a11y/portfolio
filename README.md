# Aditya Pandey — Portfolio

A portfolio for **Aditya Pandey**, a first-year B.Tech CSE (Data Science) student at GTBIT, GGSIPU. A black palette with light-green, white, and orange accents frames the interactive 3D project carousel, connected skills graph, and motion that respects reduced-motion preferences.

## Architecture

The Vite entry point (`main.tsx`), React app (`App.tsx`), components, hooks,
content (`site.ts`), and styles (`index.css`, `tokens.css`, and
`visual-identity.css`) are kept in the
project root. This matches the current flat workspace layout.

The interface uses local system-font stacks and does not fetch typography or
visual assets from an external portfolio template.

## Dependencies & Justification

| Package | Purpose |
|---|---|
| `react`, `react-dom` | Component UI runtime |
| `three`, `@react-three/fiber`, `@react-three/drei` | Hero artwork and interactive WebGL scenes |
| `simple-icons` | Locally bundled official brand marks for the interactive technology universe |
| `gsap` | Entrance timeline and ScrollTrigger scroll-driven choreography |
| `lenis` | Smooth inertial wheel scrolling synced with GSAP ScrollTrigger |
| `tailwindcss`, `@tailwindcss/vite` | Utility styling and design tokens |
| `typescript`, `vite`, `@vitejs/plugin-react` | Strict static typing and fast production bundling with manual chunk splitting |

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Profile Imagery

The hero uses a procedural 3D sculpture rather than a portrait. The About
section uses the portrait at `public/images/aditya-pandey.jpg`.

## Interactive Portfolio Sections

- The project showcase is a drag/swipe and keyboard-operable 3D carousel.
  Its project previews are illustrative, interactive UI studies rather than
  screenshots of the deployed apps. Hovering or focusing a project reveals an
  animated project ID card with verified project details and a decorative
  barcode.
- The skills graph uses the technology and focus areas recorded in `site.ts`;
  colored signal pulses continuously travel along its links, and selecting a
  node reveals its project connections where known.
- Education, project, bootcamp, event, and GDG milestones are shown without
  inventing employment dates or roles.
- Education, project experience, community, interests, and summary sections
  use information already present in the portfolio; unconfirmed employment
  and personal hobbies are not invented.
- The project gallery reuses the illustrative previews from the work section;
  the explore, credentials, and FAQ sections use profile information.
- Credly profile and Google Cloud badge images supplied by Aditya are stored
  locally under `public/images/badges/`. Badge artwork cropped from the
  supplied collage appears on the draggable board; selecting a badge opens its
  full certificate.
- Contact and footer show the visitor's local clock, a clearly labeled
  browser-local visit count, and a QR code for the current portfolio URL. The
  count is not shared or presented as a site-wide statistic.
- The contact form opens the visitor's configured email app with a prepared
  message; it does not transmit form data to a backend or third-party service.


## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel (Framework Preset: **Vite**).
3. Build command: `npm run build`, Output directory: `dist`.

### Netlify
1. Connect the repository in Netlify.
2. Build command: `npm run build`, Publish directory: `dist`.
