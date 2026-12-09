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

To see live data in the "Currently" card, set up the Worker's secrets once, then run it in a second terminal:

```sh
cp .dev.vars.example .dev.vars   # then fill in the Spotify values
yarn dev:worker
```

It serves on http://localhost:8787, which `.env.development` points the site at. Without it, the card shows "Between books" and "good music", linked to my Goodreads and Spotify profiles.

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `yarn dev`          | Start the dev server with hot reload           |
| `yarn dev:worker`   | Run the Worker locally on port 8787            |
| `yarn deploy:worker`| Deploy the Worker to Cloudflare                |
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
  - Right: photo, with a "Currently" card showing what I'm reading and listening to. Both come from live data (see below).
- **Selected projects:** the three most recent projects and a link to the full list.
- **Skills:** a band of skill chips.

**Projects page:** every project as a card with its description.

## "Currently" card (Cloudflare Worker)

The card shows the first book on my Goodreads currently-reading shelf and my top Spotify artist over the last ~4 weeks, both fetched when the page loads.

### Worker (`worker/`, configured in `wrangler.toml`)

| Route        | Returns                                                                    | Cached |
| ------------ | -------------------------------------------------------------------------- | ------ |
| `/goodreads` | `{ book: { title, author, url, coverUrl } \| null }`                      | 1 hour |
| `/spotify`   | `{ artist: { name, url, imageUrl, genres } \| null }`                     | 1 hour |

- `worker/index.ts` routes requests, caches each result per Worker instance, sets CORS and `Cache-Control` headers, and turns any failure into HTTP 502.
- `worker/goodreads.ts` fetches my public Goodreads profile and reads its "Currently Reading" box with Cloudflare's built-in `HTMLRewriter`.
- `worker/spotify.ts` swaps a long-lived refresh token for an access token (reused until it expires), then asks Spotify for my top artist with `time_range=short_term` (roughly the last 4 weeks).

### Site

`src/hooks/useWorkerData.ts` fetches a Worker route from `VITE_WORKER_URL` once, with a 4-second timeout. `useCurrentlyReading` and `useCurrentlyListening` use it and check the response shape. The card shows a loading placeholder, then the linked title. If a request fails, the URL isn't set, or the response looks wrong, it shows:

- **Reading:** "Between books", linked to my Goodreads profile (also shown when the shelf is empty).
- **Listening to:** "good music", linked to my Spotify profile.

### Secrets

The Spotify client ID, client secret and refresh token (scope `user-top-read`) are never in source.

They are stored as Worker secrets with `npx wrangler secret put VAR_NAME`

### Deploying

1. `npx wrangler login`, then `yarn deploy:worker`. Wrangler prints the Worker's URL, e.g. `https://goodreads-currently-reading.<your-subdomain>.workers.dev`.
2. Add the three Spotify secrets as above.
3. In Vercel, add the environment variable `VITE_WORKER_URL` with the Worker's URL, then redeploy the site. Vite reads it at build time.

### Why it works this way

- **Why a Worker:** Goodreads doesn't allow other sites to fetch its pages from a visitor's browser (no CORS headers), and Spotify credentials must stay on a server. The site itself is static on Vercel, so one small Worker handles both.
- **Why the Goodreads profile page:** the shelf page (`/review/list/...?shelf=currently-reading`) and its RSS feed need sign-in with my current privacy settings. The public profile shows the same books. If I make my shelves public, the Worker could read the RSS feed instead, which changes less often than the page layout.
- **Telling "not reading" from "broken":** if the box has no book, the Worker checks the profile's description. "… is currently reading …" there means the layout changed, so it returns an error (HTTP 502) rather than wrongly reporting an empty shelf.
- **Top artist, not a single song:** the short-term top artist reflects what I've actually had on repeat for the past month, changes slowly (so an hour of caching is fine), and is still there when I haven't played anything recently.

### Getting a Spotify refresh token

The refresh token must include the `user-top-read` scope. To get one:

1. In the [Spotify developer dashboard](https://developer.spotify.com/dashboard), open the app and note a redirect URI it allows.
2. Open this URL in a browser (fill in the client ID and redirect URI), sign in and approve:
   `https://accounts.spotify.com/authorize?response_type=code&client_id=<CLIENT_ID>&scope=user-top-read&redirect_uri=<REDIRECT_URI>`
3. Spotify redirects to `<REDIRECT_URI>?code=...`. Exchange that code within a few minutes:

   ```sh
   curl -u "<CLIENT_ID>:<CLIENT_SECRET>" \
     -d grant_type=authorization_code \
     -d code=<CODE> \
     --data-urlencode redirect_uri=<REDIRECT_URI> \
     https://accounts.spotify.com/api/token
   ```

4. Put the `refresh_token` from the response in `.dev.vars` and in the Worker secret `SPOTIFY_REFRESH_TOKEN`.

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
- **Static content, plus one small Worker.** Projects, skills and links live in source files. The only live data, the Goodreads book and the Spotify artist, comes from the Cloudflare Worker described above. The site needs no authentication.
- **Path alias.** `@/` maps to `src/` (configured in `vite.config.ts` and `tsconfig.app.json`).
- **Uppercase `.JPG` support.** Vite only recognises lowercase image extensions by default, so `vite.config.ts` (`assetsInclude`) and `src/vite-env.d.ts` add `.JPG` for camera exports. Images are cropped and resized before committing to keep page loads fast. The hero photo is a waist-up crop at 800×1044, twice its display size.
