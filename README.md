![428 Design System](.github/header.png)

# 428 Design System · Melon Slice

React + TypeScript component library for the 428 technical SMP website, documented in [Storybook](https://ds.428.world).

Paper background, ink text, and `#E74161` reserved for emphasis.

## Installation

The package ships TypeScript source and has no build step, so the application needs a bundler that compiles it. It is tested with Vite and React 18.

1. Install the package from npm:

   ```bash
   npm install --save-exact @428world/design-system
   ```

2. TypeScript checks the library together with the application. In `tsconfig.json`, use `"moduleResolution": "Bundler"`, `"jsx": "react-jsx"`, the `DOM` library and `"types": ["vite/client"]`, which declares the image and CSS imports. `exactOptionalPropertyTypes` and `noUncheckedIndexedAccess` are not supported: they report errors inside the library.
3. Load the fonts. Geist Pixel comes with the tokens. For Unbounded, used by titles and the logo, add this to the `<head>`:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com" />
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@800;900&display=swap" />
   ```

4. Import the tokens once, at the entry point, and the components where you need them. Each component loads its own styles:

   ```tsx
   import '@428world/design-system/tokens.css';
   import { Button, Logo } from '@428world/design-system';
   ```

## Theme and density

Two optional attributes work on any element and everything inside it:

- `data-theme="dark"`: dark colors. Light is the default; `data-theme="light"` switches a nested part back.
- `data-density="app"`: compact application shapes. Without it, components keep the website shapes.

For a dark application with compact shapes:

```html
<html lang="en" data-theme="dark" data-density="app">
```

## Browser support

Browsers need the Popover API for `Menu`, and `:has()` for `Dialog`, `Checkbox` and `RadioGroup`.

## Components

See them live, with their props, in [Storybook](https://ds.428.world).

### Atoms

| Component | Purpose |
| --- | --- |
| `Icon` | Pixelarticons set, filled, at 12, 16, 24 or 48px (block, redstone, pin, clock, users…) |
| `Logo` | Cat + “428” wordmark (Unbounded or Geist Pixel), icon variant, icon-only, optional product name |
| `Button` / `ButtonLink` | primary, accent, secondary, ghost, danger, danger-ghost · md/sm · icon-only · on-ink |
| `Tag` / `FilterTag` | Categories, online / WIP status, filter rows · optional icon and count |
| `ProgressBar` | Project progress with accessible `progressbar` role, optional text |
| `SkinAvatar` | Minecraft skin face at 24, 28, 32 or 36px, shows the nick on hover (mc-heads.net by default, or your own `src`) |
| `Card` | Base surface: light or ink, optional hard shadow |

### Molecules

| Component | Purpose |
| --- | --- |
| `TextField` | Label (can be hidden), helper, error, start icon, monospace option |
| `Select` | Native dropdown with label, helper and error |
| `Textarea` | Long text, resizable vertically |
| `Checkbox` | Label, helper, error, optional strikethrough for checklists |
| `RadioGroup` | Bordered options with description and extra content |
| `SegmentedControl` | Radio-group with arrow-key navigation, inline or grid, optional icons |
| `SectionHeading` | Eyebrow + section/hero title |
| `StatTile` | One server metric |
| `Timeline` | Server log |
| `Notice` | Short message with an icon: info, danger or status |
| `CopyButton` | Copies a text and announces the result |
| `Menu` | Button that opens a list of actions, with icons, separators, disabled and danger items |

### Organisms

| Component | Purpose |
| --- | --- |
| `Navbar` | Top navigation with current-page accent |
| `Footer` | Site footer |
| `Carousel` | Progress gallery: arrows, bars, keyboard, optional autoplay (respects reduced motion) |
| `ServerStatusCard` | Live status panel |
| `ProfileCard` | Shareable member card for the profile generator |
| `ProjectCard` | Project feed card, completed or in progress |
| `Dialog` | Modal with title, scrollable content and optional footer · 560, 640 or 980px |

## Development

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build in storybook-static/
npm run typecheck
```

### Structure

```
.storybook/            Storybook config (Unbounded in preview-head.html, backgrounds paper/white/ink)
src/tokens/tokens.css  CSS custom properties: colors, type, spacing, radii, shadows, motion
src/tokens/tokens.ts   Same tokens as JS values
src/foundations/       MDX docs: Introduction, Colors, Typography, Spacing, Icons
src/components/        One folder per component: .tsx + .css + .stories.tsx
src/index.ts           Public exports
```

Components follow atomic design. Each one only uses pieces from its own level or below. Full pages belong in the app, not here.

Placeholders like `[TPS]` or `[DATE]` in stories are meant to be replaced with live data.

### Releasing

Releases go to npm only from GitHub Actions (`.github/workflows/release.yml`). `"private": true` stays in `package.json` so that `npm publish` fails on a local machine; the workflow removes it in its own checkout.

1. Run **Actions > Bump the version** on `main` and choose `patch`, `minor` or `major`. It opens a pull request.
2. Merge the pull request. This publishes nothing.
3. Run **Actions > Release** on `main`. It stages the version on npm and creates the tag and the GitHub release. Only maintainers and admins can run it.
4. Approve the version with 2FA on npmjs.com, under Staged Packages. Nobody can install it before that.

## Third-party assets

- Geist Pixel Square, OFL-1.1: `src/assets/fonts/GeistPixel-LICENSE.txt`
- Pixelarticons, MIT: `src/components/Icon/pixelarticons-LICENSE.txt`

## License

The code is available under the [MIT License](LICENSE).

The license does not cover the 428 name, the logos, the cat artwork (including `.github/header.png`) or the skin faces in `src/assets`. All rights to them are reserved. Third-party assets keep their own licenses, listed above.
