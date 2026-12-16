# Accessibility Conformance Report — WCAG 2.2 Edition

Based on the ITI VPAT® 2.5 template (WCAG edition)

## Product information

| | |
|---|---|
| **Name of product** | Paola Anaya — Portfolio & Consultancy site ([anayap.tech](https://anayap.tech)) |
| **Version** | 0.0.1, retro redesign (branch `feature/redesing`) with accessibility remediation applied |
| **Report date** | December 10, 2026 (revision 2) |
| **Product description** | Single-page React 19 application with a retro-game theme. A start screen ("Select your quest") leads to two flows, Consultancy and Portfolio. Each flow has a world map and five content pages: Services, Projects, Job History, Certifications and Contact. Available in English and Spanish, in light and dark ("Night") themes, and with a user-selectable motion preference. UI components come from `@anayap10/pika-ui` 0.1.2. |
| **Contact** | anayap04@outlook.com |

## Evaluation methods used

- **Manual code review** of every rendered component (`src/app/**`), the stylesheets (`src/styles/**`) and the rendered output of the pika-ui components in use (Button, ButtonGroup, Badge, Card, Tag, Text).
- **Automated testing** with axe-core 4.14.1, using the WCAG 2.0/2.1/2.2 A and AA rulesets plus best practices. It ran in headless Chromium (Playwright) against a production build on 52 page states: all 26 routes (start screen, two world maps and ten house pages, in English and Spanish), each in light and dark theme.
- **Scripted checks** in Playwright:
  - keyboard tab order;
  - accessible names from the browser's accessibility tree;
  - horizontal overflow at 320 CSS px (all 52 states) and 640 CSS px (the equivalent of 200% zoom);
  - WCAG 1.4.12 text-spacing override;
  - target size of every link, button and select;
  - Escape key on the start dialog;
  - `prefers-reduced-motion` emulation;
  - document title, `lang` and live-region text after navigation, in both languages.
- **Contrast measurement** using the WCAG relative-luminance formula, for every foreground/background token pair in both themes.

**Not covered in this evaluation:** testing with assistive technology (VoiceOver, NVDA, JAWS, TalkBack), voice control, Windows High Contrast / forced-colors mode, and physical mobile devices. These are recommended before this report is used for formal procurement.

## Applicable standards / guidelines

| Standard / Guideline | Included in report |
|---|---|
| [WCAG 2.0](https://www.w3.org/TR/2008/REC-WCAG20-20081211/) | Level A (Yes), Level AA (Yes), Level AAA (No) |
| [WCAG 2.1](https://www.w3.org/TR/WCAG21/) | Level A (Yes), Level AA (Yes), Level AAA (No) |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Level A (Yes), Level AA (Yes), Level AAA (No) |

## Terms

- **Supports**: The functionality of the product has at least one method that meets the criterion without known defects, or meets it with equivalent facilitation.
- **Partially Supports**: Some functionality of the product does not meet the criterion.
- **Does Not Support**: The majority of product functionality does not meet the criterion.
- **Not Applicable**: The criterion is not relevant to the product.

## Summary

Based on the testing described above, the site **conforms to WCAG 2.2 Level AA**. Of the 56 Level A and AA criteria, 38 are rated Supports and 18 Not Applicable; none are rated Partially Supports or Does Not Support. The axe-core scan found no violations on any of the 52 page states, and no page scrolls horizontally at 320 CSS px.

The first revision of this report rated five criteria as Partially Supports: 1.3.1, 1.4.10, 2.4.6, 3.1.2 and 4.1.2. All eleven issues it listed have been fixed and verified; see [Remediation log](#remediation-log).

This conclusion does not yet include testing with screen readers or other assistive technology.

---

## Table 1: Success Criteria, Level A

| Criteria | Conformance Level | Remarks and Explanations |
|---|---|---|
| 1.1.1 Non-text Content (Level A) | Supports | There are no informative images. Pixel sprites, house illustrations, the XP bar segments and decorative glyphs (◆, ▼, ↗, ✉) are CSS-drawn or marked `aria-hidden="true"`. The XP bar has a visible text equivalent ("VISITED 3/5"). |
| 1.2.1 Audio-only and Video-only (Prerecorded) (Level A) | Not Applicable | No audio or video content. |
| 1.2.2 Captions (Prerecorded) (Level A) | Not Applicable | No video content. |
| 1.2.3 Audio Description or Media Alternative (Prerecorded) (Level A) | Not Applicable | No video content. |
| 1.3.1 Info and Relationships (Level A) | Supports | Landmarks, lists, description lists, the `<address>` element, fieldsets with legends and the labelled select are marked up correctly. House links take their accessible name from their content, so the hint and "VISITED" status are exposed (for example "Services Strategy + UX VISITED ✓"). Heading levels do not skip: on Job History, the highlight cards are `<h2>`, and a visually hidden `<h2>` ("Career timeline") introduces the `<h3>` job roles. Technology tags render their text. |
| 1.3.2 Meaningful Sequence (Level A) | Supports | DOM order matches the visual reading order on all pages. |
| 1.3.3 Sensory Characteristics (Level A) | Supports | Instructions do not rely on shape, size, position or sound. |
| 1.4.1 Use of Color (Level A) | Supports | The visited state is shown with a text badge. The current page uses an outline and `aria-current="page"`. Links in running text keep their underline. |
| 1.4.2 Audio Control (Level A) | Not Applicable | No audio. |
| 2.1.1 Keyboard (Level A) | Supports | All controls are native `<a>`, `<button>` and `<select>` elements and are fully keyboard-operable. |
| 2.1.2 No Keyboard Trap (Level A) | Supports | The start-screen dialog deliberately ignores Escape (verified). Keyboard users can still Tab through all of its controls and leave by choosing a quest, so it is not a trap. |
| 2.1.4 Character Key Shortcuts (Level A 2.1 and 2.2) | Not Applicable | No single-character shortcuts. |
| 2.2.1 Timing Adjustable (Level A) | Not Applicable | No time limits. |
| 2.2.2 Pause, Stop, Hide (Level A) | Supports | The blinking cursor on the start-screen title and the blinking ▼ on house pages loop indefinitely. Users can stop them with the "Motion preference" control on the start screen ("Reduce motion"). They also stop automatically when the operating system requests reduced motion (verified). The control is only on the start screen; on other pages users reach it with "Change quest". |
| 2.3.1 Three Flashes or Below Threshold (Level A) | Supports | The fastest animation blinks at about 1.7 Hz. Nothing flashes more than three times per second. |
| 2.4.1 Bypass Blocks (Level A) | Supports | A "Skip to main content" link is the first focusable element on map and house pages and targets `<main id="main-content">`. |
| 2.4.2 Page Titled (Level A) | Supports | `document.title` updates on every route, for example "Projects · Paola Anaya" or "SELECCIONA TU MISIÓN · Paola Anaya". |
| 2.4.3 Focus Order (Level A) | Supports | Tab order follows a logical sequence: skip link, HUD actions, house navigation, breadcrumb, then content. On in-app navigation, focus moves to the page `<h1>`. The start dialog focuses its heading when it opens. Non-interactive regions are not in the tab order. |
| 2.4.4 Link Purpose (In Context) (Level A) | Supports | Link purpose can be determined from the link text alone. Project links include the project name and a new-tab notice in visually hidden text (for example "LIVE SITE: Design System - Pika UI (opens in a new tab)"). |
| 2.5.1 Pointer Gestures (Level A 2.1 and 2.2) | Not Applicable | No multipoint or path-based gestures. |
| 2.5.2 Pointer Cancellation (Level A 2.1 and 2.2) | Supports | All actions use native click activation, which fires on the up-event. |
| 2.5.3 Label in Name (Level A 2.1 and 2.2) | Supports | Each accessible name starts with the control's visible text. Language buttons read "EN (English)" and "ES (Español)", and house links read their visible content. The axe-core `label-content-name-mismatch` rule passes on all page states. |
| 2.5.4 Motion Actuation (Level A 2.1 and 2.2) | Not Applicable | No functionality is triggered by device or user motion. |
| 3.1.1 Language of Page (Level A) | Supports | `<html lang>` is set to `en` or `es` from the route and updates when the language changes. The static loading screen marks its Spanish text with `lang="es"`. |
| 3.2.1 On Focus (Level A) | Supports | Focusing an element never changes context. |
| 3.2.2 On Input (Level A) | Supports | Changing the motion preference applies a setting without changing context. Language switching happens only on button activation. |
| 3.2.6 Consistent Help (Level A 2.2) | Supports | The Contact page link appears in the same position in the house navigation on every map and house page. |
| 3.3.1 Error Identification (Level A) | Not Applicable | No user input can produce an error. The only input is a three-option select. |
| 3.3.2 Labels or Instructions (Level A) | Supports | The motion select has a visible `<label>`. The language buttons are grouped under a legend ("Language selector"). |
| 3.3.7 Redundant Entry (Level A 2.2) | Not Applicable | No multi-step processes that ask for information. |
| 4.1.1 Parsing (Level A) | Supports | Obsolete in WCAG 2.2 and always satisfied for HTML. React output has no duplicate IDs or malformed nesting. |
| 4.1.2 Name, Role, Value (Level A) | Supports | All controls are native elements with accessible names. Toggle buttons expose `aria-pressed` (Night mode, language), and the current house link exposes `aria-current="page"`. No ARIA attributes are used on roles that prohibit them. |

## Table 2: Success Criteria, Level AA

| Criteria | Conformance Level | Remarks and Explanations |
|---|---|---|
| 1.2.4 Captions (Live) (Level AA) | Not Applicable | No live media. |
| 1.2.5 Audio Description (Prerecorded) (Level AA) | Not Applicable | No video content. |
| 1.3.4 Orientation (Level AA 2.1 and 2.2) | Supports | Content is not locked to an orientation. |
| 1.3.5 Identify Input Purpose (Level AA 2.1 and 2.2) | Not Applicable | No inputs collect information about the user. |
| 1.4.3 Contrast (Minimum) (Level AA) | Supports | Every text and background pair measured meets 4.5:1 in both themes; the lowest is 7.55:1 (dark muted text on card). On the start screen, cream on plum is 16.1:1. The yellow ▼ caret (1.4:1 on white) is decorative and hidden from assistive technology. The `.kicker` and `.player-label` styles now use the foreground token, so they no longer depend on pika-ui's inline color to pass. |
| 1.4.4 Resize Text (Level AA) | Supports | Text is sized in `rem`. At 640 CSS px (equivalent to 200% zoom on a 1280 px window), no page scrolls horizontally. |
| 1.4.5 Images of Text (Level AA) | Supports | All pixel-style typography is live text in web fonts (Press Start 2P, VT323). |
| 1.4.10 Reflow (Level AA 2.1 and 2.2) | Supports | At 320 CSS px, none of the 52 page states scrolls horizontally (verified by script). Card grids use `minmax(min(280px, 100%), 1fr)`, the HUD wraps, and pixel-font headings wrap with `overflow-wrap: anywhere` and `hyphens: auto`. |
| 1.4.11 Non-text Contrast (Level AA 2.1 and 2.2) | Supports | Button and card borders are black on cream (19:1) or yellow on dark plum (14.3:1). Focus indicators meet the same ratios. The house illustrations are decorative and do not need to meet this criterion. |
| 1.4.12 Text Spacing (Level AA 2.1 and 2.2) | Supports | With the WCAG text-spacing overrides applied, no content was clipped or overlapped on the house navigation cards (verified by script). |
| 1.4.13 Content on Hover or Focus (Level AA 2.1 and 2.2) | Not Applicable | No content appears on hover or focus. |
| 2.4.5 Multiple Ways (Level AA) | Supports | Every page is reachable from the house navigation, which lists all pages and appears on every map and house page, and from the breadcrumb and back-to-map control. |
| 2.4.6 Headings and Labels (Level AA) | Supports | Page headings and control labels describe their content. The glossary section's heading is "Glossary" / "Glosario". |
| 2.4.7 Focus Visible (Level AA) | Supports | A global `:focus-visible` rule draws a 4 px outline with `!important`, which also overrides the `outline: none` that pika-ui sets inline. *Note:* the current house link already has a 4 px purple outline, so on that link focus shows only as a change from purple to black. |
| 2.4.11 Focus Not Obscured (Minimum) (Level AA 2.2) | Supports | There are no sticky or fixed overlays that could cover focused elements. |
| 2.5.7 Dragging Movements (Level AA 2.2) | Not Applicable | No dragging. |
| 2.5.8 Target Size (Minimum) (Level AA 2.2) | Supports | No link, button or select is smaller than 24 × 24 CSS px (verified by script). pika-ui buttons and the language pills have a 44 px minimum. |
| 3.1.2 Language of Parts (Level AA) | Supports | All interface text comes from the locale files and is translated, including the HUD role, project and level badges, link text, contact calls to action, the email subject and route announcements (for example "Página cargada: Proyectos"). Each language button has a `lang` attribute, so its name is spoken in its own language. The English name "Web Content Accessibility Guidelines" in the Spanish glossary is marked `lang="en"`. Proper nouns, brand names and technical terms (GitHub, React, UX/UI) are left untranslated, as the criterion allows. |
| 3.2.3 Consistent Navigation (Level AA) | Supports | The HUD and house navigation appear in the same relative order on all map and house pages. |
| 3.2.4 Consistent Identification (Level AA) | Supports | The same functions ("CHANGE QUEST", "NIGHT", house links) have the same labels across pages. |
| 3.3.3 Error Suggestion (Level AA) | Not Applicable | No input can produce errors. |
| 3.3.4 Error Prevention (Legal, Financial, Data) (Level AA) | Not Applicable | No transactions or data submission. |
| 3.3.8 Accessible Authentication (Minimum) (Level AA 2.2) | Not Applicable | No authentication. |
| 4.1.3 Status Messages (Level AA 2.1 and 2.2) | Supports | A polite live region announces page changes in the active language ("Projects loaded" / "Página cargada: Proyectos"), and the loading fallback uses `role="status"`. |

## Table 3: Success Criteria, Level AAA

Not evaluated.

---

## Remediation log

All issues found in revision 1 (December 10, 2026) are resolved. Each fix was verified by running the full axe-core scan and the scripted reflow, name and language checks again.

| # | Criteria | Issue (revision 1) | Fix | Status |
|---|---|---|---|---|
| 1 | 1.4.10 | Horizontal scrolling at 320 px on Job History (443 px), Certifications (401–426 px), Consultancy map (345 px) and the Spanish maps (330 px) | Card grids use `minmax(min(280px, 100%), 1fr)`; `.hud-stats` wraps; `.xp-bar` is `width: min(220px, 100%)`; headings use `overflow-wrap: anywhere` and `hyphens: auto` (`src/styles/index.css`). | Resolved |
| 2 | 1.3.1, 4.1.2 | House link `aria-label` hid the hint and "VISITED" status | Removed the `aria-label`; the name now comes from the link content (`HouseNavigation.tsx`). | Resolved |
| 3 | 1.3.1 | Technology tags rendered empty | Pass `label` to pika-ui `Tag`; the `Tag` type declaration now requires `label` (`HouseView.tsx`, `src/types/pika-ui.d.ts`). | Resolved |
| 4 | 1.3.1 | Heading level skipped from h1 to h3 on Job History | Highlight cards changed to `<h2>`, with their original look kept; added a visually hidden "Career timeline" `<h2>` before the job list (`HouseView.tsx`, `index.css`). | Resolved |
| 5 | 2.4.6 | Glossary section had the heading "WORLD MAP" | New `glossaryTitle` key: "Glossary" / "Glosario". | Resolved |
| 6 | 3.1.2 | Hard-coded English on Spanish pages | New locale keys: `hud.role`, `player.classValue`, `projects.stage`, `projects.liveSite`, `projects.github`, `experience.level`, `experience.timelineTitle`, `contact.githubCta`, `contact.linkedinCta`, `contact.subjectConsultancy`, `contact.subjectPortfolio`, `a11y.announcePage`. Added `lang="en"` to the English glossary entry. | Resolved |
| 7 | 4.1.2 | `aria-label` on a generic `<div>` | Removed from `.hud-stats` (`MapView.tsx`). | Resolved |
| 8 | 2.4.3 | Non-interactive regions in the tab order | Removed `tabIndex={0}` from the player card and the skills list. | Resolved |
| 9 | 2.4.4 | Repeated "LIVE SITE ↗" / "GITHUB ↗" links with no new-tab notice | Added visually hidden project name and new-tab notice; arrows marked `aria-hidden`. | Resolved |
| 10 | 2.5.3 | Accessible name did not start with the visible text | Language buttons drop `aria-label` and use visible code plus hidden language name ("EN (English)"), with `lang` set. | Resolved |
| 11 | 1.4.3 | `.kicker` and `.player-label` were styled `#ffd700` (1.27:1 on the light background) | Changed to `var(--pk-foreground)`, which matches what was already rendered. | Resolved |

Also fixed during remediation: the ◆ bullets in the job achievements and the ✉ on the "Send message" button are now `aria-hidden`, so screen readers no longer announce them as symbols.

### Open items

- **Assistive-technology testing:** not yet done. Test with VoiceOver (macOS and iOS) and NVDA before using this report for procurement.
- **2.4.7 Focus Visible:** on the current house link, focus appears only as a colour change of the existing outline (purple to black). This meets the criterion, but a more distinct focus style there, such as a larger offset, would help.

---

*"Voluntary Product Accessibility Template" and "VPAT" are registered service marks of the Information Technology Industry Council (ITI).*
