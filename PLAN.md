# Plan

This plan is meant to change as we explore. Keep it short and current.

## Topics

| Topic | Status | Notes |
|---|---|---|
| Content syndication: what it is, why it exists, where it is used | First version live | `content-syndication.html` |
| Kafka from zero | First version | `kafka.html`. For complete beginners; comes before the system chapter |
| Other tools: database, XML, S3 | First version | `tools.html`. One short page, basics only |
| How the system works (the repo) | First version live | `repo.html`. Concepts only, with a section on each of the four jobs |
| The system’s parts | First version | `architecture.html`. Diagram of the real parts and the 11 steps; the code part comes after it |

## Coming later

- A separate repo and site for learning Go
- A page for our mistakes and what we learned from them

## Open questions

- Are Claude and Codex approved for company code and internal documents?
- Where can internal chapters live, such as the code part? This site is public.

## Decisions

- 2026-12-18: The site is plain HTML and CSS, hosted on GitHub Pages.
- 2026-12-18: Claude and Codex share one set of rules, in `AGENTS.md`.
- 2026-12-18: `index.html` is the front page. Each topic gets its own page once it has content.
- 2026-12-18: One left menu for all pages, kept in `nav.js`.
- 2026-12-18: The repo is taught top-down: the idea first, the code last.
- 2026-12-20: Things to learn first come before the system chapter. Kafka has its own page; the database, XML and S3 share one.
- 2026-12-18: Structure stays flexible. Confluence is only a link for now, not a topic.
