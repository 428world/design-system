import { Icon, iconNames } from '../components/Icon/Icon';
import { colors, themes, type ThemeName } from '../tokens/tokens';

const groups: Array<{ title: string; items: Array<{ name: string; token: string; hex: string; use: string }> }> = [
  {
    title: 'Base',
    items: [
      { name: 'Paper', token: '--ds-color-paper', hex: colors.paper, use: 'Page background' },
      { name: 'White', token: '--ds-color-white', hex: colors.white, use: 'Cards, nav, inputs' },
      { name: 'Ink', token: '--ds-color-ink', hex: colors.ink, use: 'Text, borders, dark sections' },
      { name: 'Ink 800', token: '--ds-color-ink-800', hex: colors.ink800, use: 'Panels on ink' },
      { name: 'Graphite', token: '--ds-color-graphite', hex: colors.graphite, use: 'Image slots, shadow on ink' },
      { name: 'Muted text', token: '--ds-color-text-muted', hex: colors.textMuted, use: 'Secondary text on light' },
      { name: 'Muted on ink', token: '--ds-color-text-on-ink-muted', hex: colors.textOnInkMuted, use: 'Labels on ink' },
    ],
  },
  {
    title: 'Accent (use sparingly)',
    items: [
      { name: 'Pink 428', token: '--ds-color-accent', hex: colors.accent, use: 'Primary action, active state' },
      { name: 'Pink 100', token: '--ds-color-accent-100', hex: colors.accent100, use: 'Error background, disabled' },
      { name: 'Pink 600', token: '--ds-color-accent-600', hex: colors.accent600, use: 'Error border' },
    ],
  },
  {
    title: 'Status (on ink only)',
    items: [
      { name: 'Online', token: '--ds-color-online', hex: colors.online, use: 'Server online' },
      { name: 'In progress', token: '--ds-color-wip', hex: colors.wip, use: 'Project under construction' },
    ],
  },
];

