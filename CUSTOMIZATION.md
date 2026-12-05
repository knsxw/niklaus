# Customization plan

## 1. Personal identity and contact behavior

Edit `index.html`: page title, designer name, both HALDOREN SVG wordmarks, center logo, handwritten specialty, badge name, year, role, email, and social handle. Update accessible labels too. Wordmarks use `textLength`, so review how a new name stretches at desktop and phone widths.

The two contact links currently prevent navigation exactly as the original brief requested. To activate them, set appropriate `href` values in `index.html` and replace the `.t3,.t4` click handler in `scripts/app.js`. Decide whether these should open email, a booking URL, or a contact dialog before implementing.

## 2. Portfolio content

Edit the `cases` array in `scripts/config.js`: each record has `video`, `title`, three `rows`, `key`, and `text`. Replace the three previews with your own publicly accessible MP4 URLs; update the R2 prefix if needed. Keep previews 16:9 and confirm the host supports anonymous cross-origin playback.

The current implementation is built for exactly three cases. For more or fewer cases, generate the video elements from the array, replace hard-coded `3` and `/ 03` values in `scripts/app.js` with `cases.length`, and update labels and preloading together.

## 3. Visual identity

Edit color tokens at the beginning of `styles/main.css`, then update the desktop gradient, mobile gradient, and SVG wordmark gradients in `index.html` to match. Adjust type sizes, ticket styling, and spacing while preserving readable phone layouts. Fonts are declared in `styles/fonts.css` and stored under `assets/fonts/`.

## 4. Photography and camera move

Change `assets` in `scripts/config.js` only after preparing a matched hero plate, pixel-aligned transparent person cutout, straight-on laptop plate, and transition clip. These assets share fixed coordinates. Replacing one independently can create a visible jump.

Recalibrate the 1440×810 frame, photo crop offsets, laptop `.screen` and `.screen-hit` rectangles in CSS, and `pose()`/`fitHero()` in JavaScript as a coordinated change. Preserve preview letterboxing. Update badge artwork and its internal overlay geometry together.

## 5. Motion tuning

Edit `scripts/app.js`: entrance, `heroOut()`, `playDive()`, `arriveCase()`, `swapTo()`, and `toHero()`. Adjust the playback-rate curve in `playDive()` and the matching `--glide` durations together. Keep the busy guard, media-error fallback, and reduced-motion path intact. Edit the wheel lock and swipe threshold only after checking trackpad and touch behavior.

## 6. Validation and release

Run `npm run check`. Preview at 1440×900, 1366×768, 820px wide, and 430×932. Verify entrance, dive, all three cases, wraparound, previous from case one, return to studio, and repeated entry. Confirm only one case video plays, no page scrolling occurs, keyboard focus stays visible, and contact actions work. Test reduced motion and a slow or failed transition download.

Commit each completed stage separately. Add a Git remote and deploy the project root to static hosting when ready; do not upload `.git` or environment files. No hosting account or remote repository has been created for this separated project.
