---
name: ui-score
description: Score the dashboard's UI and UX on a fixed rubric and record it in docs/05-roadmap.md, so each version can be compared with the last. Use after any PR that changes what a user sees, or when asked how the UI has improved.
---

# Scoring the UI

Each score is a judgment, so it is only useful when every version is scored the
same way. Use this rubric unchanged. To change the rubric, rescore the previous
version under the new one in the same PR.

## Collect evidence first

1. Start the app (see the `dev` skill). If port 3000 is taken, run
   `npx vite --port 3100 --strictPort` from `C:\llm-gateway-web`.
2. With `playwright-cli`, screenshot `/`, `/login`, `/overview` and one list page
   at 1440x900 and 390x844, in light and dark mode. Mock `/api/me` with
   `playwright-cli route` when no backend runs.
3. Check reduced motion with `playwright-cli set-reduced-motion reduce`.
4. To score the previous version, check out the commit before the change in a
   worktree and repeat steps 1 to 3 there.

Read the screenshots before you score. A criterion with no evidence scores
nothing and says so.

## Rubric

Score each criterion from 1 to 5. The total is out of 40.

| Criterion | 1 | 5 |
| --- | --- | --- |
| First impression | A visitor cannot tell what the product does | The hero explains it in one read |
| Path to action | No clear next step | One primary action on every screen, named by what it does |
| Visual hierarchy | Everything has equal weight | The eye lands on the heading, then the action, then the detail |
| Brand consistency | Off-token colours, fonts or radii | Only the tokens in `docs/03-design-direction.md` |
| Motion | None, or decoration on everything | One orchestrated moment, and motion that answers actions |
| Accessibility | Missing focus, contrast or labels | Visible focus, AA contrast, labelled controls, reduced motion respected |
| Responsive | Breaks at 390 px | Every page works at 390 px and 1440 px |
| Empty and loading states | Placeholders or blank screens | Each empty state names the next step |

## Record it

Add a row to the scorecard in `docs/05-roadmap.md` with the version, the PR,
each criterion's score and the total. Below the table, give one sentence for
each score that moved, naming the screen that moved it.
