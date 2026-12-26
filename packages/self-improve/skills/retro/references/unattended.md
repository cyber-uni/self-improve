# Unattended run

No user will answer. Never ask a question, and never treat silence as an answer.

1. Run `run start --unattended`. With `stop: true`, report `say` and do nothing else: read no session and propose
   nothing. The script skips a run while an earlier unattended run's proposals wait, and records the skip.
2. Otherwise follow [run.md](run.md) through step 5, choosing each candidate's form and scope, then run the whole prune
   pass, [prune.md](prune.md), which a run with nothing to learn still needs. Do not route or hand
   over anything, ask where the knowledge store is, or write the owner record: that happens when the proposal is put.
3. Run `run save --run <id>` as run.md step 6 says, with each surviving candidate, revert, replacement, prune deletion, and the
   usage instruction. Put no question and follow none of the rest of step 6. With `stop: true`, report `say` and the
   failure's source, and stop.
   In the report, give each waiting proposal as its change. Where one would go, or who would get it, is not decided
   yet: do not say it is or will be handed over.
4. Write nothing in the agent setup and record no decision. Finish with `run report --run <id>` and report as run.md step 7 says,
   saying how many proposals wait and which was kept as seen once.
