# Minhas Charitable Trust design system

Relief for today. Self-reliance for tomorrow.

This is the design system behind www.minhastrust.org. Use it to make anything else for the Trust look and sound like the website: a leaflet, a slide, an email, a second page.

## The idea

A bright, calm, editorial page built around one arch. The page is cream paper with ink type and fine gold rules. The arch is the single rich, dark object on it, and inside the arch night turns to dawn. That change is the Trust's belief made visible: relief today, self-reliance tomorrow.

Three things make something look like Minhas:

1. **Paper first.** Most of the surface is `paper`. Dark green is used in one or two deliberate places, never as a general background.
2. **The arch.** A pointed arch, framed in gold. It appears as the hero illustration, as the three small step arches, as the small glyph beside each initiative, and as the top edge of the closing doorway.
3. **Large serif type with one gold italic phrase.** Headings are set big in Fraunces, and one phrase in each is italic and gold.

## Voice and content

The Trust is a small charity run by family and friends. It should sound like that: plain, warm and specific.

- **Use the Trust's own words.** "Provide aid and support", "alleviate suffering", "especially in Pakistan", "food, water, health and education".
- **Say only what is true.** No statistics, totals, testimonials or claims the trustees have not supplied.
- **Short sentences, British spelling.** "Organisation", "focused", "Ramadan".
- **Spell giving terms consistently:** Zakat, Sadaqah Jariyah.
- **Places, in this order:** Pakistan and Azad Kashmir first, as the main focus. Then Palestine, Gaza, Yemen, Bangladesh, India and South America, reached through other charities.
- **Buttons say what happens:** "Make a donation", "Send to the trustees".
- **The belief, quoted the same way each time:** "Not only to feed a family, but to teach them how to earn an income for themselves."

## Colour

| Role | Token | Use |
| --- | --- | --- |
| Ground | `paper` | Page background |
| Quiet band | `paper-deep` | Strips and tracks on paper |
| Text | `ink`, `ink-soft` | Headings, then body copy |
| The deep colour | `forest`, `forest-lit`, `night` | Primary buttons, the doorway, hover fills |
| The accent | `gold`, `gold-deep`, `gold-soft` | Frames, labels, italic emphasis, numerals |
| On dark | `cream`, `cream-soft` | Text on forest and night |
| Lines | `rule`, `rule-night` | Hairlines on paper, then on forest |

Rules:

- Text on `paper` is `ink` or `ink-soft`. Text on `forest` or `night` is `cream` or `cream-soft`.
- Gold has three strengths for three grounds. On `paper` use `gold-deep`. On `forest` use `gold` or `gold-soft`. Plain `gold` on paper is for lines and ornaments, not text.
- `gold-deep` on `paper` is about 4.3:1, just under the 4.5:1 target for small text. Keep it to bold labels and large display type.
- `error` is for form errors only. `water` is for illustration only.
- No gradients in the interface, with one exception: the doorway background.

## Type

Two families, both hosted with the site:

- **Fraunces** (`font-display`) for every heading, quote and numeral. Weight 400 for headings, 300 italic for quotes and emphasis. Letter-spacing is slightly tight (-0.015em to -0.03em) and line height close (1.03 to 1.1).
- **Figtree** (`font-body`) for everything else: body copy, labels, buttons, forms.

Rules:

- Each heading carries at most one italic phrase, in `gold-deep` on paper or `gold-soft` on forest.
- A `label` sits above a heading: 12px, bold, uppercase, letter-spacing 0.2em.
- Body copy is `body` (17px, line height 1.6) in `ink-soft`; the opening paragraph of a section is `lead` in `ink`.
- Keep lines of running text under about 60 characters.
- Sizes in the tokens are the desktop sizes. On the site they scale down smoothly on smaller screens.

## Layout and shape

- **Width and gutter.** Content sits in a 1200px column with a `space-gutter` side gutter.
- **Hairlines, not boxes.** Sections and rows are separated by 1px `rule` lines. The only card on the site is the form card.
- **Radii.** Buttons are pills (`radius-pill`). Fields are `radius-field`. The form card is `radius-card`. Nothing else is rounded, apart from arches.
- **Shadows** are rare and soft: `shadow-arch` under an arch, `shadow-card` under the form card, `shadow-header` under the sticky header.
- **The star tile.** A faint lattice of eight-pointed stars, drawn in gold lines, sits behind the hero and over the doorway at very low strength. It is texture, never a loud pattern.
- **Generous space.** Sections are separated by up to `space-section`.

