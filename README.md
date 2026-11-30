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

**Home page**, top to bottom:

- **Splash:** photo, introduction, "Let's Talk" and "Download CV" buttons, and the social links (`ContactInfo`).
- **Projects:** the three most recent projects and a link to the full list.
- **Skills:** a band of skill chips.

**Projects page:** every project in a grid.

## Theme

The palette in `src/styles/theme/palette.ts` is plant-based:

| Role        | Colors                                                                         |
| ----------- | ------------------------------------------------------------------------------ |
| `primary`   | Forest greens: stone `#DAD7CD`, sage `#A3B18A`, fern `#588157`, hunter `#3A5A40`, forest `#344E41` |
| `secondary` | Terracotta (`#B05A37`), used for calls to action and hover accents             |
| Background  | Stone `#DAD7CD`; off-white `#F7F6F2` for text and surfaces on dark green       |

Each color has shades `50`–`900` (e.g. `theme.palette.primary[700]`). Put white text only on shade 600 or darker so it stays readable. Shared gradients live in `gradients` in the same file.

Default styles for MUI components live in `src/styles/MuiComponentDefaults/`:

- **Button:** `contained` is terracotta, `outlined` is a forest-green outline, `text` is a plain green link style.
- **Card:** forest-green gradient.
- **Link:** off-white.

## Key decisions

- **MUI theme plus Emotion `styled` components.** Colors come from the theme rather than being hard-coded, so changing the palette updates the whole site. Each component keeps its styles in its own `.styles.tsx` file.
- **Condensed, single-scroll layout.** Sections size to their content instead of filling the screen. The window scrolls normally, the nav bar stays pinned to the top, and `overscroll-behavior: none` stops the macOS bounce from dragging the nav bar.
- **Responsive at MUI's `md` breakpoint (900px).** Below it:
  - the hero stacks vertically;
  - the social links move from a column beside the photo to a row under the buttons;
  - the project grid drops to fewer columns.

  Below `sm` (600px), the nav bar's "Let's Talk" button shrinks to an icon.
- **Real links.** Project cards, social icons and buttons are `<a>` elements rather than click handlers, so keyboard navigation, middle-click and screen readers work.
- **Shared `Section` component** (`src/components/Section`) keeps page sections the same width and spacing.
- **Static content, no backend.** Projects, skills and links live in source files. The site needs no APIs or authentication.
- **Path alias.** `@/` maps to `src/` (configured in `vite.config.ts` and `tsconfig.app.json`).
- **Uppercase `.JPG` support.** Vite only recognises lowercase image extensions by default, so `vite.config.ts` (`assetsInclude`) and `src/vite-env.d.ts` add `.JPG` for camera exports. Images are resized before committing (the hero photo is 800×1200) to keep page loads fast.
