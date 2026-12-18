# Instructions for AI agents

These rules apply to every AI agent working in this repo, including Claude and Codex. `CLAUDE.md` only imports this file, so change the rules here.

## What this project is

An onboarding course about content syndication, for people joining the team with no background in it. It starts from the basics and grows as we learn. It is a plain HTML and CSS site, published with GitHub Pages.

Read `PLAN.md` before starting work. It says what exists, what is next and what is undecided.

## Strict rules

1. **Never push to a company repo.** This covers every repo in the `hotstar` GitHub organization, and every branch, tag and pull request. Treat those repos as read-only.
2. **Never add co-authors or AI attribution** to commits or pull requests. No `Co-Authored-By` lines and no "Generated with" lines, for any tool or person.
3. **Commit and push only when the user asks.** Being asked once does not cover later changes.
4. **Never guess.** If a fact is not confirmed, say so on the page or ask the user.
5. **Keep the site in this repo.** Do not publish it to Claude artifacts or any other hosting service.

## Commits

Use a one-line message with a type prefix, such as `docs: add chapter on rights`.

Turn on the commit check once in every new clone:

```
git config core.hooksPath .githooks
```

Never skip it with `--no-verify`.

## Writing

- Write for a beginner. Use simple words and short sentences, and explain each new term when it first appears.
- Teach with an example and a visual wherever they help.
- Link the sources for facts about companies, dates and numbers, and give the date they were checked.
- Label invented examples as invented.

## Site

- Keep it simple: no framework, no build step, and no new folders until they are needed.
- The left menu for every page lives in `nav.js`. Add each new chapter to the list there.
- `style.css` is shared by all pages. When it changes, raise the version in each page's link, such as `style.css?v=3`, so browsers load the new one.
- Check layout changes at phone width, 1470, 1920, 2560 and 3440 pixels, in light and dark mode.
- Content should fill wide screens evenly and never sit shifted to the left.

## After each piece of work

Update `PLAN.md` if the status, structure or a decision changed.
