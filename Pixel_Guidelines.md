# Task: Refactor my portfolio into an 8-bit "retro game" experience built on Pika UI

You are working in my existing portfolio repository. Refactor it to match the design below. It is already prototyped. Treat this prompt as the spec.

## 0. Before writing code
1. Inspect the repo and report back in 10 lines or fewer: the framework (Next.js/Vite/etc.), router, i18n library, how `en.json` is loaded, styling approach, the existing test setup, and the components that will be replaced.
2. Propose a short plan: the file and route changes, plus new components. Then wait for my OK.
3. Work on a new branch called `feat/retro-portfolio`, in small commits, one concern per commit.

## 1. Design system (non-negotiable)
- Use my library `@anayap10/pika-ui` (v0.1.x) and its real components wherever one exists: `Button`, `ButtonGroup`, `Card`, `CardSection`, `Badge`, `Tag`, `Heading`, `Paragraph`, `Text`, `Input`, `FormField`, `Toggle`, `Checkbox`, `Radio`. Do not recreate them.
- Import the library's global styles once. Self-host fonts with `@fontsource/press-start-2p`, `@fontsource/vt323` and `@fontsource/nunito` (400/600/700/800). Don't use the Google Fonts CDN.
- Style only through the `--pk-*` CSS variables. Never hard-code a text color.
- For anything Pika UI lacks (dialog, map, houses, timeline, XP bar, glossary), build it from the same tokens and follow the Retro UI Kit rules: crisp edges, solid fills, hard offset shadows with 0 blur, no gradients, no soft elevation, and one art mode only (Pixel Art).

### Tokens (from Pika UI design-tokens.json v0.1.1)
| Token | Light | Dark ("arcade at night") |
|---|---|---|
| background | #faf3e3 | #1a0b2e |
| foreground | #6b2d8f | #f5d1ea |
| card / cardForeground | #ffffff / #6b2d8f | #2d1b4e / #f5d1ea |
| primaryStrong / primaryForeground | #87214b / #ffffff | #ff99c4 / #1a0b2e |
| secondaryStrong / secondaryForeground | #164499 / #ffffff | #8cc0ff / #1a0b2e |
| accent / accentForeground | #ffd700 / #3d1a52 | #ffe14d / #1a0b2e |
| destructiveStrong | #99002a | #ff9aa8 |
| muted / mutedForeground | #f5f5f5 / #4d4d4d | #241540 / #c4aed9 |
| border | #000000 | #ffe14d |
| ring | #6b2d8f | #ff99c4 |

- `primary` #fc5c94, `secondary` #5c94fc, `accent` #ffd700 and `destructive` #ff0044 are **decorative fills only**. Never use them for text. Text always uses a `*Strong`, `*Foreground` or `*Text` token.
- Radius: 0 everywhere. Tag (4px) and Toggle are the library's only exceptions.
- Spacing: 4 / 8 / 16 / 24 / 32px only.
- Borders: 4px on primary surfaces (cards, buttons, panels), 2px on badges and small controls, 1px on tags and dividers.
- Depth: `--pk-shadow-step` (4px 4px 0), `--pk-shadow-step-lg` (8px 8px 0), `--pk-shadow-pixel(-elevated)`. No blur radius anywhere.
- Motion: 150/200/300ms ease-out. Hover and press change color only, with no transform.
- Fonts:
  - Press Start 2P: H1 and primary CTAs only (Pika `Button` keeps its built-in face).
  - VT323: H2–H4, labels, badges, counters, house names. Uppercase, 0.04–0.08em tracking, 22px or larger.
  - Nunito: all sentences, 16–18px, line-height 1.6.
- No emoji in the UI. Allowed glyphs: ◆ ◄ ► ▼ › ↗ ✓ ✉.

## 2. Experience and flows
Make the app a retro game with two flows. Use **real routes**, so the browser back button, deep links and sharing all work:

| Route | Screen |
|---|---|
| `/[locale]` | Title screen with the **quest-select popup** |
| `/[locale]/consultancy` | Map "CONSULTANCY CITY / CIUDAD CONSULTORÍA" with houses: Services, Projects, Job History, Certifications, Contact |
| `/[locale]/portfolio` | Map "PORTFOLIO TOWN / PUEBLO PORTAFOLIO" with houses: Projects, Job History, Certifications, Contact |
| `/[locale]/{flow}/{house}` | House interior |

`locale` is `en` or `es`. Detect it from `Accept-Language` or `navigator.language` on first visit. After that, the toggle choice wins and persists.

### Screens
1. **Title screen with the quest popup**: a dark #241026 backdrop with a CRT scanline overlay (`.crt-effect`, hidden under reduced motion) and a few decorative pixel "stars".
   - The popup is a native `<dialog>` opened with `showModal()`. Give it `aria-labelledby` and `aria-describedby`, and focus the title on open. It is the only content, so prevent `cancel` (Esc).
   - Contents:
     - Kicker "◆ PRESS START ◆".
     - H1 "SELECT YOUR QUEST" with a pink 3px text-shadow and a blinking "_" cursor (6 blinks, then it stops).
     - The intro line.
     - An EN/ES toggle.
     - Two large choice links: "1P CONSULTANCY" and "2P PORTFOLIO". Each has a title in Press Start 2P plus a one-line description, a 4px border and an 8px hard shadow. Hover turns the fill gold.
