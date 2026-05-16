# King Context Landing Page Design System

This file documents the current visual system for continuing development of the Astro-based King Context landing page.

## Project Rules

- Output is an Astro static page in `src/pages/index.astro`.
- Global CSS lives in `src/styles/global.css`.
- No client-side JavaScript or component libraries.
- Google Fonts import is allowed.
- Keep the page dark-only. Do not add a theme toggle.
- Do not use Inter. The typography is Geist and Geist Mono only.
- Do not use decorative emoji.
- Do not use Lucide, Heroicons, Phosphor, or similar icon libraries for category/use-case icons.
- Avoid marketing hype. Copy should stay technical, restrained, and README-like.

## Visual Direction

Style: dark terminal engineering blueprint.

The page should feel like a modern IDE/technical diagram: continuous grid, thin borders, modular cells, and restrained saturated accents. Think steel.dev, Linear, Vercel docs, Geist UI, Resend changelog.

Core principles:

- Use borders and grid lines for structure, not shadows.
- Use saturated accents sparingly.
- Keep surfaces dry and technical.
- Prefer asymmetric technical layouts over centered marketing sections.
- Components should look like cells in a larger engineering drawing.

## Color Tokens

Use these exact colors unless there is a strong reason to add a new token.

```css
--bg: #0F0F0F;
--card: #161615;
--nav: #111110;
--border: #232323;
--text: #EEEEEC;
--muted: #A1A09A;
--faint: #7C7B74;

--yellow: #F5D90A;
--green: #30A46C;
--cyan: #68DDFD;
--pink: #D6409F;
--purple: #9E8CFC;
--red: #E5484D;
--blue: #0091FF;
--tan: #C2A878;
--orange: #F76808;
--black: #161616;

--code-keyword: #FF7B72;
--code-string: #A5D6FF;
--code-comment: #8B949E;
--code-definition: #D2A8FF;
--code-property: #79C0FF;
--code-plain: #E6EDF3;
```

Use `#232323` as the primary border everywhere.

## Typography

Fonts:

- Body: `Geist`, `system-ui`, `sans-serif`
- Mono/code: `Geist Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace`

Base:

- Body: `16px / 24px`, weight `400`
- Mono: `12px / 16px`, weight `400`

Headings:

- H1: target `56px / 60px`, weight `500`; current implementation uses `clamp(42px, 5vw, 56px)` with `line-height: 1.07`.
- H2: target `32px / 40px`, weight `500`; current implementation uses `clamp(28px, 3vw, 32px)`.
- H3: `24px / 24px`, weight `500`.

Original direction calls for negative letter spacing:

- H1: `-1.2px`
- H2: `-1px`
- H3: `-0.7px`

If continuing polish, add those values consistently to headings.

## Layout System

Outer page:

- `.page`: `width: min(1440px, 100%)`, centered, `padding: 24px`.
- Body background uses an 80px engineering grid:

```css
background:
  linear-gradient(var(--border) 1px, transparent 1px),
  linear-gradient(90deg, var(--border) 1px, transparent 1px),
  var(--bg);
background-size: 80px 80px;
```

Shell:

- `.shell`: `border: 1px solid var(--border)`, dark translucent background.
- Most major sections have `border: 1px solid var(--border)` and `border-bottom: 0` so sections stack as a continuous grid.

Spacing:

- Macro gaps: `32px`
- Card gaps: `24px`
- Related elements: `16px`
- Card/section internal padding: `24px`

Responsive rules:

- At `max-width: 1180px`, the hero becomes one column.
- At `max-width: 820px`, major grids collapse to one column.
- Always check mobile for text wrapping and horizontal overflow.

## Navbar

Navbar is sticky and floats inside the grid.

Current behavior:

- `.nav-wrap`: `position: sticky`, `top: 24px`, `z-index: 50`.
- `.navbar`: grid with logo, inline links, GitHub button, Install CTA.
- Background: `#111110`.
- Border: `1px solid #232323`.
- Height: `64px`.

Logo:

- Geometric SVG `K` inside a `34px` square.
- Square background `var(--card)`, border `var(--border)`.
- Favicon uses the same geometric `K` as an inline SVG data URL in the HTML `<head>`.

Links:

- Inline: `Docs · Benchmarks · Cookbooks · Blog · GitHub`.
- Muted text, separators in tertiary color.

GitHub nav button:

- White pill with `border-radius: 1000px`.
- Text: `GitHub`.
- Include inline GitHub SVG.
- Do not show star count.

## Buttons

Base:

