# doomBloc project handoff

**Last checked 2026-12-17 · v0.2 · Desktop YouTube**

doomBloc removes entry points into the Shorts feed while keeping individual shared videos watchable. A new installation has no settings UI. Ordinary recommendations, comments, autoplay and the homepage feed remain enabled.

## Current baseline

The repository contains the v0.2 source and browser tests. A local ZIP was built for unpacked installation. Live verification and Chrome Web Store publication are pending.

| File | Responsibility |
| --- | --- |
| [manifest.json](manifest.json) | Manifest V3. Injects CSS and JavaScript at document start on `https://www.youtube.com/*`. No extra API permissions. |
| [styles.css](styles.css) | Hides matching shelves, cards, navigation entries, tabs and chips. CSS re-evaluates when YouTube inserts or reuses nodes. |
| [content.js](content.js) | Checks the initial URL, Navigation API entry changes, YouTube navigation completion and page restoration. |
| [tests/browser.mjs](tests/browser.mjs) | Loads a temporary unpacked copy against loopback HTML in a fresh browser profile. |

### Decisions worth preserving

CSS replaced the old debounced observer because the observer could discard earlier batches. Only URL changes require JavaScript today. There is no active rules engine, bundler, service worker, telemetry or stored preference.

A path like `/shorts/abcdefgh_-1?t=12#abc` becomes `/watch?t=12&v=abcdefgh_-1#abc`. The path ID overrides any existing `v`. Replacing the current history entry avoids putting the Shorts route directly behind the player. The bare `/shorts` feed, channel tabs and malformed IDs do not redirect.

## Verification

- **Passed 2026-12-17** — JavaScript syntax check and 4/4 Edge fixture cases. Direct load, in-page navigation, channel route and malformed ID. Each case also checks shelf insertion, navigation hiding and reused cards.
- **Pending** — [Live YouTube checks](README.md#live-checks). Markup changes and localized labels may bypass selectors. The fixtures do not prove real playback, Back behavior or coverage of every layout.

## Next session

1. Check v0.2 on live YouTube. Capture a minimal sanitized HTML example for any missed element and add a regression test.
2. For [v0.3](ROADMAP.md), start with one persistent Shorts toggle that controls both CSS and redirects. Test disabling it in an already-open tab before adding presets.
3. Decide whether to expose separate controls for hiding Shorts and converting shared links. The proposed first pass groups them.
