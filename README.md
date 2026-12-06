# Niklaus — Web Developer Portfolio

A cinematic, single-screen portfolio for Niklaus. An AI-generated video moves from a studio portrait into a floating laptop, where visitors can explore three project previews without leaving the page.

**Website:** [ksx.app](https://ksx.app) · **Email:** [khinekhant@ksx.app](mailto:khinekhant@ksx.app)

## Featured projects

| Project | Website | Preview file |
| --- | --- | --- |
| Bible Type | [bibletype.ksx.app](https://bibletype.ksx.app) | `public/assets/projects/bibletype.mp4` |
| AU Campus Map | [abacmap.ksx.app](https://abacmap.ksx.app) | `public/assets/projects/aucampusmap.mp4` |
| Ivana Portfolio | [ivana.ksx.app](https://ivana.ksx.app) | `public/assets/projects/ivana.mp4` |

The map preview retains its original filename; its displayed website is `abacmap.ksx.app`.

## Run locally

Install Node.js compatible with Vite 8 and npm, then run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The development server starts on port **3000** and selects another available port if it is occupied.

No API key, backend, or environment file is required for the portfolio. The AI transition is a pre-rendered MP4; no AI generation happens when someone visits the page.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with live updates. |
| `npm run build` | Produce the static site in `dist/`. |
| `npm run preview` | Serve the production build locally. Run the build first. |
| `npm run lint` | Run TypeScript checking with `tsc --noEmit`. |
| `npm run clean` | Remove `dist/` and a generated `server.js`, if present. |

## Experience and controls

- **Enter the work:** click **portfolio**, scroll down, swipe up, or press Arrow Down, Page Down, or Space.
- **Next case:** click the laptop screen or **next case**, scroll down, swipe up/left, or use the forward navigation keys.
- **Previous case:** click **previous case**, scroll up, swipe down/right, or press Arrow Up, Page Up, or Arrow Left.
- **Return to the studio:** click **my studio**, the desktop NIKLAUS logo, or previous on the first case.
- **Contact:** the contacts and discuss-a-project buttons open an email draft.

The final case wraps back to the first. Only the active project video plays. Page scrolling is disabled; wheel, keyboard, and swipe input control the scene instead.

Desktop and mobile use different framing. At widths of 820px or less, the project ticket and description sit above the laptop, with navigation along the bottom. Reduced-motion preferences skip the transition clip and suppress motion effects.

## Project structure

```text
index.html                 Portfolio markup, styles, embedded fonts, and scene logic
public/assets/
  aistudio/                Personalized cutout and AI transition media
  projects/                Three project preview videos
src/assets/images/         Studio photography
src/App.tsx                Retained React scaffold; not the portfolio implementation
src/main.tsx               Retained React entry point
src/index.css              Retained scaffold styles
vite.config.ts             Development/build configuration and asset-copy plugin
package.json               Dependencies and commands
package-lock.json          Reproducible dependency versions
```

The active experience currently lives in **`index.html`**, using plain JavaScript, CSS, SVG, and the Web Animations API. The repository includes React and Tailwind tooling from the imported project, but editing `src/App.tsx` will not change the portfolio experience.

## Customize the portfolio

### Identity and contact details

In `index.html`, edit the page title, wordmarks, handwriting, and badge card. The mobile badge is cloned from the desktop badge, so its details only need to be edited once. Update the `mailto:` destinations on `linkContacts` and `linkDiscuss` when changing the contact email.

### Project content

Find the `CASES` array in `index.html`. Each entry defines:

- `video`: the MP4 URL used on the laptop screen.
- `title`: the ticket heading.
- `rows`: the three ticket detail lines.
- `key`: the displayed project domain.
- `text`: the project description.

Replace a preview in `public/assets/projects/` or update its `video` path. Keep videos browser-compatible, preferably H.264 MP4. Previews are muted, looped, and fitted inside the display without cropping. The ticket title automatically shrinks to fit its available width.

The current markup has three video elements (`cv0`–`cv2`). Adding a fourth project also requires updating those elements and checking the navigation and preload logic; changing only the array is not sufficient.

### Photography and AI transition

Find `URLS` in `index.html` to change the hero plate, portrait cutout, lanyard, case plate, or transition clip.

The dive uses the local `Man_holding_lifting_laptop_7e000a65_1080p_18b84d92.mp4` asset. It is fetched as a Blob for reliable playback and restart, then played with a varying playback rate before handing off to the laptop case scene. If the clip cannot load, the page falls back to a plate transition.

When replacing it, match the starting portrait composition and final laptop angle to the still images. The cutout must align with the hero plate, and the laptop display coordinates must match the final frame. Review `pose()`, `fitHero()`, and the `.screen` styles when changing composition or aspect ratio.

### Colors and typography

The imported design uses a deep-green studio theme. Edit the CSS tokens near the top of `index.html` and the stage gradients to change it. Inter Tight, Caveat Brush, and Anton are embedded as WOFF2 font data, so typography does not require a Google Fonts request.

Some decorative images, including the laptop case plate and lanyard, still load through `images.higgs.ai`. Those assets require network access; the site is not fully offline.

## Build and deploy

```sh
npm run lint
npm run build
npm run preview
```

Deploy the **contents of `dist/`** to a static host. No Node.js server is required in production.

Asset URLs are root-relative, so the current build expects to be hosted at a domain root. Subdirectory hosting requires updating asset paths as well as the Vite base configuration. Keep the `copy-unbundled-src-assets` plugin in `vite.config.ts`: it copies the studio images into the location expected by the HTML.

## Verification checklist

After changing content or media:

- Check the hero wordmark, handwriting, and badge after loading.
- Enter the work and confirm the actual AI clip plays before the case appears.
- Play all three previews; check the title, description, counter, and inactive-video pausing.
- Test next, previous, wraparound, and returning to the studio.
- Check desktop and mobile layouts, including long titles and narrow screens.
- Check reduced-motion behavior and the browser console for asset or playback errors.

`npm run lint` checks TypeScript; it does not validate the inline JavaScript in `index.html`. Browser verification is necessary for scene behavior. There is currently no automated browser test suite.
