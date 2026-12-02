# UI roadmap

This file tracks the UI and UX redesign: what each version changed, how it
scored, and what comes next. Scores come from the `ui-score` skill
(`.claude/skills/ui-score/SKILL.md`). They are judgments from screenshots, made
with one fixed rubric so that versions can be compared.

## Scorecard

| Version | PR | First impression | Path to action | Hierarchy | Brand | Motion | Accessibility | Responsive | Empty states | Total /40 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v0.1 | #1 | 1 | 2 | 4 | 4 | 2 | 4 | 4 | 1 | 22 |
| v0.2 | landing page | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 1 | 30 |

What moved from v0.1 to v0.2:

- **First impression, 1 to 4.** Before, a new visitor at `/` was sent straight
  to the sign-in form. Now `/` explains the gateway and shows a request falling
  back between providers.
- **Path to action, 2 to 5.** "Start building" is the one primary action in the
  header, the hero and the closing section. Signed-in visitors see "Open
  dashboard" instead.
- **Motion, 2 to 4.** The hero rises in once, and the relay demo loops one
  6 s story. Buttons respond to a press. It scores 4 rather than 5 because the
  dashboard has few action responses yet.
- **Empty states stay at 1.** Overview, Usage, Logs and Settings are still
  placeholders on `main`. Open PRs #2 and #3 fill them.

## Next

Ordered by what a new user meets first.

1. **Land PRs #2 and #3.** They write the Overview, Usage, Logs, Settings and
   Account pages. The Overview link is now `/overview`, so the get-started
   sequence there should link back to it.
2. **Auth pages.** Split layout at desktop width. The form on the left, a
   still relay panel on the right, so sign-up continues the landing page.
3. **Action responses in the dashboard.** The relay line drawing on save, a
   check when a key test passes, numbers that count up on Overview, skeleton
   rows in place of "Loading".
4. **Share image.** An Open Graph image of the relay demo for links in chat
   and social posts.
5. **Outside design skills, read before installing.** The candidates are
   `emilkowalski/skills` (animate), `jakubkrehel/skills` (better-layout,
   review) and `Owl-Listener/designer-skills` (screen-critique). Install one
   only after reading its SKILL.md and scripts, and score the version after
   it lands to see whether it helped.

## Resuming this work

A new session continues from here with no other prompt:

1. Read this file, then `docs/03-design-direction.md` and the `dev` skill.
2. Run `gh pr list --state open` to see what is in review.
3. Take the first unfinished item under **Next**, on a new branch from `main`.
4. Before opening its PR, run `npm run check`, check it in a browser, and add
   a scorecard row with the `ui-score` skill.
5. Mark the item done here in the same PR.
