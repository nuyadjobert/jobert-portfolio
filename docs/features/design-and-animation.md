# Design and animation

Same dark/gold and light themes, with new layouts and motion.

## Reusable pieces (check these before writing new ones)
| Piece | Where | Use |
|---|---|---|
| `.section-shell` class | `src/styles.css` | Page width for every section; pair with `px-5 sm:px-8 lg:px-12` |
| `<app-section-heading index label>` | `src/app/shared/components/section-heading/` | Numbered section line |
| `appScrollReveal` | `src/app/shared/directives/` | Adds `scroll-visible` when on screen |
| `appSpotlight`, `[tilt]="true"` | same | Pointer light and 3D tilt on cards |
| `appMagnetic` | same | Buttons lean toward the pointer |
| `reveal-up` class | `src/app/shared/styles/reveal-up.css` | Rise-in; list it in the component's `styleUrls` |
| `--ease-*`, `--dur-*` | `src/styles/motion.css` | Easing and timing |
| `<app-image-carousel>` | `src/app/components/projects/image-carousel/` | Screenshot stack |

## Sections
- **Navbar:** turns into a floating capsule on scroll and marks the active section.
- **Hero:** headline, rotating role, links, tech chips and three facts read from the data, beside the circular portrait.
- **About:** "How I work" in four steps (`HOW_I_WORK` in the data file) and a journey timeline.
- **Skills:** one shelf per category with a note and count; notes and brand colours are in `skills.component.ts`.
- **Education:** Education and Experience side by side on wide screens.
- **Projects:** `project-card`, `case-study` (popup) and `image-carousel`.
- **Contact and footer:** contact cards; footer with Gmail, GitHub and Facebook icons.
- **Site-wide:** scroll progress bar, page transitions, chat window motion.

## Rules
- Section titles use the shared `.section-title` class.
- Keep motion behind `prefers-reduced-motion`; content must show without it.
- Write tinted colors as `rgb(var(--color-gold) / 0.2)`. The `rgba(var(...), 0.2)` form is invalid and silently ignored.
- Use `overflow-x: clip`, not `hidden`, on `html` and `body`.
- Each component stylesheet must stay under 12 kB.

## How it was checked
Production build passed (font inlining off, because the build machine could not reach Google Fonts). Looked at desktop light and mobile dark in the browser, and opened the case study popup.

Not checked: Safari, Firefox, reduced motion, real touch devices.

## Update 2026-12-23
- **Projects:** the whole card opens the case study. The popup has a key-facts header and a section nav (Screens, Overview, Features, My work), with a lightbox for screenshots (`case-study/case-screens/`, `lightbox/`).
- **Education:** Experience first, then the certificate (opens in `certificate-viewer/`) and education.
- **Résumé:** `/resume` prints to 2 A4 pages.
- **Wording:** the site does not describe the owner as a student. Keep it that way, and do not claim graduation.
