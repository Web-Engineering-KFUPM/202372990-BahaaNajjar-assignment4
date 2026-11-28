# Bahaa Najjar — Personal Web Application (SWE363 Assignment 4)

My finished portfolio web application. It is bilingual (Arabic/English), responsive and accessible, built with plain HTML, CSS and JavaScript, with no framework, no build step and no runtime dependencies. It shows my shipped products, pulls my latest work live from GitHub, remembers its visitors, and can be driven entirely from the keyboard with a command palette.

**▶ Live site: <https://web-engineering-kfupm.github.io/202372990-BahaaNajjar-assignment4/>** (Arabic) · [English](https://web-engineering-kfupm.github.io/202372990-BahaaNajjar-assignment4/en.html)

| | |
| --- | --- |
| **Student** | Bahaa Mamdouh Najjar · ID `202372990` |
| **Course** | SWE363 — Assignment 4: Personal Web Application |
| **Repository** | [`202372990-BahaaNajjar-assignment4`](https://github.com/Web-Engineering-KFUPM/202372990-BahaaNajjar-assignment4) (public) |
| **Presentation** | [`presentation/slides.pdf`](presentation/slides.pdf) · [speaker script](presentation/script.md) · `presentation/demo-video.mp4` |
| **User guide** | [`docs/user-guide.md`](docs/user-guide.md) |

## Features

| | Feature | Since |
| --- | --- | --- |
| ⌘K | **Command palette:** press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> (or **Quick actions**) to jump to any section, switch theme or language, open a project, or open any GitHub repository. Fuzzy search ("thm" → theme), keyboard-first, accessible, bilingual. | **A4** |
| 🌐 | **Live deployment** on GitHub Pages, with absolute canonical/hreflang/Open Graph URLs for search engines and link previews | **A4** |
| ⟳ | **Fresh from GitHub:** live repositories from the GitHub REST API, with a language filter and 4 sort orders, a 15-minute cache, loading skeletons, and friendly messages for offline, timeout, rate-limit and server errors | A3 |
| 👋 | **Visitor card:** remembers your name (and pre-fills the contact form), counts visits, greets by time of day, and times your visit | A3 |
| ⚡ | **Performance:** on the live site, Lighthouse mobile 89–100 (it varies by run) and desktop 98–100, with CLS ≈ 0. Assets went from 22 MB to 1 MB; responsive WebP images | A3–A4 |
| ⌕ | **Project filter + live search**, insensitive to accents and Arabic diacritics | A2 |
| ◐ | **Light/dark theme**, saved, with no flash on load; animations that respect reduced motion | A2 |
| ✓ | Validated contact form, brand identity (Echo pattern, diamond markers), Arabic RTL + English, accessible mobile menu | A1–A2 |

Quality (live site, Lighthouse 12.8): **Accessibility 100 · Best Practices 100 · SEO 100** on both pages, mobile and desktop, and **1,247 passing end-to-end tests** on Chromium, Firefox, WebKit, Pixel 7 and iPhone 14.

## Run locally

The site needs **nothing installed** and has no build step. It needs an internet connection only for the GitHub section.

**Option A: just open it.** Download or clone the repo, then double-click `index.html` (Arabic) or `en.html` (English).

**Option B: local server** (recommended; matches the live site). Requires [Node.js](https://nodejs.org) 20+:

```sh
git clone https://github.com/Web-Engineering-KFUPM/202372990-BahaaNajjar-assignment4.git
cd 202372990-BahaaNajjar-assignment4
npm start                  # serves the site at http://127.0.0.1:4173 (no install needed)
```

No Node? Run `python3 -m http.server 4173` instead. Open <http://127.0.0.1:4173>, and stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd>.

## How to use it

The full walkthrough is in the **[User Guide](docs/user-guide.md)**. In short:

1. **Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd>**, or tap **Quick actions**, to go anywhere or do anything. Try typing `theme`, `contact`, `flutter` or a repository name.
2. **Say hello** in the visitor card under the main buttons. The site remembers your name.
3. **Projects:** filter with the chips or search; open **Behind the project** for details and links.
4. **GitHub:** choose a language and sort order; **Show all** for the full list.
5. **Theme and language:** the moon/sun button and **EN** / **ع** in the header.
6. **Contact:** the form checks your input but **doesn't send anything**. Email me directly instead.

## Run the tests

```sh
npm install              # installs Playwright (dev only)
npx playwright install   # downloads Chromium, Firefox and WebKit, once
npm test                 # every browser and device profile
npm run test:chromium    # faster: one browser
npm run test:report      # open the HTML report
```

Playwright starts the local server itself. The GitHub API is mocked, so the tests are deterministic and work offline. See [technical documentation §13](docs/technical-documentation.md#13-testing).

## Project structure

```text
├── index.html                 Arabic page (default, RTL)
├── en.html                    English page
├── css/styles.css             Design tokens (light + dark), components, responsive rules, motion
├── js/script.js               Menu, filters/search, form, visitor card, GitHub feed, command palette, theme
├── assets/
│   ├── images/                Portrait and project screenshots (WebP), brand logos and patterns
│   └── font/                  Three Thmanyah Sans WOFF2 files (Arabic)
├── docs/
│   ├── user-guide.md          How to use the site
│   ├── technical-documentation.md   Architecture and how every feature works
│   ├── ai-usage-report.md     AI tools, usage log and declaration
│   ├── design-docs.md         Design system (soft-mono) and component decisions
│   ├── website-structure.md
│   └── course/                Assignment briefs
├── presentation/
│   ├── slides.pdf             Presentation slides (source: slides.html)
│   ├── script.md              Speaker script with the live-demo steps
│   └── demo-video.mp4         Recorded presentation
├── tests/                     Playwright end-to-end specs (+ fixtures.js: GitHub API mock)
├── scripts/                   Local static server, link-preview image generator
├── playwright.config.js
├── package.json               Dev-only (tests); the site itself needs nothing installed
└── .gitignore
```

## Architecture in one paragraph

Two static pages share one stylesheet and one deferred script. All content is in the HTML, so the site works without JavaScript, and the script adds the interactive features on top (progressive enhancement). A tiny inline script in `<head>` applies the saved theme and a `.js` class before first paint, so there is no theme flash and no layout jump. State lives in `localStorage`, wrapped in guards so that blocked storage never breaks anything. The only external service is GitHub's public REST API, which is cached and handles every failure. Details: [technical documentation](docs/technical-documentation.md).

## Deployment

GitHub Pages serves the `main` branch root (*Settings → Pages → Deploy from a branch → main / root*), so every push to `main` goes live within about a minute. If the address ever changes, update the absolute `canonical`, `hreflang`, `og:url` and `og:image` URLs in both HTML files.

## AI use

I used **Claude Code (Claude Opus 5.5)** throughout, for planning, code, tests, performance debugging, documentation and the presentation slides:

- **Planning:** mapping each requirement onto features. I made the product decisions.
- **Code:** the command palette (A4), plus the GitHub feed and visitor card (A3).
- **Tests:** the Playwright specs, with a mocked GitHub API.
- **Docs and presentation:** drafts of the docs and a sub-agent that drafted the slide deck and speaker script.

Every AI-assisted commit carries an `Assisted-by:` trailer. The full log, what I verified and the declaration are in **[docs/ai-usage-report.md](docs/ai-usage-report.md)**.

## Documentation

- [User guide](docs/user-guide.md): how to use every feature, and what each message means
- [Technical documentation](docs/technical-documentation.md): architecture; the API, logic and state (§2–4); performance (§11); testing (§13); the command palette (§15); deployment and compatibility (§16)
- [Design decisions](docs/design-docs.md): tokens, components, and the A3/A4 additions (§20–21)
- [AI usage report](docs/ai-usage-report.md)