- `min-height: 40px`
- `padding: 0 16px`
- `border: 1px solid var(--border)`
- `border-radius: 6px`
- `font-size: 14px`
- `font-weight: 500`
- No shadows.

Primary CTA:

- Background `#F5D90A`
- Border `#F5D90A`
- Text `#161616`

Square command CTA:

- Use `.button.primary.square.mono`
- `border-radius: 0`

## Hero

Hero is a two-column split:

```css
grid-template-columns: minmax(390px, 0.62fr) minmax(720px, 1.38fr);
gap: 24px;
padding: 24px;
```

Left side:

- A bordered card with H1, subtitle, CTAs.
- Background `var(--card)`.
- Minimum height `476px`.
- Use the same technical surface language as terminal/editor panels: internal `48px` grid, dark vertical/side overlay, no shadows.
- Current left hero column is intentionally wider than the first draft so the command CTA and `Read Docs` can sit on one row on desktop.
- Include the mono context label `KING_CONTEXT / LOCAL_RETRIEVAL_LAYER` above the H1.
- The install CTA may show a CSS pseudo `$` prompt, but the actual HTML text should remain `npx @king-context/cli init`.

Right side:

- Animated terminal workflow mockup.
- The terminal should nearly touch the right edge of the hero cell while maintaining the `24px` section padding.
- Current `.workflow-terminal`: `width: 100%`, `height: 476px`, border `1px solid var(--border)`, radius `16px`.

Terminal style:

- Title bar height: `38px`.
- Three neutral dots: `#3A3A3A`, not macOS red/yellow/green.
- Internal grid overlay: `48px` grid, border color at `0.36` opacity.
- Vertical black overlay: `rgba(15,15,15,0.8) -> transparent -> rgba(15,15,15,0.8)`.
- Lines animate with CSS only using `terminalRow`.
- Cursor blinks using `cursorBlink`.

Workflow content currently simulates:

```txt
npx @king-context/cli init
king-scrape https://docs.stripe.com --name stripe --yes
metadata: keywords, use_cases, tags, priority
kctx search "authentication" --doc stripe
kctx read stripe authentication --preview
kctx grep "Bearer" --doc stripe --context 3
kctx install stripe@v1
```

Keep these commands verbatim.

## Code / Metadata Editor

The `How it works` metadata block should match the hero terminal language, not a generic code card.

Current pattern:

- `.code-card`: `border: 1px solid var(--border)`, `border-radius: 16px`, `background: var(--card)`, no shadow.
- Title bar: same `38px` title bar and three neutral `#3A3A3A` dots as terminal mockups.
- Internal grid starts below the title bar, uses a `48px` grid, and sits under the code.
- Apply the vertical black overlay `rgba(15,15,15,0.8) -> transparent -> rgba(15,15,15,0.8)`.
- JSON text uses IDE-style token spans:
  - properties: `--code-property` / `#79C0FF`
  - strings: `--code-string` / `#A5D6FF`
  - punctuation/braces: `--code-plain` / `#E6EDF3`
  - commas: `--code-comment` / `#8B949E`
- Keep the metadata values verbatim from the README/prompt.
- The adjacent explanation cards should use the same bordered grid-overlay language so the whole section reads as one engineering panel.

## Stats Row

Three columns with vertical borders:

- `3.2x` Less Tokens Per Query
- `170x` Faster Metadata Lookup
- `100%` Correct Facts (no hallucinations)

Use large numbers, muted labels, and continuous section borders.

## Use Case Cards

Grid:

- Desktop: `repeat(4, 1fr)`
- Tablet: `repeat(2, 1fr)`
- Mobile: `1fr`

Card:

- Background `var(--card)`
- Border `1px solid var(--border)`
- Radius `16px`
- Padding `24px`
- No shadows.
- Add subtle internal `32px` grid overlay.
- Command/descriptive text inside use-case cards should render as a small mono panel with border and dark background.
- Do not add colored top accent lines; keep color emphasis in the pixel icons.

Category icons:

- Must be pixel-art 4x4 grids.
- Each square is `4px`.
- Grid gap is `4px`.
- Current icon cell is `44px x 44px` with `7px` padding, category-tinted border, and a subtle category-tinted dark background.
- Use `.off { opacity: 0.14 }` for inactive pixels.
- Do not replace with icon libraries.

Use-case colors:

- Vendor docs scraping: green
- Open web research: cyan
- Internal runbooks: yellow
- ADR memory: purple
- Code agents: pink
- Content pipelines: red
- IDE integrations: tan
- Self-evolving retrieval: orange

## Code Blocks

