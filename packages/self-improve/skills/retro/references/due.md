# Due check

1. Run `node <this skill's folder>/scripts/retro.mjs due`, with `--no-user` when the run has no user to answer.
2. Say each line of `notices`, if any: a setting that could not be read and what was used instead.
3. Act on `action`, and on nothing else:

| `action` | Do |
| --- | --- |
| `none` | Say nothing about a retrospective. |
| `due` | Say a retrospective is due and that `/self-improve:retro` (pnpm install: `pnpm-@cyber-uni+self-improve-retro`) starts it. |
| `waiting` | Say how many proposals (`waiting`) wait for an answer, instead of saying a new retrospective is due. |

With `offer: true`, also offer to start one (with `waiting`, to put the waiting proposals first), and start only on
a yes, following [run.md](run.md). With `offer: false`, start nothing.

The script records the raise itself. Write nothing else, and do not ask again if the offer is declined or ignored.
