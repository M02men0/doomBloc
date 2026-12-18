# doomBloc 0.2

A Chrome Manifest V3 extension for desktop www.youtube.com. It hides Shorts shelves, cards, tabs, chips and navigation entries. Opening a valid Shorts link loads the same video in the standard player, preserving timestamps and playlist parameters. Normal recommendations and YouTube themes are unchanged.

## Install

Extract the ZIP. In chrome://extensions enable Developer mode, choose Load unpacked and select the folder containing manifest.json. Disable older copies and refresh YouTube tabs. When updating the same folder, click Reload on the extension.

## Development

No build step. CSS handles dynamically inserted elements and changes to existing links. The content script handles initial loads, same-document navigation and restored pages. No background service, analytics or storage.

Run `node tests/browser.mjs` from the source root with Node 20+ and Microsoft Edge on Windows, or set CHROMIUM to a Chromium executable supporting --load-extension. Tests use a temporary profile and local HTML fixtures with the manifest match pattern changed to loopback.

For a live check, scroll Home and Search, visit a channel, open a shared Short with a timestamp and use Back. Check that regular videos remain visible. YouTube markup varies by rollout and language.

## Project documentation

- [Agent instructions](AGENTS.md) cover coding conventions and handoffs.
- [Project state](PROJECT_STATE.md) summarizes the implementation, test results and next task.
- [Version plan](ROADMAP.md) defines proposed features and acceptance criteria.
- [Changelog](CHANGELOG.md) tracks implemented changes.

For a new coding session, open the project root in VS Code and start with AGENTS.md and PROJECT_STATE.md. Keep these files with the source so future sessions can pick up the work without the chat history.

## Live checks

- [ ] Scroll Home, Search and Subscriptions. Check that Shorts disappear while ordinary videos remain visible.
- [ ] Check expanded and collapsed navigation, channel tabs and search filters. Try a second language if available.
- [ ] Open a real shared Short with a timestamp. Confirm the standard player opens the same video at the expected position.
- [ ] Follow a Short from within YouTube and press Back. Confirm you return to the previous page without a redirect loop.
- [ ] Check that comments, description links, playlists and regular recommendations still work.

Record the date, browser, locale and any failures in PROJECT_STATE.md. Keep fixture results separate from live checks.

## Packaging

For v0.2 the runtime needs only `manifest.json`, `content.js` and `styles.css`. Include LICENSE and README.md. If including this README in a source bundle, keep the linked Markdown files and tests alongside it. Keep manifest.json at the archive root. Verify the manifest version and load a freshly extracted copy before publishing.