Use `.code-card` and `<pre class="mono"><code>`.

Code card:

- Background `#0D1117`
- Border `1px solid var(--border)`
- Radius `14px`

Syntax colors:

- keyword: `#FF7B72`
- string: `#A5D6FF`
- comment: `#8B949E` italic
- definition: `#D2A8FF`
- property: `#79C0FF`
- plain: `#E6EDF3`

## Tables

Benchmark tables must stay square-cornered.

Rules:

- No border radius on benchmark tables or benchmark cards.
- Benchmark cards use the terminal/editor language: title bar, three neutral dots, internal grid, vertical black overlay.
- Wrapper/card border: `1px solid var(--border)`.
- Add a compact `.bench-summary` row above the table for key values from that round.
- Summary chips are mono, uppercase labels, green King Context values.
- `border-collapse: collapse`.
- Horizontal rows: `1px solid var(--border)`.
- Vertical column borders: `1px solid var(--border)`.
- King Context numbers: green `#30A46C`.
- Context7 numbers: muted red based on `#E5484D`.
- Tables should fit their benchmark card on desktop; avoid unnecessary horizontal scroll.

Benchmarks currently documented:

Round 1 MCP vs MCP:

- King Context: `968 tokens`, `1.15ms metadata`, `97.83ms fulltext`, `0 duplicates`, `3.2 relevance`, `4.4 implementability`
- Context7: `3125`, `200-500ms`, `11 duplicates`, `2.8`, `4.0`

Round 2 Skill vs Skill:

- King Context: `1064 médio`, `901 mediana`, `38/38 correct (100%)`, `0.0 hallucinations`, `4.79 quality`
- Context7: `1896 médio`, `1750 mediana`, `32/38 (84%)`, `0.33 hallucinations`, `3.46 quality`

Keep benchmark values verbatim.

## Cookbook Card

Current asset:

```txt
assets/vadelo-ebook-factory.png
```

Image details:

- Generated raster image.
- Size: `2048 x 768`.
- Style: retro anime concept-art, pixel-dithered/halftone, technical ebook factory, blue/cyan with yellow and violet accents.
- Used for `ebook-factory by @Vadelo`.

Card layout:

```css
grid-template-columns: minmax(430px, 0.58fr) 1fr;
min-height: 320px;
```

Current visual pattern:

- The image side includes a technical title strip labeled `EBOOK_FACTORY_PREVIEW`.
- The body side uses a subtle `40px` grid overlay and vertical black overlay, matching terminal/editor panels.
- Include mono metadata chips: `Content pipeline`, `King Context`, `@Vadelo`.
- The GitHub action button should use `.button.github`: white background `#EEEEEC`, black text, inline GitHub SVG.

Image rules:

```css
object-fit: cover;
object-position: 48% 50%;
filter: saturate(1.04) contrast(1.04);
```

The `.cookbook-media::after` overlay uses the standard vertical black overlay:

```css
linear-gradient(180deg, rgba(15,15,15,0.8), rgba(15,15,15,0), rgba(15,15,15,0.8))
```

## Final CTA Background

Current asset:

```txt
assets/final-cta-bg.png
```

Image details:

- Generated raster image.
- Size: `2202 x 714`.
- Style: wide retro anime/pixel-dithered retrieval landscape.
- No text, no people, no UI chrome.
- Designed to sit behind text with a black overlay.

Current CSS:

```css
background:
  linear-gradient(rgba(15, 15, 15, 0.58), rgba(15, 15, 15, 0.58)),
  linear-gradient(180deg, rgba(15,15,15,0.86), rgba(15,15,15,0.18), rgba(15,15,15,0.86)),
  url("assets/final-cta-bg.png") center / cover no-repeat,
  var(--card);
```

The first overlay controls overall darkness. Lower it if the image needs to be more visible; raise it if text loses contrast.

The second overlay protects the top and bottom edges while allowing the center to show.

Install command box:

- Background: `rgba(17, 17, 16, 0.86)`
- Border: `1px solid var(--border)`
- Text: `var(--yellow)`
- `backdrop-filter: blur(2px)`

## Generated Image Style

Use this style for future generated bitmap assets:

- Retro anime concept art.
- Cinematic matte painting.
- Heavy ordered dithering / halftone pixel texture.
- Faint scanline or CRT texture.
- Dark technical atmosphere.
- Deep navy and cyan base.
- Small King Context yellow highlights.
- Restrained violet accents.
- No readable text unless explicitly needed.
- No logos.
- No flat vector art.
- No photorealism.
- No emoji.
- No bright rainbow gradients.

