# Personal Website

My personal website: a short introduction, links to my socials and CV, and the projects I've built.

## Setup

Requirements: [Node.js](https://nodejs.org/) 18 or newer and [Yarn](https://yarnpkg.com/).

```sh
git clone https://github.com/emlew/personal-website.git
cd personal-website
yarn install
yarn dev
```

Then open http://localhost:3000.

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `yarn dev`          | Start the dev server with hot reload           |
| `yarn build`        | Type-check and build to `dist/`                |
| `yarn preview`      | Serve the production build locally             |
| `yarn lint`         | Run ESLint                                     |
| `yarn format:check` | Check formatting with Prettier                 |

## Tech stack

- **React 18 + TypeScript**, built with **Vite**
- **React Router** for the two pages (`/` and `/projects`)
- **MUI (Material UI)** for components and theming, styled with **Emotion**
- **Phosphor Icons**
- **Fraunces** (headings) and **Inter** (body) from Google Fonts, loaded in `index.html`

**Home page**, top to bottom:

- **Splash (hero):** two columns that stack on narrow screens.
  - Left: name, tagline, short bio, interest chips, "Let's talk" and "Download CV" buttons, and "Find me on" social links (`ContactInfo`).
  - Right: photo, with a "Currently" card showing what I'm reading and listening to. Its text lives in `src/constants/currently.ts`.
- **Selected projects:** the three most recent projects and a link to the full list.
- **Skills:** a band of skill chips.

**Projects page:** every project as a card with its description.

## Theme

The palette in `src/styles/theme/palette.ts` is plant-based:

| Role        | Colors                                                                         |
| ----------- | ------------------------------------------------------------------------------ |
| `primary`   | Forest greens: stone `#DAD7CD`, sage `#A3B18A`, fern `#588157`, hunter `#3A5A40`, forest `#344E41` |
| `secondary` | Terracotta (`#B05A37`), used for calls to action and hover accents             |
| Background  | Stone `#DAD7CD`; off-white `#F7F6F2` for text and surfaces on dark green       |

Each color has shades `50`–`900` (e.g. `theme.palette.primary[700]`). Put white text only on shade 600 or darker so it stays readable. Shared gradients live in `gradients` in the same file.

Typography is set in `src/styles/theme.ts`:

- `h1` is the hero name. It scales with `clamp()`, so it needs no mobile override.
- `h2` is used for section headings and `h3` for card titles.
- All headings use Fraunces, and body text uses Inter.

Default styles for MUI components live in `src/styles/MuiComponentDefaults/`:

- **Button:** pill-shaped. `contained` is terracotta, `outlined` is a forest-green outline that fills on hover.
- **Link:** takes the surrounding text color.
- **Focus outline:** interactive elements show a 2px terracotta outline when focused with the keyboard.

## Key decisions

- **MUI theme plus Emotion `styled` components.** Colors come from the theme rather than being hard-coded, so changing the palette updates the whole site. Each component keeps its styles in its own `.styles.tsx` file.
- **Condensed, single-scroll layout.** Sections size to their content instead of filling the screen. The window scrolls normally, the nav bar stays pinned to the top, and `overscroll-behavior: none` stops the macOS bounce from dragging the nav bar.
- **Responsive mostly without media queries.**
  - The hero columns and project grid wrap on their own (`flex-wrap`, `auto-fit` grid).
  - The nav links wrap under the logo when space runs out.
  - Below 768px a few sizes and offsets shrink: the tagline, the page padding, and the decorations behind the photo. That's the `md` breakpoint (`theme.breakpoints.down("md")`), set in `src/styles/theme/breakpoints.ts`.
  - The page has no horizontal scroll down to 375px wide.
- **One "Let's talk" button.** The header has Home, Projects and Contact links. The terracotta underline marks the current page (React Router `NavLink`).
- **Real links.** Project cards, social links and buttons are `<a>` elements rather than click handlers, so keyboard navigation, middle-click and screen readers work. Decorative shapes are `aria-hidden`.
- **Shared `Section` component** (`src/components/Section`) keeps page sections the same width and spacing.
- **Static content, no backend.** Projects, skills and links live in source files. The site needs no APIs or authentication.
- **Path alias.** `@/` maps to `src/` (configured in `vite.config.ts` and `tsconfig.app.json`).
- **Uppercase `.JPG` support.** Vite only recognises lowercase image extensions by default, so `vite.config.ts` (`assetsInclude`) and `src/vite-env.d.ts` add `.JPG` for camera exports. Images are cropped and resized before committing to keep page loads fast. The hero photo is a waist-up crop at 800×1044, twice its display size.