export function Swatches() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, marginBottom: 48 }}>
      {groups.map((g) => (
        <div key={g.title}>
          <h3 style={{ font: 'var(--ds-text-h3)', margin: '0 0 16px' }}>{g.title}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
            {g.items.map((c) => (
              <div key={c.token} style={{ border: '3px solid var(--ds-border-default)', borderRadius: 20, overflow: 'hidden', background: 'var(--ds-bg-surface)', color: 'var(--ds-fg-default)' }}>
                <div style={{ height: 96, background: c.hex, borderBottom: '3px solid var(--ds-border-default)' }} />
                <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <strong style={{ font: '400 16px var(--ds-font-body)' }}>{c.name}</strong>
                  <code style={{ font: 'var(--ds-text-data)', fontSize: 12 }}>{c.hex}</code>
                  <code style={{ font: 'var(--ds-text-data)', fontSize: 12, color: 'var(--ds-fg-muted)' }}>{c.token}</code>
                  <span style={{ font: 'var(--ds-text-body-sm)', fontSize: 13, color: 'var(--ds-fg-muted)' }}>{c.use}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const roles: Array<{ role: string; token: string; key: keyof (typeof themes)[ThemeName] }> = [
  { role: 'Page', token: '--ds-bg-page', key: 'bgPage' },
  { role: 'Surface', token: '--ds-bg-surface', key: 'bgSurface' },
  { role: 'Hover, raised background', token: '--ds-bg-hover', key: 'bgHover' },
  { role: 'Ghost button hover', token: '--ds-bg-ghost-hover', key: 'bgGhostHover' },
  { role: 'Field background', token: '--ds-bg-field', key: 'bgField' },
  { role: 'Image slot', token: '--ds-bg-slot', key: 'bgSlot' },
  { role: 'Disabled background', token: '--ds-bg-disabled', key: 'bgDisabled' },
  { role: 'Selected background', token: '--ds-bg-selected', key: 'bgSelected' },
  { role: 'Selected text', token: '--ds-fg-selected', key: 'fgSelected' },
  { role: 'Text', token: '--ds-fg-default', key: 'fgDefault' },
  { role: 'Muted text, placeholders', token: '--ds-fg-muted', key: 'fgMuted' },
  { role: 'Container border, dividers', token: '--ds-border-default', key: 'borderDefault' },
  { role: 'Control border', token: '--ds-border-control', key: 'borderControl' },
  { role: 'Outline tag border', token: '--ds-border-tag', key: 'borderTag' },
  { role: 'Container border on ink', token: '--ds-border-inverse', key: 'borderInverse' },
  { role: 'Control border on ink', token: '--ds-border-inverse-control', key: 'borderInverseControl' },
  { role: 'Danger text', token: '--ds-fg-danger', key: 'fgDanger' },
  { role: 'Danger background', token: '--ds-bg-danger', key: 'bgDanger' },
  { role: 'Solid danger background', token: '--ds-bg-danger-solid', key: 'bgDangerSolid' },
  { role: 'Solid danger text', token: '--ds-fg-danger-solid', key: 'fgDangerSolid' },
  { role: 'Accent hover', token: '--ds-bg-accent-hover', key: 'bgAccentHover' },
  { role: 'Text on accent', token: '--ds-fg-on-accent', key: 'fgOnAccent' },
  { role: 'Owner tag background', token: '--ds-bg-owner', key: 'bgOwner' },
  { role: 'Owner tag text and border', token: '--ds-fg-owner', key: 'fgOwner' },
  { role: 'Dialog overlay', token: '--ds-bg-overlay', key: 'bgOverlay' },
  { role: 'Focus ring', token: '--ds-focus-ring', key: 'focusRing' },
];

/** Both themes side by side, whatever the toolbar says: each panel sets its own `data-theme`. */
export function ThemeColors() {
  return (
    // sb-unstyled opts out of the Storybook docs typography
    <div className="sb-unstyled" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
      {(Object.keys(themes) as ThemeName[]).map((theme) => (
        <div key={theme} data-theme={theme} style={{ border: '3px solid var(--ds-border-default)', borderRadius: 20, padding: 24 }}>
          <h3 style={{ font: 'var(--ds-text-h3)', margin: '0 0 16px', color: 'inherit' }}>data-theme="{theme}"</h3>
          {roles.map((r) => (
            <div key={r.token} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: '2px solid var(--ds-border-default)' }}>
              <span style={{ flex: 'none', width: 36, height: 36, background: `var(${r.token})`, border: '2px solid var(--ds-border-control)', borderRadius: 6 }} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2, font: 'var(--ds-text-data)', fontSize: 12, overflowWrap: 'anywhere' }}>
                <span style={{ fontSize: 14 }}>{r.role}</span>
                <span style={{ color: 'var(--ds-fg-muted)' }}>{r.token}</span>
                <span style={{ color: 'var(--ds-fg-muted)' }}>{themes[theme][r.key]}</span>
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const typeScale: Array<{ name: string; token: string; sample: string; spec: string; tracking?: string }> = [
  { name: 'Display', token: '--ds-text-display', sample: 'Iron farm', tracking: 'var(--ds-tracking-display)', spec: 'Unbounded 900 · 88/0.95 · −4%' },
  { name: 'H1', token: '--ds-text-h1', sample: 'Server progress', tracking: 'var(--ds-tracking-title)', spec: 'Unbounded 800 · 56/1.05 · −2%' },
  { name: 'H2', token: '--ds-text-h2', sample: 'Wither skeleton perimeter', tracking: 'var(--ds-tracking-title)', spec: 'Unbounded 800 · 32/1.15 · −2%' },
  { name: 'H3', token: '--ds-text-h3', sample: 'Automatic storage', spec: 'Geist Pixel 400 · 24/1.2' },
  { name: 'Body L', token: '--ds-text-body-lg', sample: 'Farms at scale and redstone without cheats.', spec: 'Geist Pixel 400 · 20/1.55' },
  { name: 'Body', token: '--ds-text-body', sample: 'We cleared a 128-block area around the fortress.', spec: 'Geist Pixel 400 · 16/1.6' },
  { name: 'Data', token: '--ds-text-data', sample: 'x: [X] · y: [Y] · z: [Z] · [N] items/h', spec: 'Geist Pixel 400 · 14/1.5' },
  { name: 'Label', token: '--ds-text-label', sample: 'SEASON 1 · REDSTONE', tracking: 'var(--ds-tracking-label)', spec: 'Geist Pixel 400 · 12 · +12%' },
];

export function TypeScale() {
  return (
    <div style={{ background: 'var(--ds-bg-surface)', color: 'var(--ds-fg-default)', border: '3px solid var(--ds-border-default)', borderRadius: 24, padding: '8px 32px' }}>
      {typeScale.map((t, i) => (
        <div
          key={t.token}
          style={{
            display: 'grid',
            gridTemplateColumns: '200px minmax(0, 1fr)',
            gap: 24,
            alignItems: 'baseline',
            padding: '18px 0',
            borderTop: i ? '2px solid var(--ds-border-default)' : 'none',
          }}
        >
          <span style={{ font: 'var(--ds-text-data)', fontSize: 12, color: 'var(--ds-fg-muted)' }}>
            {t.name}
            <br />
            {t.spec}
            <br />
            {t.token}
          </span>
          <span
            style={{
              font: `var(${t.token})`,
              letterSpacing: t.tracking,
            }}
          >
            {t.sample}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SpacingScale() {
  const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    // Storybook keeps the docs page white in both themes, so text placed directly on it stays ink
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--ds-color-ink)' }}>
      {steps.map((s) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 16, font: 'var(--ds-text-data)', fontSize: 13 }}>
          <code style={{ width: 120 }}>--ds-space-{s}</code>
          <span style={{ width: `var(--ds-space-${s})`, height: 16, background: 'var(--ds-color-accent)', border: '2px solid var(--ds-border-default)', flex: 'none' }} />
        </div>
      ))}
    </div>
  );
}

export function RadiiAndShadows() {
  const radii = ['chip', 'control', 'card', 'panel'];
  const shadows = ['rest', 'raised', 'pressed'];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, color: 'var(--ds-color-ink)' }}>
      {radii.map((r) => (
        <div key={r} style={{ display: 'flex', flexDirection: 'column', gap: 8, font: 'var(--ds-text-data)', fontSize: 12 }}>
          <div style={{ width: 140, height: 72, background: 'var(--ds-bg-danger)', border: '3px solid var(--ds-border-default)', borderRadius: `var(--ds-radius-${r})` }} />
          --ds-radius-{r}
        </div>
      ))}
      {shadows.map((s) => (
        <div key={s} style={{ display: 'flex', flexDirection: 'column', gap: 8, font: 'var(--ds-text-data)', fontSize: 12 }}>
          <div style={{ width: 140, height: 72, background: 'var(--ds-bg-surface)', border: '3px solid var(--ds-border-default)', borderRadius: 14, boxShadow: `var(--ds-shadow-${s})` }} />
          --ds-shadow-{s}
        </div>
      ))}
    </div>
  );
}

export function IconGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 16 }}>
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            height: 104,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            background: 'var(--ds-bg-surface)',
            color: 'var(--ds-fg-default)',
            border: '3px solid var(--ds-border-default)',
            borderRadius: 20,
            font: 'var(--ds-text-label)',
          }}
        >
          <Icon name={name} />
          {name}
        </div>
      ))}
    </div>
  );
}
