import {
  Badge,
  Button,
  Card,
  ProjectCard,
  ThemeToggle,
} from '../components/common';
import { useTheme } from '../hooks/useTheme';
import './DesignSystemPreview.css';

const COLOR_TOKENS = [
  { name: 'Canvas', token: '--bg-canvas', value: 'var(--bg-canvas)' },
  { name: 'Surface', token: '--bg-surface', value: 'var(--bg-surface)' },
  { name: 'Elevated', token: '--bg-surface-elevated', value: 'var(--bg-surface-elevated)' },
  { name: 'Primary Text', token: '--text-primary', value: 'var(--text-primary)' },
  { name: 'Accent Blue', token: '--accent-blue', value: 'var(--accent-blue)' },
  { name: 'Accent Cyan', token: '--accent-cyan', value: 'var(--accent-cyan)' },
  { name: 'Accent Purple', token: '--accent-purple', value: 'var(--accent-purple)' },
  { name: 'Accent Gradient', token: '--accent-gradient', value: 'var(--accent-gradient)' },
];

const SPACING_TOKENS = [
  { token: '--space-2', px: '8px', size: 'var(--space-2)' },
  { token: '--space-4', px: '16px', size: 'var(--space-4)' },
  { token: '--space-6', px: '24px', size: 'var(--space-6)' },
  { token: '--space-8', px: '32px', size: 'var(--space-8)' },
  { token: '--space-12', px: '48px', size: 'var(--space-12)' },
  { token: '--space-16', px: '64px', size: 'var(--space-16)' },
];

function WireframePreview({ alt = false }) {
  return (
    <div className={`ds-mock ${alt ? 'ds-mock--alt' : ''}`} aria-hidden="true">
      <div className="ds-mock__bar">
        <span className="ds-mock__dot" />
        <span className="ds-mock__dot" />
        <span className="ds-mock__dot" />
      </div>
      <div className="ds-mock__panel">
        <div className="ds-mock__block ds-mock__lines">
          <span className="ds-mock__line ds-mock__line--accent" />
          <span className="ds-mock__line" />
          <span className="ds-mock__line ds-mock__line--short" />
        </div>
        <div
          className={`ds-mock__block ${alt ? '' : 'ds-mock__block--accent'} ds-mock__lines`}
        >
          <span className="ds-mock__line ds-mock__line--short" />
          <span className="ds-mock__line" />
          <span className="ds-mock__line" />
          <span className="ds-mock__line ds-mock__line--accent" />
        </div>
      </div>
    </div>
  );
}

