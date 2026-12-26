# Unattended run

No user will answer. Never ask a question, and never treat silence as an answer.

1. After `run start --unattended`: when `waiting` holds a proposal with `unattended: true`, skip. Read nothing else,
   propose nothing, write only `lastSkip` with `record write`, and report that the run was skipped.
2. Otherwise follow [run.md](run.md) through step 5, choosing each candidate's form and scope. Do not route or hand
   over anything, ask where the knowledge store is, or write the owner record: that happens when the proposal is put.
3. Run `run save --run <id>` as run.md step 6 says, with each surviving candidate, revert, replacement, prune deletion, and the
   usage instruction. Put no question and follow none of the rest of step 6. With `saved: false`, stop and report the
   failed write and its source.
4. Write nothing in the agent setup and record no decision. Finish with `run report --run <id>` and report as run.md step 7 says,
   saying how many proposals wait and which was kept as seen once.
