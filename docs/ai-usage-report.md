# AI Usage Report — Assignment 4

| | |
| --- | --- |
| **Project** | Bahaa Najjar — Personal Web Application (SWE363 Assignment 4) |
| **Student** | Bahaa Mamdouh Najjar |
| **Student ID** | `202372990` |
| **Report date** | 2026-11-28 |

This report covers Assignment 4: the command palette, deployment, documentation and presentation. Assignment 4 builds on the Assignment 3 repository, whose AI use is declared in its own report (the A3 commit history is included in this repository).

## 1. AI tools used

| Tool | Model | How I used it |
| --- | --- | --- |
| **Claude Code** (Anthropic's terminal coding agent) | Claude Opus 5.5 (`claude-opus-5-5`) | Main assistant, in the same session that built Assignment 3. It asked me to decide the plan (§3), then built and tested the command palette, deployed the site, ran Lighthouse on the live site, and drafted the documentation. |
| Claude Code sub-agent (`general-purpose`) | Claude Opus 5.5 (inherited) | Drafted the presentation: `presentation/slides.html` → `slides.pdf` (12 slides) and the speaker script `presentation/script.md`, from a fact sheet the main session wrote. It rendered every slide and checked it for overflow. |
| Lighthouse 12.8 (run by Claude Code) | n/a (a measuring tool, not AI) | Audits of the live GitHub Pages site. |

**AI used for the presentation (declared as required):** the slide content, layout and speaker script were drafted by the sub-agent above (C02), then corrected by the main session (C01) to match the real build. The *voice-over and video recording* (`demo-video.mp4`) are mine; no AI was used for the recording or video editing. *(Student: change this sentence if you use any AI tool for the video.)*

## 2. Use cases: what AI helped with

| Area | Assistance |
| --- | --- |
| Planning | Proposed the A4 innovation options. I chose the command palette and GitHub Pages deployment (§3). |
| Innovation: command palette | A native `<dialog>` with an accessible combobox/listbox, fuzzy scoring, grouped results built from the live page (theme, sections, projects, GitHub repos), and bilingual copy. |
| Debugging | (1) The first palette test run failed because an old local server from A3 was still running on the test port. The AI found it and stopped it. (2) WebKit did not return focus to the Quick actions button after Esc, because Safari doesn't focus clicked buttons. It added explicit focus restoration. (3) In Arabic, the placeholder rendered left-to-right because of `dir="auto"` on an empty input; this was spotted in a screenshot. (4) The tests' `getByRole("combobox")` also matched the two `<select>` elements, so the locator was scoped to the dialog. |
| Testing | `tests/palette.spec.js`: 12 tests × 5 browser/device profiles. Full suite: 1,247 passed. |
| Deployment | Enabled GitHub Pages through the GitHub API, moved the absolute URLs to the A4 address, and checked the live pages (HTTP 200) and their Lighthouse scores. |
| Documentation | README, the user guide, technical documentation §15–16 and the live performance table, design-docs §21, and this report. |
| Presentation | Slides and speaker script (sub-agent C02). The main session then fixed details that didn't match the real site: the trigger is a "Quick actions" button, not a header button; the theme label reads "Switch to dark theme"; the test count; and the offline demo step, which needs the cache cleared to show the error. |

## 3. Decisions I made

1. **Innovation:** a command palette (Ctrl/⌘+K), chosen over adding more to the GitHub feed.
2. **Deployment:** GitHub Pages on this repository.
3. **Presentation:** AI drafts the slides and script; I record the narrated video myself.
4. **Commits are authored by me only.** No AI co-author line, and AI-assisted commits carry the course's `Assisted-by:` trailer.
5. **Keep it simple:** no frameworks, no build step, no backend. Build on A3 instead of redesigning.

## 4. How the main AI-generated code works

My explanation of the command palette:

- **Why `<dialog>`:** `showModal()` makes the rest of the page inert, traps focus inside, and closes on <kbd>Esc</kbd>, all built in. Writing that by hand is a common source of accessibility bugs.
- **Combobox + listbox:** focus stays in the search input the whole time. The arrow keys only change which option is "active": the input's `aria-activedescendant` points at that option's id, and the option gets `aria-selected="true"`. Screen readers read the active option while the user keeps typing.
- **Fuzzy matching:** `termScore()` gives 4 points if the text starts with the typed word, 3 if a word in the text starts with it, 2 if it appears anywhere, and 1 if its letters just appear in order (that's how "thm" finds "theme"). Every typed word must score above 0, and results keep their group order, best scores first.
- **Fresh items each time:** `buildPaletteItems()` runs on every open, so the theme action says "light" or "dark" correctly, and repositories from the GitHub feed appear once they have loaded.
- **Close, then act:** `runPaletteItem()` closes the dialog and restores focus *before* running the action. Then an action that moves focus (like jumping to a section) isn't undone by the dialog's own focus restoration.

## 5. Verification and my edits

**Verification performed during the session** (by Claude Code, in my terminal):

- `node --check js/script.js` after every change.
- Playwright on Chromium, Firefox, WebKit, Pixel 7 and iPhone 14: **1,247 passed, 0 failed** (the 133 skips are layout-specific).
- Screenshots of the palette in English (light, desktop) and Arabic (dark, mobile), and of the hero buttons on mobile.
- The live site returns HTTP 200 for both pages. Lighthouse on the live site: Accessibility, Best Practices and SEO 100 on both pages; performance 89–100 on mobile and 98–100 on desktop.
- Every slide rendered to an image and checked visually (by the sub-agent, and again by the main session after the corrections).

**My own edits and checks:**

- None to the generated code: reviewed and kept as generated.
- *(Student: before submitting, add what you changed or tested yourself. For example: trying ⌘K on your own laptop, opening the live site on your phone, or editing the speaker script into your own words.)*

## 6. Benefits, challenges, and what I learned

**Benefits**

- I could build an innovative, accessible feature (the palette) in the time available, with tests on every browser engine.
- Having the AI write a fact sheet first and then generate slides from it kept the slides accurate, and the main session caught the few places that didn't match the real site.
- Running Lighthouse on the *deployed* site, not just locally, showed the real numbers that include compression and caching.

**Challenges**

- Safari's focus behavior differs from Chrome's. The bug only showed up because the tests run on WebKit.
- An old local server from A3 kept answering on the test port, so the new tests ran against old code until it was found.
- Mobile Lighthouse scores vary between runs (89, 95 and 100 on the same page), so the docs report a range instead of one flattering number.
- A presentation can't be fully automated: the narrated video still needs a person.

**What I learned** *(Student: rewrite in your own words.)*

- How to build an accessible modal with the native `<dialog>` element, and the combobox/listbox pattern with `aria-activedescendant`.
- How simple fuzzy scoring works, and how to rank results.
- How to deploy a static site with GitHub Pages and why absolute canonical/Open Graph URLs matter.
- Why real cross-browser testing matters (the Safari focus difference).
- How to structure a technical presentation: introduction, demo, deep dive, conclusion.

## 7. Usage Log

One row per AI conversation (`C…`) or AI-generated artifact (`A…`). Full conversations go in the evidence ZIP under `conversations/`; the AI's output before my edits goes under `artifacts/`.

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|----|--------------|------|---------|----------------|------------------------------------------|
| C01 | Claude Code (Claude Opus 5.5) | 2026-11-28 | Main session (shared with A3): planning with my decisions, command palette, deployment, docs, slide corrections | See A01–A04 | Playwright suite, screenshots, live Lighthouse (§5). **My changes:** none to the generated code. I made the decisions in §3. |
| C02 | Claude Code sub-agent `general-purpose` (Claude Opus 5.5) | 2026-11-28 | Drafted the slide deck and speaker script from the main session's fact sheet | `presentation/slides.html`, `presentation/slides.pdf`, `presentation/script.md` | Rendered all 12 slides and checked them visually. C01 then corrected 4 details (see A03). **My changes:** None: reviewed and kept as generated. |
| A01 | Claude Code (Claude Opus 5.5) | 2026-11-28 | Command palette (commit `ebd6b64`) | `index.html`, `en.html`, `css/styles.css`, `js/script.js` | Palette specs on 5 profiles; screenshots. **My changes:** None: reviewed and kept as generated. |
| A02 | Claude Code (Claude Opus 5.5) | 2026-11-28 | Palette tests and the A4 brief (commit `8b46f14`) | `tests/palette.spec.js`, `docs/course/assignment4-guidelines.md` | Full suite, 1,247 passed. **My changes:** None: reviewed and kept as generated. |
| A03 | Claude Code (C01 + C02) | 2026-11-28 | Presentation files and A4 URLs (commit `63776a4`) | `presentation/*`, `index.html`, `en.html` | Slide 7 re-rendered after the corrections; the live URLs return 200. **My changes:** None: reviewed and kept as generated. |
| A04 | Claude Code (Claude Opus 5.5) | 2026-11-28 | Documentation: README, user guide, technical docs §11/§15/§16, design-docs §21, this report (the "docs:" commit that adds the user guide) | `README.md`, `docs/*.md` | Checked against the code, the test output and the live Lighthouse runs. **My changes:** None: reviewed and kept as generated. |

## 8. AI evidence ZIP

Submitted on Blackboard as `202372990-bahaanajjar-assignment4-ai-evidence.zip`, together with the repository link. **Not committed** to this repository (`.gitignore` excludes `conversations/`, `artifacts/` and `*-ai-evidence.zip`).

```text
202372990-bahaanajjar-assignment4-ai-evidence.zip
├── conversations/
│   ├── C01-claude-code-main-session.md       # /export from Claude Code
│   ├── C01-claude-code-main-session.jsonl    # raw, unedited transcript
│   └── C02-slides-subagent.jsonl             # sub-agent transcript
└── artifacts/
    └── A01…A04 *.patch                       # AI output before my edits (git format-patch)
```

## 9. Declaration

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Bahaa Mamdouh Najjar
**Student ID:** `202372990`
**Date:** 2026-11-28
