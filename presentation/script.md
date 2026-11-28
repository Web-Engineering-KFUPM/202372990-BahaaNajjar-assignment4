# SWE363 Assignment 4: Speaker Script

Bahaa Najjar · 202372990 · target length about 6 minutes

| Part | Slides | Time |
|---|---|---|
| 1. Introduction | 1–2 | 1:00 |
| 2. Technical demonstration | 3–9 | 3:20 |
| 3. Technical deep dive | 10–11 | 1:00 |
| 4. Conclusion | 12 | 0:45 |
| **Total** | | **6:05** |

**Before recording**
- Open the live site in a fresh browser profile (or clear its site data), so the visitor card shows a first visit and the theme starts light.
- Keep the slides in one window and the live site in another. Have DevTools open on the site, docked, on the Network tab.
- Make sure the command palette is deployed on the live site.
- Try the offline step once beforehand. If the cache is still fresh, "Try again" may just show the saved list with no message. If so, say that out loud, because it is the stale fallback working.

---

## Slide 1 · Title (0:15, at 0:00)

Hi, I'm Bahaa Najjar, student ID 202372990. This is my final project for SWE363: my personal portfolio. It's a bilingual web app that shows my real work and keeps itself up to date with live data from GitHub.

## Slide 2 · Overview & motivation (0:45, at 0:15)

A bit about why I built it. I'm Co-Founder and CTO at ByteVectors, and I build web products, mobile apps and games. Things like Fix My Bad Resume, Sanad, Unis Market, Refit, and Last Trial, which is on Steam. I wanted one place that shows the things I've actually shipped, in both of my languages, Arabic and English.

So I had four goals. Show real products, not class exercises. Support Arabic and English properly, with real right-to-left layout. Stay current on its own using live GitHub data. And be fast and accessible, and still work if JavaScript is turned off.

## Slide 3 · Feature tour (0:20, at 1:00)

The project grew over four assignments. A1 was the bilingual, responsive base. A2 added interaction: filtering and search, a saved theme, and form validation. A3 brought in live data from GitHub and a visitor card. And A4 is polish: a command palette, performance work, and a full test suite.

## Slide 4 · Live demo (1:30, at 1:20)

Let me show you the live site. *(Switch to the browser.)*

1. **Arabic page.** "This is the default page, in Arabic, right to left." Scroll a little past the hero.
2. **Language switch.** Click the language switch in the header. "One click and we're on the English page."
3. **Theme.** Click the theme toggle to switch to dark, then reload. "The theme is saved, so it stays dark after a reload."
4. **Projects.** Scroll to Projects. Click a filter chip, then type a word in the search box. "Filtering and search are instant. On the Arabic page, search also ignores diacritics."
5. **Fresh from GitHub.** Scroll to the GitHub section. Pick a language in the filter, then set the sort to "Most stars". "These are my real repositories, live from the GitHub API, and the page remembers how I sorted them."
6. **Offline.** In DevTools, open Application → Storage → **Clear site data**, set Network to **Offline**, and reload. "Instead of a broken section, I get a clear offline message and a Try again button." Set Network back to **No throttling** and click **Try again**. "And it recovers right away." (If an older list is saved, the page shows that list with a note instead of an error.)
7. **Visitor card.** Type a name in the visitor card and save it. "It greets me by name and by time of day." Scroll down to the contact form. "And it has filled in my name for me."
8. **Command palette.** Press ⌘K (Ctrl+K on Windows). Type "theme" and press Enter. "Theme switched without touching the mouse." Press ⌘K again, type a repository name, use the arrow keys, and press Enter to open it on GitHub. Come back to the tab, open the palette once more and press Esc to close it.

*(Switch back to the slides.)*

## Slide 5 · Architecture (0:25, at 2:50)

Under the hood it's deliberately simple: plain HTML, CSS and JavaScript. There's no framework, no build step, and no runtime dependencies. There are two pages, Arabic and English, that share one stylesheet with design tokens for light and dark, and one deferred script. It's built with progressive enhancement, so all the content is there even without JavaScript. The script only adds features on top.

## Slide 6 · GitHub feed (0:15, at 3:15)

The GitHub feed is the most involved part. It caches results for fifteen minutes to stay under GitHub's limit of sixty requests an hour, gives up after eight seconds, and has a friendly message for every kind of failure. API text is always inserted as plain text, so it's safe from XSS.

## Slide 7 · Command palette (0:15, at 3:30)

The command palette is my A4 innovation. Ctrl or Command K lets you do almost anything from the keyboard, with fuzzy matching. It uses proper dialog and combobox semantics, so screen readers understand it too, and it works in both languages.

## Slide 8 · Quality (0:20, at 3:45)

I measured quality instead of guessing. Lighthouse gives a hundred for accessibility and best practices, and ninety-one to ninety-seven for performance on mobile, a hundred on desktop. I cut layout shift on mobile from 0.34 to zero, and assets from about 22 megabytes to about one. And there are 1,247 Playwright test runs across five browsers and devices, all passing.

## Slide 9 · AI integration (0:15, at 4:05)

I used Claude Code as a pair programmer, for planning, code, tests, docs and these slides. It even found the layout shift by measuring it, not guessing. I reviewed and tested every change, and it's all declared in my commits and in the AI usage report.

## Slide 10 · Challenges (0:35, at 4:20)

Now the challenges. Resolved: the layout shift, which I fixed by applying the compact header before the first paint. My tests also caught a real crash: when a browser blocks storage completely, the page broke, so now every storage access is guarded. The rate limit is handled with the cache and the stale fallback, and I removed most of the asset weight.

Still unresolved: the contact form doesn't actually send email, because there's no backend. The feed isn't authenticated, so heavy traffic could still hit the limit. And I don't have visual regression tests yet. Those are exactly my future work items.

## Slide 11 · Innovation & lessons (0:25, at 4:55)

Beyond the palette, I'm proud of Arabic search that ignores diacritics, a timer that only counts while the tab is visible, and tests that mock GitHub automatically. My main lessons: content that JavaScript reveals can shift the layout, so reserve the space before paint. Always design the error states for an API. Mock external services in tests. And measure first, then fix.

## Slide 12 · Conclusion (0:45, at 5:20)

To wrap up: I ended up with a portfolio in two languages that keeps itself current. It scores a hundred on accessibility and best practices, passes 1,247 tests, and does all of this with zero frameworks or dependencies.

Next, I'd like to add a real contact backend with a serverless function, blog and case-study pages, an offline mode as a PWA, and visual regression tests.

The site is live at the link on screen, and my GitHub is 0xffvirus. Thank you for watching.

*(End at about 6:05.)*
