# UI roadmap

This file tracks the UI and UX redesign: what each version changed, how it
scored, and what comes next. Scores come from the `ui-score` skill
(`.claude/skills/ui-score/SKILL.md`). They are judgments from screenshots, made
with one fixed rubric so that versions can be compared.

## Scorecard

| Version | PR | First impression | Path to action | Hierarchy | Brand | Motion | Accessibility | Responsive | Empty states | Total /40 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v0.1 | #1 | 1 | 2 | 4 | 4 | 2 | 4 | 4 | 1 | 22 |
| v0.2 | #4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 1 | 30 |
| v0.3 | #5 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 1 | 30 |
| v0.4 | #6 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 1 | 30 |
| v0.5 | crisp text | 4 | 5 | 4 | 5 | 4 | 4 | 4 | 1 | 31 |
| v0.6 | docs | 4 | 5 | 4 | 5 | 4 | 4 | 4 | 1 | 31 |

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

What moved from v0.2 to v0.3: no score. Sign-in and sign-up now show the
relay beside the form at desktop width, so the step from the landing page to
an account looks like the same product. That is continuity, which this rubric
does not measure. Mobile keeps the single column.

What moved from v0.3 to v0.4: no score. The hero's relay list became a
departure board, picked from four options. It keeps the provider order and
adds a third provider left on standby, and it matches the Routes editor
inside the app. On a phone each model sits under its provider name.

What moved from v0.4 to v0.5: brand consistency, 4 to 5. The type tokens
were in rem on a 14px root, so every page set its documented 13 / 14 / 16 /
20 / 28 px scale an eighth too small (labels at 11.4px). They are now pixels,
and the landing board no longer blurs its text on Windows.

What moved from v0.5 to v0.6: no score. The docs now live at `/docs`,
reached from the landing header (from 640 px up), the landing footer and the
dashboard sidebar. The scored screens are unchanged except the landing
header, which still fits on one line at 390 px. The docs pages were checked at
1440, 1024 and 390 px in light and dark mode, and by keyboard.

## Next

Ordered by what a new user meets first.

1. **Land PRs #2 and #3.** They write the Overview, Usage, Logs, Settings and
   Account pages. The Overview link is now `/overview`, so the get-started
   sequence there should link back to it.
2. **Auth pages.** Done in v0.3.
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
