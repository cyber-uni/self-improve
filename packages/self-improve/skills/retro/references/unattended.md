# Unattended run

No user will answer. Never ask a question, and never treat silence as an answer.

1. After `record read`: when `waiting` holds a proposal with `unattended: true`, skip. Read nothing else, propose
   nothing, write only `lastSkip` with `record write` (not `lastRun`), and report that the run was skipped.
2. Otherwise follow [run.md](run.md) through step 4, choose each candidate's form as the first paragraph of step 5
   says, and run the prune pass in [prune.md](prune.md). A friction of recurrence 1 that only an always-loaded line
   would stop goes to `singles`, not `waiting`.
3. Instead of asking, add each surviving candidate, each revert or replacement, each prune deletion, and the usage
   instruction to `waiting` with `unattended: true`. Do not route or hand over anything, ask where the knowledge store
   is, or write the owner record: that happens when the proposal is put to the owner. Write nothing in the agent setup
   and record no decision.
4. Record `lastRun` and report as run.md step 7 says, saying how many proposals wait.
