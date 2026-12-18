# doomBloc version plan

The goal is to let people watch a chosen video without being drawn into an endless feed. Future milestones are proposals. The order below reflects dependencies, with no fixed release dates.

| Version | Status | Outcome |
| --- | --- | --- |
| v0.1 | Historical | Initial YouTube Shorts filtering |
| v0.2 | Packaged locally | Hide Shorts and open shared clips in the regular player |
| v0.3 | Next | Choose what to hide and remember those choices |
| v0.4 | Planned | Search-first homepage and timed focus sessions |
| v1.0 | Proposed | Multi-site support and Chrome Web Store release |

## v0.2 — Reliability

- [x] Replace the broken module path and observer with declarative CSS and a standalone script.
- [x] Redirect individual Shorts on direct loads and in-page navigation.
- [x] Run automated browser fixtures and package the extension.
- [ ] Verify real YouTube layouts, playback and history using the [live checklist](README.md#live-checks).

## v0.3 — Popup and preferences

- [ ] Add a keyboard-accessible popup with switches and a reset action.
- [ ] Save preferences locally and apply changes to open YouTube tabs without a refresh.
- [ ] Implement Light, Focus and Strict presets. Show Custom when the switches differ from all presets.
- [ ] Test first install, upgrade from v0.2, restart, two open tabs and restoring hidden content.

Proposed defaults keep the existing experience for users who upgrade.

| Control | Light (default) | Focus | Strict |
| --- | --- | --- | --- |
| Hide Shorts and convert links | On | On | On |
| Hide watch-page recommendations | Off | On | On |
| Hide home feed | Off | On | On |
| Disable autoplay | Off | On | On |
| Hide comments and trending links | Off | Off | On |

**Ready when** users can change each setting independently, reopen the browser with preferences intact and reset to v0.2 behavior. Verify that playlist controls and search remain usable.

## v0.4 — Intentional browsing

- [ ] Offer a search-first homepage with shortcuts to subscriptions and playlists.
- [ ] Add timed focus sessions, a visible end time and an explicit early-exit flow.
- [ ] Restore prior preferences after expiry, including when the browser was closed.

**Ready when** a user can start a session, search for a video, watch it and return to their prior settings without losing custom choices.

## v1.0 — Broader rollout

- [ ] Verify one additional site end to end. Candidates include Instagram Reels and Facebook Reels.
- [ ] Isolate site-specific selectors and request access only for sites the user enables.
- [ ] Run cross-site regression checks, review permissions and privacy disclosures, and prepare store assets and release notes.
- [ ] Submit the tested package and record publication separately from submission.

**Ready when** supported sites pass live checks independently and the published package matches the tested version.

## Unscheduled ideas

Channel exceptions, scheduled sessions, optional local counts of blocked items, and feed controls for Reddit, X or LinkedIn. Revisit these after the core controls are reliable.
