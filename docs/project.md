# Coffee Space — Landing Page

> Portfolio project: a responsive landing page for **Coffee Space**, a modern urban coffee shop in the style of Lisbon with fragrant, minimalist pastry.
> Phase 1 is **design only** in Figma, until the design is ready for developer handoff. Phase 2 is development (Git, Vite + TypeScript).
> This file is the single source of truth. Keep it updated as you go.

---

## 1. Project overview

|                   |                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Goal**          | Design and build a responsive one-page website for Coffee Space and add it to my portfolio.                                                                                                                                                                                                                                                                                  |
| **Concept**       | One idea runs through the whole page: on scroll, an animation turns a **coffee bean into a cappuccino with beautiful latte art**.                                                                                                                                                                                                                                            |
| **Funnel**        | **TOFU** (attention) → **MOFU** (warm-up) → **BOFU** (action)                                                                                                                                                                                                                                                                                                                |
| **Mood**          | Modern urban café, Lisbon style: bottle-green tiles, concrete and stone, warm coffee tones, plants, calm light, minimalist pastry.                                                                                                                                                                                                                                           |
| **Typography**    | Thin, aesthetic, but readable.                                                                                                                                                                                                                                                                                                                                               |
| **Visual style**  | Chosen hero: **A "Object"** (Figma page Versions), inspired by [Mr.BLACK](https://mrblack-case.dolganev.com/). One realistic hero object (the bean → cappuccino) on a paper background, editorial asymmetric layout, mono labels, text CTAs, hairline dividers, huge cropped wordmark. No "AI look": no centered symmetry, no flat clip-art, no pill buttons, no soft blobs. |
| **Language**      | English (all content, docs and code).                                                                                                                                                                                                                                                                                                                                        |
| **Hosting**       | GitHub Pages (phase 2)                                                                                                                                                                                                                                                                                                                                                       |
| **Learning mode** | I build it myself. Each milestone has tasks, concepts to learn and "done when" criteria.                                                                                                                                                                                                                                                                                     |

### Working rules

- Phase order: **Figma design first**. Git and code start only when the design is handoff-ready.
- All design decisions (colors, type, components) start in Figma: [Coffee Space Figma file](https://www.figma.com/design/5bpjdf8oJzu7cb3ZqIqrt1/Coffee-Space).
- Claude does only what I ask and asks first before adding anything unplanned.

### Success criteria

- Figma: every color, text and spacing uses variables or styles; components with variants and auto layout; Desktop / Tablet / Mobile frames; prototype of the bean → cappuccino story; handoff notes.
- Code (phase 2): matches Figma at 375 / 768 / 1440 px; Lighthouse Performance ≥ 90, Accessibility ≥ 95; keyboard accessible; TypeScript strict, no `any`; live on GitHub Pages.

---

## 2. Page structure: TOFU → MOFU → BOFU

The bean → cappuccino animation is the storyline. Each stage of the drink belongs to a stage of the funnel.

| Funnel               | Section                              | Goal                                         | Animation stage                      |
| -------------------- | ------------------------------------ | -------------------------------------------- | ------------------------------------ |
| **TOFU — Attention** | Header / Navigation                  | Orientation, "Visit us" CTA                  | —                                    |
|                      | Hero                                 | Hook: strong headline, the Coffee Space mood | 1. Whole coffee bean                 |
| **MOFU — Warm-up**   | Our story (Lisbon urban café)        | Build trust and atmosphere                   | 2. Bean cracks / is ground           |
|                      | Coffee menu                          | Show the craft and the offer                 | 3. Espresso shot pours               |
|                      | Pastry                               | Minimalist pastry, appetite                  | 4. Steamed milk / crema              |
|                      | The space (gallery)                  | Show the interior: tiles, concrete, plants   | —                                    |
|                      | Reviews                              | Social proof                                 | —                                    |
| **BOFU — Action**    | Visit us (address, hours, map) + CTA | Make the visit easy                          | 5. Cappuccino with latte art (final) |
|                      | Newsletter / offer                   | Capture contact                              | —                                    |
|                      | Footer                               | Links, socials                               | —                                    |

> Built in Figma (Landing Page → `Desktop 1440 — Coffee Space`; Mobile & Tablet Version → `Tablet 768`, `Mobile 375`). Order: 01 Hero (bean) · 02 Story (ground) · 03 Menu, dark (espresso) · 04 Pastry, green (milk) · 05 The space · 06 Reviews (3 quotes) · 07 Visit (cappuccino, address, hours, map) · 08 Offer, green (voucher form) · 09 Footer, dark.
> Example data (not real): address "Rua Example 12, Lisboa", email hello@coffeespace.example, reviews by Ana M., Tomás R., Lena K., drawn example map.

### Animation notes (for design and later code)

- Stage images 03–05 show the SAME cup from the same 35° angle, so the morph reads as one object.
- Figma prototype 1 (click): frames `Proto 01–05`, every frame holds all 5 stage layers with identical names; only opacity/scale differ. On click → Smart Animate, ease in-out, 800 ms; flow "Bean → Cappuccino".
- Figma prototype 2 (scroll): `Scroll prototype — Desktop 1440`, overflow vertical; sections interleaved with `Sticky stage 01–05` layers set to Position: Sticky; the next opaque section covers the previous stage. Flow "Scroll — Bean → Cappuccino".
- In code (decided at handoff): each section has `data-stage="1…5"`; `IntersectionObserver` (threshold ≈ 0.5) switches the stage of one sticky object; crossfade + scale 0.9 → 1, 800 ms ease-in-out. On tablet / mobile the stage image sits inside its section (no sticky object).
- Respect `prefers-reduced-motion`: show the static stage images instead.

---

## 3. Design system (Figma variables → CSS tokens)

Naming in Figma variables and CSS variables must match, e.g. Figma `color/green/500` → CSS `--color-green-500`.

### Colors (approved)

| Token                | Hex       | Usage                                                                             |
| -------------------- | --------- | --------------------------------------------------------------------------------- |
| `color/green/700`    | `#1F4A1A` | Large green blocks (Lisbon tile green)                                            |
| `color/green/500`    | `#2E7824` | **Accent**: buttons, links, active states                                         |
| `color/green/100`    | `#E4EEDF` | Light green backgrounds                                                           |
| `color/coffee/900`   | `#2B2118` | Espresso: dark sections                                                           |
| `color/coffee/600`   | `#6B4A33` | Roasted bean: secondary accents                                                   |
| `color/coffee/300`   | `#D3A269` | Caramel / crema: highlights                                                       |
| `color/neutral/50`   | `#F2EDE4` | Milk: main page background                                                        |
| `color/neutral/300`  | `#BBBAAE` | Concrete: borders, surfaces                                                       |
| `color/neutral/400`  | `#A49E92` | Stone: **decor only** (too low contrast for text)                                 |
| `color/text/primary` | `#2C301D` | Dark olive: body text                                                             |
| `color/coffee/200`   | `#E3C08F` | Light caramel (hover on dark; text on green via `accent/caramel-on-green`, 5.9:1) |

**Interaction colors (Semantic)**

| Token                  | → Primitive | Usage                         |
| ---------------------- | ----------- | ----------------------------- |
| `action/primary-hover` | green/700   | Button / CTA hover            |
| `text/link-hover`      | green/700   | Link and ▸ CTA hover on light |
| `accent/caramel-hover` | coffee/200  | ▸ CTA hover on dark           |
| `border/focus`         | green/500   | 2 px keyboard focus ring      |

Contrast checks (WCAG AA needs 4.5:1 for body text):

- `#2E7824` on `#F2EDE4` → 4.7:1 ✅ (buttons, links)
- `#1F4A1A` on `#F2EDE4` → 8.8:1 ✅
- `#2C301D` on `#F2EDE4` → 11.6:1 ✅
- `#6B4A33` on `#F2EDE4` → 6.8:1 ✅
- `#A49E92` on `#F2EDE4` → 2.3:1 ❌ (decor only)

Use Figma's two-collection pattern: **Primitives** (raw hex) → **Semantic** (e.g. `bg/page`, `bg/section-dark`, `text/primary`, `action/primary`), and bind elements to semantic variables.

### Typography (approved)

- **Headings:** Cormorant Garamond, Light 300 / Regular 400 (Medium 500 for small headings, so thin strokes stay readable)
- **Body / UI:** Manrope, Light 300 for large text, Regular 400 for body, Medium 500 / SemiBold 600 for buttons and labels
- **Labels / captions / CTAs:** Courier Prime Regular, UPPERCASE, +2% tracking (urban "typewriter" layer)

| Style              | Desktop                | Mobile | Line height | Font                                                                                                               |
| ------------------ | ---------------------- | ------ | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| `display`          | 88 px                  | 48 px  | 1.0         | Cormorant Garamond Light                                                                                           |
| `h1`               | 64 px                  | 40 px  | 1.05        | Cormorant Garamond Light                                                                                           |
| `h2`               | 48 px                  | 32 px  | 1.1         | Cormorant Garamond Regular                                                                                         |
| `h3`               | 28 px                  | 24 px  | 1.2         | Cormorant Garamond Medium                                                                                          |
| `body-lg`          | 20 px                  | 18 px  | 1.6         | Manrope Light                                                                                                      |
| `body`             | 16 px                  | 16 px  | 1.6         | Manrope Regular                                                                                                    |
| `small`            | 14 px                  | 14 px  | 1.5         | Manrope Regular                                                                                                    |
| `label`            | 12 px, uppercase, +12% | 12 px  | 1.4         | Manrope Medium                                                                                                     |
| `button`           | 16 px                  | 16 px  | 1           | Manrope SemiBold                                                                                                   |
| `mono-label`       | 13 px                  | 13 px  | 1.4         | Courier Prime Regular, uppercase                                                                                   |
| `mono-body`        | 16 px                  | 14 px  | 1.5         | Courier Prime Regular, uppercase                                                                                   |
| wordmark (one-off) | 212–250 px             | 76 px  | 1           | Cormorant Garamond Light (footer "Coffee" Light Italic); in code `font-size: clamp(76px, 15vw, 250px)`, decorative |

> Tip: thin fonts need size. Never use Cormorant Light below ~28 px or Manrope Light below 18 px.

### Dimensions (Figma collection `Dimensions`)

- **Spacing** (scope Gap/Padding): `space/1` 4 · `space/2` 8 · `space/3` 12 · `space/4` 16 · `space/6` 24 · `space/8` 32 · `space/10` 40 · `space/12` 48 · `space/16` 64 · `space/24` 96 · `space/32` 128
- **Radius**: `radius/none` 0 (default) · `radius/xs` 2 (inputs, small tags) · `radius/full` 999 (dots, avatars)
- **Layout**: `layout/margin-desktop` 48 · `layout/margin-tablet` 32 · `layout/margin-mobile` 20 · gutters 24 / 16 / 16

### Effect styles

- `shadow/object`: 0 40 60 −20 rgba(44,48,29,.18) — soft natural shadow under the hero object / cut-outs
- `shadow/overlay`: 0 12 32 rgba(44,48,29,.12) — mobile menu, cookie notice, dropdowns only
- `texture/grain-light`, `texture/grain-dark`: monotone noise for section backgrounds

### Breakpoints & layout grids (grid styles)

| Name    | Grid style          | CSS min-width          | Columns | Gutter | Side margin                 |
| ------- | ------------------- | ---------------------- | ------- | ------ | --------------------------- |
| Mobile  | `Grid/Mobile 375`   | default (mobile-first) | 4       | 16     | 20                          |
| Tablet  | `Grid/Tablet 768`   | `48em`                 | 8       | 16     | 32                          |
| Desktop | `Grid/Desktop 1440` | `64em`                 | 12      | 24     | 48 (content max-width 1344) |

### Style rules (from hero A "Object")

- **Corners:** sharp (`radius/none`); `radius/xs` only for inputs and small tags.
- **Shadows:** none on UI; `shadow/object` under the hero object, `shadow/overlay` only for overlays.
- **Texture:** subtle monotone noise (grain) on section backgrounds (Figma Noise effect; in code a small tiled PNG/SVG noise).
- **Dividers:** 1 px hairlines in `border/default` (or `text/on-dark` at 20–30% on dark).
- **Labels:** `• LABEL` in `mono-label`. ONE numbering system: the 5 stages (`• 01 — Bean` … `• 05 — Cappuccino`, `02/05 — Ground`). No slider counters, no funnel words visible to visitors.
- **Text:** Courier Prime only for short labels, CTAs, prices. Paragraphs are Manrope (`body-lg` / `body` / `small`), sentence case.
- **CTAs:** text links `▸ SEE THE MENU` in `mono-label`, underlined, `text/link` (on dark: `accent/caramel`). A filled button only where a form needs it.
- **Layout:** asymmetric editorial: text left, hero object centre, facts right on hairlines; 48 px side margins on desktop.
- **Imagery:** realistic photos / 3D renders (bean, cappuccino, interior). Draft images are AI-generated in Figma; replace or approve before handoff.
- **Header:** nav left (mono), logo centre (Cormorant), CTA right, hairline below.
- Hover: ▸ CTAs change to `text/link-hover` (light) or `accent/caramel-hover` (dark); focus shows a 2 px `border/focus` ring.

### Components (Figma components with variants)

Built (page `Design System`, used on all breakpoints):

- **Text CTA** — `Theme=Light|Dark` × `State=Default|Hover|Focus`, text property `Label`. Light = `text/link`, Dark = `accent/caramel`; Hover = `*-hover`; Focus = 2 px outside ring.
- **Button / Primary** (forms only) — `State=Default|Hover|Focus|Disabled`, property `Label`, radius 0, caramel fill, coffee/900 text.
- **Section label** — `Theme=Light|Dark`, properties `Left`, `Right`; mono labels + hairline.
- **Fact block** — `Theme=Light|Dark`, properties `Label`, `Value`; top hairline, mono label, Cormorant value.
- Section headers on all 3 breakpoints are `Section label` instances; CTAs are `Text CTA` instances.
- **Mobile menu (open state)** — frame `Mobile 375 — Menu open`: numbered links 01–04 (Cormorant h1), status, address, `Button / Primary`.
- Arrow glyphs `▸ → ↓`: Courier Prime has none, so in Figma they are set in Inter. In code render them with CSS `::before` / inline SVG.

Optional (not needed for handoff; built as layouts on the pages):

- **NavLink**: `default | active`
- **Card / Menu item**: image, name, description, price
- **Card / Pastry**
- **Review**: avatar, name, quote, rating
- **Input**: `default | focus | error | success`
- **Opening hours row**
- **Header** (desktop / mobile + open menu), **Footer**

---

## 4. Figma file structure

- Pages (actual): `Mood & References`, `Versions` (hero drafts), `Brief & Tokens`, `Design System` (components), `Landing Page` (Desktop 1440, Proto 01–05, Scroll prototype, notes), `Mobile & Tablet Version` (Tablet 768, Mobile 375, Mobile 375 — Menu open), **`Handoff — Dev`** (specs for development)
- Variables: Primitives + Semantic collections, scopes set
- Text styles for every typography token; effect styles for shadows
- Layout grids for 375 / 768 / 1440
- All components with auto layout and variants
- Prototype flows: `Desktop — navigation` and `Tablet — navigation` (nav → Scroll to section), `Mobile — menu` (open / close overlay), `Bean → Cappuccino` (click), `Scroll — Bean → Cappuccino` (sticky)
- Handoff: page `Handoff — Dev` (breakpoints, tokens → CSS, type, components, interactions, form, assets, accessibility); image layers have JPG 1x + 2x export presets (convert to WebP / AVIF in the build)

---

## 5. Milestones & learning tasks

### Phase 1 — Design in Figma (now)

#### Design 1 — Foundations

- [x] **D1.1** Moodboard page: collect references (Lisbon cafés, tiles, latte art, pastry).
- [x] **D1.2** Color variables: Primitives + Semantic, scopes set.
- [x] **D1.3** Text styles (Cormorant Garamond + Manrope) and effect styles.
- [x] **D1.4** Spacing and radius variables; layout grids for 3 breakpoints.
- **Learn:** variables vs styles, collections, aliases, scopes.
- **Done when:** all tokens from section 3 exist in Figma.

#### Design 2 — Components

- [x] **D2.1** Button with variants and component properties.
- [ ] **D2.2** Cards, review, input, hours row, nav link. _(optional: these exist as layouts; not blocking handoff)_
- [ ] **D2.3** Header (desktop, mobile, mobile menu open) and footer. _(mobile menu open state designed; header/footer as components optional)_
- **Learn:** auto layout (hug / fill / fixed), variants, boolean / text / instance-swap properties.
- **Done when:** every component resizes correctly and uses only variables/styles.

#### Design 3 — Page design

- [ ] **D3.1** Wireframe the TOFU → MOFU → BOFU structure (low fidelity).
- [x] **D3.2** Desktop 1440 high fidelity.
- [x] **D3.3** Mobile 375, then Tablet 768.
- [x] **D3.4** Design the 5 animation stages (bean → ground → espresso → milk → cappuccino with latte art).
- **Learn:** visual hierarchy, funnel copywriting, responsive thinking, constraints.
- **Done when:** no detached colors or text; every section exists on all 3 breakpoints.

#### Design 4 — Prototype & handoff

- [x] **D4.1** Prototype: navigation, mobile menu, Smart Animate bean → cappuccino.
- [x] **D4.2** Handoff page: annotations, states, spacing, export settings.
- [x] **D4.3** Self-review checklist, then review with Claude. _(style audit 2026-12-16: all paragraphs on text styles, colors on variables)_
- **Done when:** a developer could build the page without asking questions.

### Phase 2 — Development (started 2026-12-16)

Start here: `dev-kit/SETUP.md` (M0 step by step), `dev-kit/src/styles/tokens.css`, `dev-kit/content.md`, `dev-kit/public/images/`.
Detailed tasks (T0.1–T6.4, T4.9) with "Learn" and "Done when" are in the Notion Task Board.

- **M0 Setup**: GitHub repo, Vite `vanilla-ts`, `strict: true`, ESLint + Prettier, folder structure.
- **M2 HTML**: semantic HTML for all sections, heading hierarchy, alt texts, meta / OG tags.
- **M3 CSS**: tokens in `tokens.css`, base styles, components, mobile-first layout, focus styles, reduced motion.
- **M4 TypeScript**: mobile menu, sticky header, menu rendering from typed data, reviews slider, newsletter validation, `coffee-story.ts` bean → cappuccino scroll animation.
- **M5 Quality**: image optimization, Lighthouse, cross-browser, keyboard + screen reader check.
- **M6 Deploy**: Vite base path, GitHub Actions to Pages, README, portfolio case study.

---

## 6. Stack (phase 2)

TypeScript is JavaScript **plus types**: you write `.ts`, the compiler checks and removes the types, and the browser runs plain JavaScript.

| Tool                           | Why                                                                 |
| ------------------------------ | ------------------------------------------------------------------- |
| **Vite**                       | Fast dev server, builds TS out of the box, easy GitHub Pages deploy |
| **TypeScript (strict)**        | Catches bugs early, great autocomplete                              |
| **Semantic HTML + modern CSS** | Tokens from Figma map 1:1 to CSS custom properties                  |
| **ESLint + Prettier**          | Clean, consistent code                                              |

### Folder structure (phase 2)

```
coffee-space/
├─ index.html
├─ public/images/
├─ src/
│  ├─ main.ts
│  ├─ styles/ (tokens.css, base.css, layout.css, components/, main.css)
│  ├─ modules/ (nav.ts, header-scroll.ts, coffee-story.ts, menu.ts, reviews.ts, newsletter-form.ts)
│  ├─ data/menu.ts
│  └─ types/index.ts
├─ tsconfig.json · vite.config.ts · package.json
├─ project.md
└─ README.md
```

Conventions: BEM classes, one TS module per feature with an `initX()` function, Conventional Commits.

---

## 7. Links

- Figma: https://www.figma.com/design/5bpjdf8oJzu7cb3ZqIqrt1/Coffee-Space (dev specs: page `Handoff — Dev`)
- Notion: https://app.notion.com/p/437a88225d12814d9f00e0bc9b0243ee
- Repo: `coffee-space` on GitHub (Yana creates it, see `dev-kit/SETUP.md` step 1)
- Live: _phase 2_

## 8. Decision log

| Date       | Decision                                                                                                                                                                     | Why                                                        |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 2026-12-15 | Design in Figma first, code after handoff                                                                                                                                    | Clear handoff, one source of truth                         |
| 2026-12-15 | Funnel TOFU → MOFU → BOFU, storyline bean → cappuccino                                                                                                                       | One idea through the whole page                            |
| 2026-12-15 | Accent #2E7824, large blocks #1F4A1A, coffee browns, milk bg #F2EDE4, text #2C301D                                                                                           | Urban Lisbon mood, WCAG AA contrast                        |
| 2026-12-15 | Cormorant Garamond + Manrope                                                                                                                                                 | Thin and elegant, still readable                           |
| 2026-12-15 | Vite + TypeScript, no framework (phase 2)                                                                                                                                    | Learn fundamentals                                         |
| 2026-12-15 | GitHub Pages                                                                                                                                                                 | Free, portfolio-friendly                                   |
| 2026-12-15 | Add Courier Prime (mono) for labels and CTAs                                                                                                                                 | Urban editorial layer, inspired by Mr.BLACK                |
| 2026-12-15 | Hero style A "Object" chosen                                                                                                                                                 | Modern editorial look without the "AI" feel                |
| 2026-12-15 | Click + scroll prototypes for bean → cappuccino                                                                                                                              | Figma has no on-scroll trigger; sticky layers imitate it   |
| 2026-12-16 | Paragraphs in Manrope, Courier only for labels                                                                                                                               | Readability                                                |
| 2026-12-16 | One cup, one angle for stages 03–05                                                                                                                                          | The morph reads as one object                              |
| 2026-12-16 | Filled caramel button for the voucher form                                                                                                                                   | The main conversion action must be the strongest element   |
| 2026-12-16 | Story section without photos, big numbers right                                                                                                                              | Object-first, photos already in The space                  |
| 2026-12-16 | Example data marked "example"                                                                                                                                                | Portfolio project, no real venue                           |
| 2026-12-16 | Components: Text CTA, Button, Section label, Fact block; Tablet 768 + Mobile 375 built                                                                                       | Handoff readiness                                          |
| 2026-12-16 | Space photos: bar = Unsplash 6lpikFFzyd4, burgundy recolored bottle green (mask + Color blend); second photo = Unsplash yRH0JI2S2KA (coffee cup with leaves, chosen by Yana) | Real photos; the recolored seating crop looked low quality |
| 2026-12-16 | Arrow glyphs set in Inter; in code via CSS / SVG                                                                                                                             | Courier Prime has no arrows                                |
| 2026-12-16 | Breakpoints 48em / 64em, desktop content 1344 px                                                                                                                             | Mobile-first, matches grid styles                          |
| 2026-12-16 | Caramel text on green sections uses `accent/caramel-on-green` (#E3C08F)                                                                                                      | #D3A269 on #1F4A1A was 4.45:1, below AA                    |
| 2026-12-16 | Design ready for handoff; next: phase 2 in VS Code                                                                                                                           | Design phase complete                                      |

## 9. Open items

- Unsplash author credits for photos 6lpikFFzyd4 and yRH0JI2S2KA (names needed).
- Form error / success / loading states are not designed (suggestion in `Handoff — Dev`).
- Set Position: Sticky on the 5 `Sticky stage` layers in the scroll prototype (Figma UI only).
