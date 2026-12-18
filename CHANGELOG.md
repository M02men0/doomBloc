# Changelog

This file records implemented changes. See [ROADMAP.md](ROADMAP.md) for future work.

## Unreleased

- Added agent guidance, a project handoff, a version plan and development checks. Extension behavior is unchanged.

## v0.2 — 2026-12-15 · Local package

- Shared Shorts open in the standard player with timestamps and other URL context preserved.
- Scoped CSS hides matching Shorts elements as YouTube updates the page.
- Replaced the module-based script and debounced observer with a standalone navigation handler.
- Removed the scripting permission, separate host permission declaration and unrelated theme overrides. The content script still runs on desktop YouTube.
- Added local browser tests for filtering and navigation.

## v0.1 — Initial implementation

- Introduced YouTube Shorts filtering and visual tweaks with a Manifest V3 extension.