export function DesignSystemPreview() {
  const { theme } = useTheme();

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="ds-brand">
            <span className="ds-brand__mark" aria-hidden="true">
              DS
            </span>
            <span>Portfolio Design System</span>
          </a>

          <nav className="ds-nav" aria-label="Design system sections">
            <a href="#colors">Colors</a>
            <a href="#typography">Typography</a>
            <a href="#controls">Controls</a>
            <a href="#cards">Cards</a>
            <a href="#layout">Layout</a>
          </nav>

          <div className="cluster">
            <Badge variant="accent">{theme} mode</Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top">
        {/* Intro Hero */}
        <section className="section section--lg bg-grid-pattern">
          <div className="container">
            <div className="stack stack--lg" style={{ maxWidth: '46rem' }}>
              <div className="cluster animate-fade-up" style={{ '--delay': '0ms' }}>
                <Badge variant="status" showDot>
                  Foundation Ready
                </Badge>
                <Badge>v1.0 Tokens</Badge>
              </div>

              <div className="stack animate-fade-up" style={{ '--delay': '70ms' }}>
                <h1 className="text-display">
                  Minimal dark aesthetics,{' '}
                  <span className="text-gradient">built as a system.</span>
                </h1>
                <p className="text-body-lg">
                  Reusable CSS variables, fluid typography, elevation, motion,
                  and responsive layout primitives ready for your portfolio
                  content.
                </p>
              </div>

              <div className="cluster animate-fade-up" style={{ '--delay': '140ms' }}>
                <Button variant="primary" size="lg" href="#cards">
                  Inspect Components
                </Button>
                <Button variant="secondary" size="lg" href="#colors">
                  Explore Tokens
                </Button>
                <Button variant="ghost" size="lg" href="#layout">
                  Grid System
                </Button>
              </div>
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* Color Palette */}
        <section id="colors" className="section">
          <div className="container">
            <header className="section-header">
              <span className="eyebrow">01 / Colors &amp; Surfaces</span>
              <h2 className="text-h2">Navy charcoal canvas with restrained accents</h2>
              <p className="text-secondary">
                All color tokens adapt automatically between the default dark
                theme and the alternate light theme using{' '}
                <code>data-theme</code> attributes.
              </p>
            </header>

            <div className="grid grid--4 grid--gap-sm">
              {COLOR_TOKENS.map((swatch) => (
                <div key={swatch.token} className="ds-swatch">
                  <div
                    className="ds-swatch__color"
                    style={{ background: swatch.value }}
                  />
                  <div>
                    <div className="ds-swatch__name">{swatch.name}</div>
                    <div className="ds-swatch__token">{swatch.token}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* Typography */}
        <section id="typography" className="section">
          <div className="container">
            <header className="section-header">
              <span className="eyebrow">02 / Typography</span>
              <h2 className="text-h2">Inter &amp; JetBrains Mono scale</h2>
              <p className="text-secondary">
                Fluid <code>clamp()</code> sizing keeps headings balanced across
                desktop, tablet, and mobile viewports.
              </p>
            </header>

            <Card>
              <div className="ds-type-row">
                <span className="ds-type-meta">--text-display</span>
                <span className="text-display">Display Headline</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">--text-h1</span>
                <span className="text-h1">Primary Section Title</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">--text-h2</span>
                <span className="text-h2">Secondary Heading</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">--text-h3</span>
                <span className="text-h3">Card &amp; Subsection Title</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">--text-body-lg</span>
                <span className="text-body-lg">
                  Lead paragraph copy designed for crisp legibility and generous
                  line height across dark surfaces.
                </span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">--font-mono</span>
                <span className="eyebrow">Eyebrow / Metadata / Tech Tags</span>
              </div>
            </Card>
          </div>
        </section>

        <hr className="divider" />

        {/* Controls: Buttons & Badges */}
        <section id="controls" className="section">
          <div className="container">
            <header className="section-header">
              <span className="eyebrow">03 / Controls</span>
              <h2 className="text-h2">Buttons, badges &amp; interactive states</h2>
              <p className="text-secondary">
                Hover and focus states use subtle lift, border contrast, and
                soft glow transitions.
              </p>
            </header>

            <div className="grid grid--2">
              <Card>
                <h3 className="card__title">Button Variants</h3>
                <div className="cluster">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                </div>
                <h3 className="card__title" style={{ marginTop: 'var(--space-3)' }}>
                  Button Sizes
                </h3>
                <div className="cluster">
                  <Button variant="secondary" size="sm">
                    Small
                  </Button>
                  <Button variant="secondary" size="md">
                    Medium
                  </Button>
                  <Button variant="secondary" size="lg">
                    Large
                  </Button>
                </div>
              </Card>

              <Card>
                <h3 className="card__title">Badges &amp; Tags</h3>
                <div className="cluster">
                  <Badge>Neutral Badge</Badge>
                  <Badge variant="accent">Accent Badge</Badge>
                  <Badge variant="status" showDot>
                    Status Indicator
                  </Badge>
                </div>
                <h3 className="card__title" style={{ marginTop: 'var(--space-3)' }}>
                  Technology Tag Group
                </h3>
                <div className="tag-group">
                  <span className="tag">React</span>
                  <span className="tag">TypeScript</span>
                  <span className="tag">CSS Architecture</span>
                  <span className="tag">Performance</span>
                  <span className="tag">Accessibility</span>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* Cards & Project Cards */}
        <section id="cards" className="section">
          <div className="container">
            <header className="section-header">
              <span className="eyebrow">04 / Surface &amp; Project Cards</span>
              <h2 className="text-h2">Clean card hierarchy &amp; layouts</h2>
              <p className="text-secondary">
                Generic layout shells showing hover elevation, subtle gradient
                borders, and aligned footers—ready for real project entries.
              </p>
            </header>

            <div className="stack stack--lg">
              <div className="grid grid--3">
                <Card variant="interactive">
                  <span className="eyebrow">Interactive</span>
                  <h3 className="card__title">Standard Surface</h3>
                  <p className="card__description">
                    Crisp hairline border and subtle lift on hover for skills,
                    capabilities, or experience highlights.
                  </p>
                </Card>

                <Card variant="glass">
                  <span className="eyebrow">Glass</span>
                  <h3 className="card__title">Frosted Surface</h3>
                  <p className="card__description">
                    Translucent backdrop blur ideal for overlays, navigation
                    bars, and floating panels.
                  </p>
                </Card>

                <Card variant="featured">
                  <span className="eyebrow">Featured</span>
                  <h3 className="card__title">Gradient Border</h3>
                  <p className="card__description">
                    Layered cyan-to-purple hairline border reserved for a
                    highlighted callout or featured case study.
                  </p>
                </Card>
              </div>

              <div className="grid grid--2 grid--gap-lg">
                <ProjectCard
                  preview={<WireframePreview />}
                  category="Project Category"
                  year="2026"
                  title="Project Card Layout A"
                  summary="Placeholder summary demonstrating clean media framing, metadata spacing, bottom-aligned tag groups, and action triggers."
                  tags={['Tag One', 'Tag Two', 'Tag Three']}
                  actions={
                    <>
                      <Button variant="primary" size="sm">
                        Primary Action
                      </Button>
                      <Button variant="outline" size="sm">
                        Secondary Link
                      </Button>
                    </>
                  }
                />

                <ProjectCard
                  preview={<WireframePreview alt />}
                  category="Project Category"
                  year="2026"
                  title="Project Card Layout B"
                  summary="Consistent equal-height card geometry ensures actions and technology tags stay cleanly aligned across responsive columns."
                  tags={['Tag One', 'Tag Two', 'Tag Three', 'Tag Four']}
                  actions={
                    <>
                      <Button variant="secondary" size="sm">
                        Case Study
                      </Button>
                      <Button variant="ghost" size="sm">
                        Details
                      </Button>
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* Responsive Grid & Spacing */}
        <section id="layout" className="section">
          <div className="container">
            <header className="section-header">
              <span className="eyebrow">05 / Grid &amp; Spacing</span>
              <h2 className="text-h2">Responsive containers &amp; rhythm</h2>
              <p className="text-secondary">
                Utility classes collapse cleanly from 4 → 2 → 1 columns across
                desktop, tablet, and mobile breakpoints.
              </p>
            </header>

            <div className="stack stack--lg">
              <div className="grid grid--4 grid--gap-sm">
                <div className="ds-grid-cell">.grid--4 / Col 1</div>
                <div className="ds-grid-cell">.grid--4 / Col 2</div>
                <div className="ds-grid-cell">.grid--4 / Col 3</div>
                <div className="ds-grid-cell">.grid--4 / Col 4</div>
              </div>

              <div className="grid grid--3 grid--gap-sm">
                <div className="ds-grid-cell">.grid--3 / Col 1</div>
                <div className="ds-grid-cell">.grid--3 / Col 2</div>
                <div className="ds-grid-cell">.grid--3 / Col 3</div>
              </div>

              <Card>
                <h3 className="card__title">Spacing Scale</h3>
                <div className="stack stack--sm">
                  {SPACING_TOKENS.map((item) => (
                    <div key={item.token} className="ds-space-row">
                      <span className="ds-type-meta">{item.token}</span>
                      <span className="ds-type-meta">{item.px}</span>
                      <div
                        className="ds-space-bar"
                        style={{ width: `calc(${item.size} * 3)` }}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="ds-footer">
        <div className="container cluster cluster--between">
          <span>Design System Preview — Portfolio content not added yet.</span>
          <span className="text-mono" style={{ fontSize: 'var(--text-xs)' }}>
            Dark / Light CSS Variable Theme System
          </span>
        </div>
      </footer>
    </>
  );
}