## Illustration

All imagery is vector illustration drawn by the Arch and Step components.

- **The scene:** snow-capped mountains, a small village with lit windows, a water hand pump filling a brass pot, a stream, a fruit tree, wheat in the foreground. Each stands for part of the Trust's work.
- **Three times of day:** night (relief), dawn (education), day (self-reliance).
- **Palette:** the greens and golds of the system, plus `water` teal for water only.
- **The rosette:** a gold star figure built from overlapping star polygons, turning slowly in the night sky. It fades as dawn arrives.
- **No people or faces** are drawn. If photographs are added later, use real photographs of the Trust's work, with permission.

## Iconography

There is no icon set. Two small glyphs do the work:

- **The mini arch:** a small outlined arch with a dot, beside each initiative row.
- **The diamond:** a small gold square turned 45 degrees, used as a separator.

Arrows are the plain text character (&rarr;). Do not add emoji or a third-party icon library.

## Motion

Motion is slow and has one purpose: to show night becoming dawn.

- On load, the headline rises word by word and the rosette draws itself.
- As the page scrolls, the scene inside the arch changes from night to dawn.
- Ambient movement is small: stars twinkle, water runs, the place names drift.
- Sections fade up once as they enter view.
- Everything stops for visitors who have asked their device for reduced motion.

## Tokens

### Colours

| Name | Value | Use |
| --- | --- | --- |
| `paper` | `#f5ecd6` | Page background. The site is light-first: most of every page is this cream paper. |
| `paper-deep` | `#ece0c3` | Quiet bands that sit on paper, such as the regions strip and the segmented control track. |
| `ink` | `#14211c` | Headings and primary text on paper and paper-deep. |
| `ink-soft` | `#4a5952` | Body copy and secondary text on paper and paper-deep. |
| `forest` | `#0d3329` | The one deep colour: primary buttons, the doorway panel, row hover fill, the phone menu. |
| `forest-lit` | `#17503f` | Hover state of forest buttons, focus border of form fields, text links on paper. |
| `night` | `#061d18` | The darkest green: the base of the doorway gradient and text on gold. |
| `gold` | `#cda653` | Arch frames, rules and numerals on forest, and small ornaments. Carries text only on forest or night. |
| `gold-deep` | `#8c6a1f` | Gold for use on paper: labels, italic emphasis in headings, numerals. About 4.3:1 on paper, so keep it to labels of 12px bold and larger display type, never body copy. |
| `gold-soft` | `#ead7a2` | Pale gold for italic emphasis and labels on forest, and fine lines inside illustrations. |
| `cream` | `#f6f1e3` | Primary text on forest and night. |
| `cream-soft` | `rgba(246, 241, 227, 0.78)` | Secondary text on forest and night. |
| `rule` | `rgba(20, 33, 28, 0.16)` | Hairline rules and outline-button borders on paper. |
| `rule-night` | `rgba(234, 215, 162, 0.22)` | Hairline rules on forest and night. |
| `field` | `#fbf6e8` | Form field background, on the paper form card. |
| `field-border` | `#dccfae` | Form field border at rest. |
| `error` | `#a3302a` | Form validation text and invalid field border. Used for errors only. |
| `water` | `#5ea698` | Illustration only: the stream and the water from the hand pump. Never a UI colour. |

### Fonts

| Role | Family | Fallback stack | Files |
| --- | --- | --- | --- |
| `display` | Fraunces | `Fraunces, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif` | `fraunces-latin-opsz-normal.woff2` (normal, weights 100–900)<br>`fraunces-latin-opsz-italic.woff2` (italic, weights 100–900) |
| `body` | Figtree | `Figtree, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif` | `figtree-latin-wght-normal.woff2` (normal, weights 300–900) |

Both are open-source (SIL Open Font Licence) and are in the website repository under `assets/fonts/`.

### Text styles

Desktop sizes. On the site they scale down smoothly on smaller screens.

