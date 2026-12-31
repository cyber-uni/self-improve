# Unattended run

No user will answer. Never ask a question, and never treat silence as an answer.

1. Run `run start --unattended`. With `stop: true`, report `say` and do nothing else: read no session and propose
   nothing. Proposals that already wait never stop a run.
   A waiting proposal without `hold` that `failures` shows was approved and not written gets one now:
   `run record --run <id>` with `{"hold": ["waiting id"]}`.
2. Otherwise follow [run.md](run.md) through step 5, choosing each candidate's form and scope as
   [choose.md](choose.md) says, then run the whole prune
   pass, [prune.md](prune.md), which a run with nothing to learn still needs. Do not route or hand
   over anything, ask where the knowledge store is, or write the owner record: that happens when the proposal is put.
3. With usage tracking on, first check that the always-loaded instructions hold the usage instruction, and when they
   do not, include it: `run save` works once, and refuses a save that leaves it out. Then run `run save --run <id>` as run.md step 6 says, with each surviving candidate, revert, replacement, prune deletion, and the
   usage instruction. Give in `inFiles` the id of each waiting proposal whose change run.md step 4
   found in the files, whole or in part, so the limit of three neither drops nor counts it. Put no question and follow none of the rest of step 6. With `stop: true`, report `say` and the
   failure's source, and stop.
   In the report, give each proposal as its change. Where one would go, or who would get it, is not decided
   yet: do not say it is or will be handed over, and raise it under no heading or note such as "open question",
   which reads as asking the user.
4. Write nothing in the agent setup and record no decision. Finish with `run report --run <id>`: the script ranks this
   run's proposals with those already waiting, keeps the top three, and drops the rest. Then report as run.md step 7
   says: how many wait (`waiting`), each one `dropped` with its change, and which was kept as seen once. Dropped is not
   declined: say it comes back when the friction is seen again. Never rank or drop for the limit yourself.
