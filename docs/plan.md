# Portfolio upgrade plan

Status: **built** (2026-12-23); see [todo.md](todo.md) for what is left. Design direction: **elevate the current look**.

## Goals
1. A more polished design with modern animation, same dark/gold and light themes.
2. A chatbot that answers from a keyword list, with a rate limit. (Groq was tried and dropped on 2026-12-23.)
3. Organized, reusable code in an MVC layout.
4. Docs for every new feature, so work is not repeated.
5. New Minute Burger design and images (waiting for your files).

## Code layout (MVC, adapted to Angular)

| Layer | Where | Holds |
|---|---|---|
| Model | `src/app/models/`, `src/app/data/` | Types and portfolio content |
| View | `*.component.html` / `.css`, `src/app/shared/` | Markup, styles, reusable UI |
| Controller | `*.component.ts`, `src/app/services/` | UI state and data access |
| API controller | `api/chat.ts` | Request checks and response |
| API model and services | `api/_lib/` | Message list, matcher, rate limit |

Vercel does not turn files under `api/_lib/` into endpoints.

## Shared pieces (use these before writing new ones)
- `<app-section-heading index="01" label="Journey">`
- `appScrollReveal`: reveal on scroll
- `appSpotlight`: pointer spotlight; add `[tilt]="true"` for 3D tilt
- `appMagnetic`: button leans toward the pointer
- `src/app/shared/styles/reveal-up.css`: rise-in on reveal
- `src/styles/motion.css`: easing and duration variables

## Chatbot
See [features/chatbot.md](features/chatbot.md).

## Feature docs
Each finished feature gets `docs/features/<name>.md`: what it does, which files, how to change it, how it was checked. Check `docs/todo.md` and `docs/features/` before starting new work.
