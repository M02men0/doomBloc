# Working on doomBloc

Start with [PROJECT_STATE.md](PROJECT_STATE.md) for the current handoff. Read [ROADMAP.md](ROADMAP.md) when planning features and [README.md](README.md) for setup. The user's current request sets the scope. A planned feature is not an assignment.

## Before editing

1. Check the working tree and read the files involved. Preserve unrelated changes.
2. Check the version and active files in `manifest.json`. If the docs disagree with the implementation, verify the behavior and correct the stale note.
3. Identify a case that should change and a nearby case that must keep working.

## Implementation rules

- Prefer scoped CSS for visible elements. Test both adding a matching element and recycling it into a regular video. Avoid broad rules that hide an entire card because its description mentions a Short.
- Keep redirects limited to exact video routes. Preserve query parameters, fragments and Back behavior. Handle both a fresh load and navigation inside YouTube.
- Keep the content script compatible with its manifest entry. It runs at document start, before the body may exist. Avoid top-level module imports in the classic script.
- Keep the extension local by default. Explain any new permission, site access, persistent data or dependency in the change summary.
- Preserve ordinary YouTube behavior outside the requested feature. Avoid unrelated styling and full-page rescans.

## Verification and handoff

Run `node --check content.js` and `node tests/browser.mjs` from the project root for runtime changes. Extend the fixtures for changed behavior. If adding extension files, update the fixture copy step and packaging list. Follow the live checks in the README when possible. Report failed or skipped checks explicitly.

Update only the documents affected by the work.

| File | When to update |
| --- | --- |
| [PROJECT_STATE.md](PROJECT_STATE.md) | Replace outdated status, verification evidence and next steps at handoff. |
| [ROADMAP.md](ROADMAP.md) | Scope, priority or milestone status changes. |
| [CHANGELOG.md](CHANGELOG.md) | Record user-visible changes under Unreleased until versioned. |
| [README.md](README.md) | Installation, behavior, test commands or packaging changes. |
| AGENTS.md | Durable development conventions change. |

Finish with what changed, what was verified and what remains. Keep chat transcripts, credentials and personal browsing data out of the repository.
