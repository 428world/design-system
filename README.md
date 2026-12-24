![428 Design System](.github/header.png)

# 428 Design System · Melon Slice

React + TypeScript component library for the 428 technical SMP website, documented in Storybook 11.

Paper background, ink text, and `#E74161` reserved for emphasis.

## Getting started

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build in storybook-static/
npm run typecheck
```

## Structure

```
.storybook/            Storybook config (Unbounded in preview-head.html, backgrounds paper/white/ink)
src/tokens/tokens.css  CSS custom properties: colors, type, spacing, radii, shadows, motion
src/tokens/tokens.ts   Same tokens as JS values
src/foundations/       MDX docs: Introduction, Colors, Typography, Spacing, Icons
src/components/        One folder per component: .tsx + .css + .stories.tsx
src/index.ts           Public exports
```

## Components

Storybook groups them with atomic design. A component only uses pieces from its own level or below. Full pages belong in the app, not here.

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

## Using in an app

1. Import the tokens once: `import './path/to/src/tokens/tokens.css'`.
2. Geist Pixel comes with the tokens. For Unbounded, add the Google Fonts `<link>` from `.storybook/preview-head.html` to your `<head>`.
3. Import components from `src/index.ts`.

Two optional attributes work on any element and everything inside it:

- `data-theme="dark"`: dark colors. Light is the default; `data-theme="light"` switches a nested part back.
- `data-density="app"`: compact application shapes. Without it, components keep the website shapes.

Placeholders like `[TPS]` or `[DATE]` in stories are meant to be replaced with live data.

## Third-party assets

- Geist Pixel Square, OFL-1.1: `src/assets/fonts/GeistPixel-LICENSE.txt`
- Pixelarticons, MIT: `src/components/Icon/pixelarticons-LICENSE.txt`

## License

The code is available under the [MIT License](LICENSE).

The license does not cover the 428 name, the logos, the cat artwork (including `.github/header.png`) or the skin faces in `src/assets`. All rights to them are reserved. Third-party assets keep their own licenses, listed above.