| Name | Family | Size | Line height | Weight | Style | Letter-spacing | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `display-xl` | display | 74px | 1.03 | 400 | normal | -0.03em | The closing call to give, inside the doorway. One per page. |
| `display-lg` | display | 58px | 1.04 | 400 | normal | -0.03em | The hero headline and section headings. |
| `quote` | display | 58px | 1.1 | 300 | italic | -0.02em | The belief quote. Light italic, with the key phrase in gold-deep. |
| `display-md` | display | 40px | 1.1 | 400 | normal | -0.02em | Initiative row titles and sub-headings inside the doorway. |
| `display-sm` | display | 30px | 1.1 | 400 | normal | -0.015em | Step titles, legal page section headings. |
| `numeral` | display | 24px | 1 | 300 | italic | 0 | Step numbers, in gold-deep on paper or gold-soft on forest. |
| `lead` | body | 19px | 1.6 | 400 | normal | 0 | The first paragraph of a section, in ink. |
| `body` | body | 17px | 1.6 | 400 | normal | 0 | Running text, in ink-soft. Keep lines under about 60 characters. |
| `button` | body | 16px | 1.2 | 600 | normal | 0 | Button and navigation text. |
| `small` | body | 14px | 1.5 | 400 | normal | 0 | Form small print and the legal line. |
| `label` | body | 12px | 1.4 | 700 | normal | 0.2em | Uppercase label above a heading. gold-deep on paper, gold on forest. |

### Spacing

| Name | Value | Use |
| --- | --- | --- |
| `space-field` | `18px` | Gap between form fields and between small stacked items. |
| `space-row` | `30px` | Vertical padding of an initiative row at desktop width (19px on phones). |
| `space-gutter` | `40px` | Page side gutter at desktop width (20px on phones). |
| `space-card` | `42px` | Padding inside the form card at desktop width (22px on phones). |
| `space-grid` | `48px` | Gap between columns in the hero and other grids. |
| `space-section` | `128px` | Vertical padding of a section at desktop width (72px on phones). |

### Corner radius

| Name | Value | Use |
| --- | --- | --- |
| `radius-field` | `10px` | Inputs, selects, textareas, status messages. |
| `radius-segment` | `12px` | The segmented control track. |
| `radius-card` | `20px` | The form card. The only card on the site. |
| `radius-pill` | `999px` | Every button. |

### Shadows

| Name | Value | Use |
| --- | --- | --- |
| `shadow-header` | `0 10px 30px -22px rgba(20, 33, 28, 0.5)` | Under the sticky header once the page has scrolled. |
| `shadow-arch` | `0 30px 40px rgba(20, 33, 28, 0.22)` | Soft drop shadow beneath an arch on paper. |
| `shadow-card` | `0 30px 60px -30px rgba(0, 0, 0, 0.6)` | The form card where it sits on forest. |

### As CSS variables

```css
:root {
  --paper: #f5ecd6;
  --paper-deep: #ece0c3;
  --ink: #14211c;
  --ink-soft: #4a5952;
  --forest: #0d3329;
  --forest-lit: #17503f;
  --night: #061d18;
  --gold: #cda653;
  --gold-deep: #8c6a1f;
  --gold-soft: #ead7a2;
  --cream: #f6f1e3;
  --cream-soft: rgba(246, 241, 227, 0.78);
  --rule: rgba(20, 33, 28, 0.16);
  --rule-night: rgba(234, 215, 162, 0.22);
  --field: #fbf6e8;
  --field-border: #dccfae;
  --error: #a3302a;
  --water: #5ea698;
  --font-display: Fraunces, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif;
  --font-body: Figtree, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
  --space-field: 18px;
  --space-row: 30px;
  --space-gutter: 40px;
  --space-card: 42px;
  --space-grid: 48px;
  --space-section: 128px;
  --radius-field: 10px;
  --radius-segment: 12px;
  --radius-card: 20px;
  --radius-pill: 999px;
  --shadow-header: 0 10px 30px -22px rgba(20, 33, 28, 0.5);
  --shadow-arch: 0 30px 40px rgba(20, 33, 28, 0.22);
  --shadow-card: 0 30px 60px -30px rgba(0, 0, 0, 0.6);
}
```

## Components

### Button

A pill-shaped button with two weights: a solid forest button for the main action and a hairline outline for the secondary one.