2. **HUD header** on every non-title screen, not sticky:
   - Pixel avatar sprite and "PAOLA ANAYA" in VT323 30px, with the role underneath.
   - XP bar: segmented and decorative (`aria-hidden`), with visible text "VISITED n/N".
   - "CHANGE QUEST" button: accent Button that returns to `/[locale]`.
   - "NIGHT" theme toggle button with `aria-pressed`.
   - EN/ES `ButtonGroup` with `aria-pressed`. The active button shows "◆ EN"; accessible names are "English (EN)" and "Español (ES)".
   - Below 640px, collapse the controls into a "MENU" disclosure button (`aria-expanded`).
3. **Map**:
   - Kicker "WORLD 1-1" (consultancy) or "WORLD 1-2" (portfolio), then the H1 town name and a one-line instruction.
   - Two columns that wrap on small screens (`flex: 1 1 300px` / `flex: 999 1 560px`):
     - **Player card**: Pika `Card` elevated, with a sprite, "PLAYER 1", the name, pronouns, and a `<dl>` for CLASS, BASE and LEVEL, then the bio.
     - **World**: a lilac ground (#c9b4e8 in light, #241540 in dark) with a 4px border, an 8px shadow, decorative bushes, and a "YOU ARE HERE" sign with a sprite that hops twice using `pixel-float` (2 iterations).
   - Houses sit in `<ul>` with `grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))`. Each house is a **link** to its route. It shows a pixel house (stepped 3-row roof in its own color, white body, gold windows, door; `aria-hidden`) and a name plate (VT323 28px name, Nunito hint). Hovering the plate turns it gold. A path strip connects the houses.
   - Roof colors: Services #87214b, Projects #164499, Job History #5a1878, Certifications #ffd700, Contact #a8175c.
   - Visited houses show a `Badge` "VISITED ✓", tracked per flow in `sessionStorage`. The XP bar fills to match.
4. **House interior**:
   - A breadcrumb `<nav>` (map link › current page with `aria-current="page"`) and a "◄ MAP" button.
   - An RPG dialogue box: card with a 4px border, an 8px shadow in the house's roof color, and a "PAOLA" speaker tag on the top border (`aria-hidden`). It holds "YOU ENTERED", the H1 house name and the intro, plus a ▼ that blinks 6 times.
   - Then the house content:
     - **Services** (consultancy only): 3 elevated Cards (number Badge, title, description, deliverable Tags), then "HOW WE WORK" with 3 steps, "RATES: [YOUR RATE]", and a "BOOK A CALL" primary Button that goes to Contact.
     - **Projects**: one elevated Card per project, with a "STAGE n" Badge, name, description, "BUILT WITH" tech Tags, and two button-styled links, "LIVE SITE ↗" and "GITHUB ↗". Each link has visually hidden text `: {project name}`. Links open in the same tab.
     - **Job History**: a "POWER-UPS" section with the 3 highlights from `about.highlights`, then an `<ol>` timeline with a 4px left rule and gold square markers. Each entry has a "LVL n" Badge, the period, and a Card with the role, company · location, description, and ◆ achievement bullets.
     - **Certifications**: Cards for Studies, Certifications and Languages (Spanish = NATIVE; English = [LEVEL]), plus a "SKILL TREE" of `about.skills.items` as Tags.
     - **Contact**: a Card with a `<dl>`: Email (mailto), GitHub (https://github.com/anayap04), LinkedIn ([LINKEDIN URL] placeholder, rendered as text until filled), Location. Below it, a "SEND MESSAGE ✉" mailto with subject "Consultancy inquiry" or "Hello Paola" depending on the flow, and a gold "STATUS" aside with the availability line.
     - **Glossary** at the bottom of every house: WCAG, UX/UI, POC, CI/CD, LLM, DAU, BA, with their full forms (SC 3.1.4).
5. **Footer**: `contact.footerText`.
6. **Theme**: day/night via `data-theme="dark"` on `<html>`. Default to `prefers-color-scheme`, then the user's toggle choice, which persists.

## 3. Content and i18n
- `en.json` is the source of truth for facts. Do **not** change facts, dates or companies. Fix only these typos: "Contributed to and work with" → "worked with", trailing spaces, and add missing final periods.
- Create `es.json` with an identical key structure. Write natural Mexican Spanish with feminine forms for me ("Ingeniera", "experta", "abierta"). Keep company and product names. Use "Actualidad" for "Present", "Remoto" for "Remote", and "Ciudad de México, México".
- Add these keys (EN shown; translate to ES):
  - `hud.*`: changeQuest, night, visited, menu, langGroup, breadcrumb, backMap, youAreHere
  - `start.*`: kicker, title "SELECT YOUR QUEST", intro, hint "TAB TO MOVE · ENTER TO SELECT", consultancy {title, description}, portfolio {title, description}
  - `map.*`: worldConsultancy, worldPortfolio, titleConsultancy, titlePortfolio, intro, heading "WORLD MAP", visitedBadge "VISITED ✓", hint
  - `player.*`: label "PLAYER 1", class, base, level, levelValue
  - `houses.{services|projects|experience|certifications|contact}`: {name, hint, intro}
  - `services.items[]`: three items ({title, description, tags[]}), then `services.steps[]` ("Intro call", "Proposal", "Delivery"), `services.rate` "RATES: [YOUR RATE]" and `services.cta` "BOOK A CALL". **Mark the services copy as DRAFT in a code comment.**
    - Accessibility audits: "Manual and automated review of your product against WCAG 2.2 (AA/AAA), with a prioritized fix list your team can act on." Tags: Audit report, Screen reader testing, Remediation plan.
    - Design systems: "Component libraries, design tokens and Storybook docs that keep design and code in sync — built on atomic design." Tags: Components, Design tokens, Storybook.
    - Front-end builds: "React, Next.js and TypeScript apps, mobile-first and responsive, delivered with AI-assisted velocity and tested with Jest, Cypress and Playwright." Tags: React, Next.js, TypeScript.
  - `certifications.*`: studies `[DEGREE]` / `[UNIVERSITY] · [YEAR]`, items `[CERTIFICATION]` / `[ISSUER] · [YEAR]`, languages, skillTree. Keep the placeholders literally.
  - `glossary[]`: {abbr, full}
  - `a11y.*`: the existing keys, plus `announceMap` and `announceHouse`
- Give every page a unique `<title>` in the active language, set `<html lang>`, and add `hreflang` alternates.

## 4. Accessibility: WCAG 2.2 AAA
- Contrast: 7:1 for all text in both themes (1.4.6). Non-text 3:1 (1.4.11). Use only the token pairings above.
- Focus: 3px solid `--pk-ring` outline with 2px offset, never removed. No sticky or fixed chrome may cover focus (2.4.11–2.4.13).
- Targets: 44×44px minimum on every control (2.5.5).
- Keyboard: everything reachable with Tab/Enter/Space. No keyboard traps. A skip link to `#main` comes first.
- On route change: move focus to the H1 (`tabIndex={-1}`) and announce via an `aria-live="polite"` region (2.4.3, 4.1.3).
- Location: breadcrumb plus visited counter (2.4.8). Section headings in every house (2.4.10). Link purpose clear out of context (2.4.9).
- Language: `lang` on `<html>` matches the locale (3.1.1). Language toggle buttons carry their own `lang` (3.1.2). Glossary for abbreviations (3.1.4).
- Visual presentation (1.4.8): line-height 1.6, max 70ch line length, no justified text, and the theme toggle gives users a color choice. Text spacing overrides must not break layout (1.4.12).
- Motion: every animation runs 5 seconds or less, or is disabled. No flashing (2.3.2). `prefers-reduced-motion` turns off all animation and the CRT overlay. No motion is triggered by interaction (2.3.3).
- Don't rely on color alone: visited state, active language and theme all have text or ◆ markers (1.4.1).
- Decorative pixel art is `aria-hidden`. The house links' accessible name is the plate text.
- Reflow at 320px and 400% zoom with no horizontal scroll, except inside scroll boxes (1.4.10).

## 5. Responsive and cross-browser
- Mobile-first with fluid layout (flex-wrap, `grid auto-fit/minmax`, `clamp()` for H1). Check at 320, 390, 768, 1024, 1280 and 1440px.
- Use `min-height: 100dvh` with a `100vh` fallback for the title screen (iOS Safari).
- Support the last 2 versions of Chrome, Edge, Firefox and Safari, plus iOS Safari 16+ and Android Chrome.
- Add an `image-rendering: pixelated` fallback where pixel images scale. Prefer inline SVG sprites with `shape-rendering="crispEdges"`.
- Don't use `:has()` or container queries without a fallback.

## 6. Tests and quality gates
- Unit/integration: `jest-axe` (or `@axe-core/react`) with AAA rules on, including `color-contrast-enhanced`. Test every screen in both themes and both languages.
- Playwright e2e:
  - Run both flows end to end with keyboard only.
  - Check that browser back/forward works, the language and theme toggles persist after reload, and focus moves to the H1 after navigation.
  - Run axe on each route.
  - Run in the Chromium, Firefox and WebKit projects, plus a mobile viewport project.
- Storybook stories for each new component (StartDialog, HUD, XPBar, WorldMap, House, DialogueBox, Timeline, Glossary), each with light and dark variants.
- Lighthouse accessibility = 100. No console errors. `tsc --noEmit` and lint must be clean.

## 7. Done means
- Both flows work end to end in EN and ES, in day and night themes, across all the listed browsers and viewports.
- No hard-coded colors outside the tokens, no blur, no gradients except the scanline overlay, and no emoji.
- All placeholders are still visible and listed in a `CONTENT_TODO.md`: [DEGREE], [UNIVERSITY], [CERTIFICATION], [ISSUER], [YEAR], English [LEVEL], [LINKEDIN URL], [YOUR RATE], plus the DRAFT services copy.
- A short PR description covering what changed, screenshots of each screen (desktop and mobile, light and dark) and the test results.