Useful prompt template:

```txt
Create a wide cinematic pixel-dithered illustration for a dark technical landing page.
Style: retro anime concept art, cinematic matte painting, dense ordered dithering / halftone pixel texture, subtle scanline texture.
Palette: deep navy, electric cyan, saturated blue, small #F5D90A yellow highlights, restrained violet accents, dark foreground silhouettes.
Composition: wide banner, strong atmospheric depth, center kept calm for typography if used as a background.
Constraints: no readable text, no logos, no UI chrome, no emoji, no flat vector style, no photorealistic photo look, no rainbow gradients.
```

For section backgrounds:

- Keep the center darker and lower contrast.
- Put brightest details on edges or lower third.
- Use overlay in CSS instead of baking a black fade into the image.

For thumbnail/card images:

- Make the subject readable at small size.
- Use wide aspect ratios around `16:6` or `21:6`.
- Favor strong silhouettes and luminous details.

## Existing Asset Inventory

```txt
assets/vadelo-ebook-factory.png
assets/final-cta-bg.png
```

Do not delete generated originals under `/Users/dean/.codex/generated_images/`; project copies live in `assets/`.

## Scraper Providers

Provider cards follow the terminal/editor panel language.

Current pattern:

- `.providers`: two-column grid with `24px` gap; collapses to one column on mobile.
- `.provider-card`: `border: 1px solid var(--border)`, `border-radius: 16px`, `background: var(--card)`, no shadows.
- Each provider card has a `38px` `.titlebar` with neutral dots and an uppercase provider id:
  - `FIRECRAWL_PROVIDER`
  - `CRAWL4AI_PROVIDER`
- Body uses a subtle `40px` grid overlay plus the standard vertical black overlay.
- Use mono metadata chips before the heading:
  - Firecrawl: `cloud`, `zero-config`, `docs scraping`
  - Crawl4AI: `local`, `beta`, `controlled crawl`
- Snippets should render like terminal lines:
  - `SCRAPE_PROVIDER=firecrawl`
  - `SCRAPE_PROVIDER=crawl4ai`
  - `$ king-scrape https://docs.stripe.com --name stripe --yes`
- Keep provider names and command text verbatim.

## Footer

Footer is a three-column technical footer with brand, platform links, and community links.

Current additions:

- Brand column includes the King Context brand and a mono credit chip.
- Credit chip text: `dev by deandevz with ☕️`.
- `.dev-credit`: bordered mono chip, uppercase muted copy, `deandevz` in `var(--yellow)`.
- The coffee emoji is intentional here because the user explicitly requested it; avoid adding other decorative emoji elsewhere.

## Content Rules

Technical names must remain verbatim:

- `king-scrape`
- `kctx`
- `ADR`
- `MCP`
- `Crawl4AI`
- `Firecrawl`
- `Context7`

Commands currently used:

```txt
npx @king-context/cli init
king-scrape https://docs.stripe.com --name stripe --yes
king-research "prompt engineering techniques" --high --yes
kctx search "authentication" --doc stripe
kctx read stripe authentication --preview
kctx grep "Bearer" --doc stripe --context 3
kctx adr
kctx install stripe@v1
```

Tone:

- Dry and technical.
- Avoid phrases like "Get Started Today!", "Revolutionary AI", or "Game-changer".
- Preferred phrases: "Local first, token efficient, open source." and "Stop dumping. Start retrieving."

## Anti-Patterns

Do not add:

- Light mode.
- Theme toggle.
- Inter or Inter Tight.
- Colored shadows or glows.
- Soft card shadows.
- Decorative blobs, orbs, mesh gradients, bokeh backgrounds.
- Emoji decoration.
- Icon libraries for category icons.
- Rounded cards above `16px`.
- Rounded benchmark tables.
- Large hero sections that feel like marketing pages.
- New invented benchmark numbers.

## QA Checklist Before Finishing Changes

Run a local static server and inspect the page:

```bash
python3 -m http.server 8000
```

Check:

- No horizontal overflow on desktop and mobile.
- Navbar remains sticky and readable.
- Hero terminal is not clipped.
- Animated terminal final line is visible.
- Buttons do not wrap unexpectedly on desktop.
- Generated images load from `assets/`.
- CTA background keeps text readable.
- Benchmark tables are square-cornered.
- No accidental JavaScript was added.
- HTML still parses.

Quick HTML parse:

```bash
python3 - <<'PY'
from html.parser import HTMLParser
from pathlib import Path
HTMLParser().feed(Path('index.html').read_text())
print('html parsed ok')
PY
```