#### When to use
- **`btn-ink`** for the single most important action in a view: donating, or sending the form. One per view.
- **`btn-line`** beside it for the alternative, such as "See our work".
- An arrow (`<i>&rarr;</i>`) follows the label only when the button moves the visitor forward. It slides 4px on hover.

#### Rules
- Always fully rounded (`radius-pill`), 54px tall, with `button` text. The compact header version is 44px.
- Fill is `forest` with `cream` text; hover is `forest-lit`. The outline border is `rule`, darkening to `ink` on hover.
- On `forest` backgrounds a button may be `gold` with `night` text. This is used only for Donate in the phone menu.
- Labels are verbs that say what happens: "Make a donation", "Send to the trustees". Never "Submit" or "Click here".

#### You provide
The label, the destination, and whether it carries an arrow.

```html
<a class="btn btn-ink" href="#donate">Make a donation <i aria-hidden="true">&rarr;</i></a>
<a class="btn btn-line" href="#work">See our work</a>
```

### Label

A small uppercase line that names a section, set above its heading.

#### Rules
- `label` type style: 12px, bold, uppercase, letter-spacing 0.2em.
- `gold-deep` on `paper`; `gold` on `forest`.
- One short phrase, taken from the Trust's own words: "Who we are", "Our initiatives and support", "Where we help".
- It always sits above a heading or opens a block. It is never used on its own as a heading.

#### You provide
The phrase.

```html
<p class="label">Our belief</p>
```

### Row

An editorial list row: a small arch glyph, a large serif title and one sentence. Used for the Trust's initiatives in place of cards.

#### Rules
- Rows are separated by `rule` hairlines; the list opens with a solid `ink` rule.
- Title in `display-md`, description in `body` and `ink-soft`.
- On hover (pointer devices only) the row fills with `forest` from the bottom, the title turns `cream` and shifts 10px right, and the glyph turns `gold-soft`.
- On phones the description drops beneath the title.
- Keep each description to one plain sentence. No numbers or claims the Trust has not made.

#### You provide
A title and one sentence per row.

```html
<ul class="rows">
  <li class="row"><svg aria-hidden="true"><use href="#mini-arch"/></svg><h3>Flood relief</h3><p>Supporting victims of flooding in Pakistan and Azad Kashmir.</p></li>
</ul>
```

### Field

Form controls: text input, select, textarea, a two-option segmented control, error text and status messages. They live on the paper form card.

#### Rules
- Fields are 50px tall with `radius-field`, `field` background and `field-border` border. Focus turns the border `forest-lit` with a soft ring.
- Labels sit above the field in bold `small` text. Mark optional fields "(optional)"; do not mark required ones.
- An invalid field takes an `error` border and one sentence beneath it saying what to do: "Please enter your name."
- The segmented control switches between two modes. The selected side is `forest` with `cream` text.
- Status messages after sending: green for success, red for failure. Each says what happened and what to do next.
- The form card is the only card on the site: `paper`, `radius-card`, `shadow-card`, placed on `forest`.

#### You provide
The label, the field type, and the error sentence.

```html
<div class="field">
  <label for="f-name">Your name</label>
  <input id="f-name" type="text" required>
  <p class="field-error" hidden>Please enter your name.</p>
</div>
```

### Arch

The signature of the site: one tall pointed arch framed in gold, looking out over mountains, a village, a water hand pump and a stream. Night inside it turns to dawn.

#### When to use
Once per page, as the centrepiece. On the home page it stands between the headline and the introduction. Do not repeat it at full size, crop it, or place text over it.

#### How it works
- `MinhasScene.hero(element)` draws the arch into an element with the class `archbox`. It is vector artwork, sharp at any size.
- The CSS variable `--p` on the page root runs from 0 (night) to 1 (dawn). The site ties it to scroll position. At night a gold rosette turns slowly in the sky; at dawn it fades and the sun rises.
- Stars twinkle, water runs from the pump and ripples drift down the stream. All motion stops when the visitor has asked for reduced motion.

#### Rules
- Proportion 360:650, with `shadow-arch` beneath it. Frame in `gold`.
- The scene is drawn only in the palette's greens and golds, plus `water` for water. No people or faces.
- It always sits on `paper`, with space around it.

#### You provide
An empty `<div class="archbox">` and the value of `--p`.

```html
<div class="archbox" id="arch"></div>
<script>MinhasScene.hero(document.getElementById('arch'));</script>
```

### Step

A small arch beside a numbered title and a sentence. Three of them tell the Trust's belief in order: night, dawn, day.

#### When to use
Only for a real sequence. The numbers mean order: relieve the need, educate and equip, build self-reliance. Do not use steps to decorate an unordered list.

#### Rules
- `MinhasScene.mini(element, 1 | 2 | 3)` draws the night, dawn or day arch.
- Number in the `numeral` style and `gold-deep`; title in `display-sm`; one sentence in `body`.
- Three across on desktop, stacked on phones.

#### You provide
The number, a title and one sentence.

```html
<li class="step">
  <div class="step-art" id="m1"></div>
  <div><span class="num">1</span><h3>Relieve the need</h3><p>Food packs in Ramadan, water hand pumps, and support for families hit by floods.</p></div>
</li>
```

### Doorway

The dark panel that closes the page: a wide arch-topped block of `forest`, edged in gold, holding the call to give, the form and the contact details.

#### When to use
Once, as the last section of a page. It is the only large dark area on the site, so it should hold the thing the page most wants the visitor to do.

#### Rules
- Background runs from `forest-lit` at the top through `forest` to `night`, with the star tile pattern at low strength over it.
- The top edge is a wide arch. A `gold` line follows the edge, with a second fine line inset.
- Text is `cream` and `cream-soft`; labels are `gold`; italic emphasis in the heading is `gold-soft`.
- Rules inside it are `rule-night`.
- The form card is the only light object placed inside it.

#### You provide
A label, a heading, and the content beneath.

```html
<div class="door">
  <div class="wrap">
    <div class="door-head">
      <p class="label">Support and donations</p>
      <h2>Give <em>Zakat</em>, <em>Sadaqah Jariyah</em> or a general donation.</h2>
    </div>
  </div>
</div>
```

### Marquee

A slow band of oversized place names drifting across a `paper-deep` strip, separated by small gold diamonds.

#### Rules
- Names are set very large in the display face. Places where the Trust mainly works are solid `forest` italic; places reached through partner charities are outlined in `ink`.
- The list is written twice so the loop is seamless, and hidden from screen readers. The same places must also appear in ordinary text nearby.
- It moves slowly (50 seconds a loop) and stops for visitors who have asked for reduced motion.
- Use it for a short list of names only. Never for sentences.

#### You provide
The names, and which are solid.

```html
<div class="marquee" aria-hidden="true">
  <span class="solid">Pakistan</span><span>Yemen</span>
  <span class="solid">Pakistan</span><span>Yemen</span>
</div>
```

## Logo

The mark is an eight-pointed star, drawn as two overlapping squares, holding a sprout: Islamic geometry around new growth.

- **logo.svg** is the mark in `gold`. Use it on `forest`, `night` or `paper`. On paper, a slightly deeper gold (#a9822f) reads better at small sizes, as in the site header.
- **favicon.svg** and **apple-touch-icon.png** are the mark in `gold` on a `forest` rounded square, for browser tabs and home screens.
- The wordmark is set in type, not drawn: "Minhas" in the display face at weight 500, with "CHARITABLE TRUST" beneath in the body face, 600, uppercase, letter-spacing 0.22em.
- Keep clear space around the mark of at least a quarter of its width. Do not recolour it outside the palette, stretch it, or place it on a photograph.

The files are in the website repository: `assets/logo.svg`, `assets/favicon.svg`, `assets/apple-touch-icon.png` and the share image `assets/og-image.png`.

## Where the code lives

- `css/styles.css` is the stylesheet every component above comes from.
- `js/scene.js` draws the arch illustrations: `MinhasScene.hero(element)` and `MinhasScene.mini(element, 1 | 2 | 3)`.
- `assets/fonts/` holds the font files.

## Notes

- Spacing on the site is fluid. The spacing values here are the desktop ones, with phone values in each note.
- The site has a single light look, so there is no dark theme.
- The header, the phone menu and the full donation form are not described as separate components; their parts (Button, Field, Doorway) are.
