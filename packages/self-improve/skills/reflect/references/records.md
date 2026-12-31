# Records

Three stores, all outside the repository. A different repository cloned into the same folder, sharing no first commit
with the one recorded there, starts a new decision record and inbox; the old ones stay on disk. Read with `record read`, `owner read`, and `inbox list`. A run writes the
decision record through `run save`, `run record`, and `run report` ([run.md](run.md)); `record write` and
`owner write` take JSON on stdin and replace each top-level key passed. A `corrupt` or `notRead` answer means the
store exists and cannot be read: leave the file untouched, never repair or delete it.

## Decision record

| Key | Holds |
| --- | --- |
| `lastRun` | when the last run that reached its report ran |
| `pulls` | the merged pull requests a run that reached its report read |
| `pullsReadAt` | how far merged pull requests were read: when the last run that read them began |
| `pending` | by run, the drops and joins its `run save` holds back until its `run report` |
| `decisions` | `{id, date, outcome: accepted or rejected or reverted or replaced or deleted or lifted, friction, reason, signal, form, undoes, change, replaced, wrote, harm, sources, models, harnesses, occasions}` |
| `waiting` | waiting proposals: `{id, date, friction, form, change, evidence, reason, scope, highImpact, impact, recurrence, contradictions, undoes, section, hold}`. `hold` is set only once the owner approved it: no unattended run drops it |
| `handovers` | `{date, friction, change, to, curator, sources}` |
| `singles` | candidates seen once that only an always-loaded line would stop: `{id, friction, date, source}`. Also each proposal an unattended run dropped to keep its top three, whole, with `dropped`: when |
| `failures` | `{date, operation, cause, source: harness or reflect or unknown, detail}` |

`sessions` holds how far each session and memory file was read. `run report` moves it no further than the run
confirmed with a page's receipt, which shows the end of each page reached the run, not that it was understood.

### Read sessions again

When the owner asks for sessions already read to be read again, such as after a shallow run, run one of:

```sh
reflect.mjs sessions reset                      # every session and memory file of this repository
reflect.mjs sessions reset --since 2026-01-31   # those that went on since that date, each from its start
```

It forgets read positions only: decisions, waiting proposals, and every other record stay. The reply counts the files
`reset`; with `reset: false`, say why. Then the next run lists them; offer to run one. A session read again is the same
session: it counts once, and what it holds is no newer than a rejection, hand-over, or decline made since.

A sighting, in `evidence`, `source`, and `sources`, is one session, inbox entry, failure, merged pull request, or
memory file: `{session or entry or failure or pull or memory, date, harness, model, paraphrase}`, a session's with the
days it `started` and `ended`. `date` is the day the friction was seen. A paraphrase is short, is enough to grade the
decision and match a later candidate without the transcript, and is never loaded as instructions. `occasions` is
`{date, session, model, harness, recurred}`. `replaced` and `wrote` are the text of the lines, one string each, never a file name. `reason` of a rejection is the owner's, or `none given`, and
its `change` is the text declined. `harm` is what showed a `reverted` or `replaced` change failed. Both stay as long as
the decision, so a later run does not draft them again ([choose.md](choose.md)). A deletion for
having no use also carries `section` (`skill:<name>` or `install:<plugin>@<marketplace>` for a skill). The script keeps `firstDueCheck`, `lastRaised`, `lastRun`, `sessions`, `pulls`,
`pullsReadAt`, `pending`, and `usage`; do not write them by hand.

A declined offer to take one lesson through is a `rejected` decision with `offer: true`, written by `offer decline`. It
becomes `lifted`, and no longer a rejection, only when the owner asks for that lesson themselves.

## Owner record

| Key | Holds |
| --- | --- |
| `knowledgeStore` | where the owner said the knowledge store is, in their words |
| `lessons` | `{friction, repository}`: each lesson proposed at a repository scope or kept as seen once; the script adds them. `repository` is the origin's host and path, the same for its SSH and HTTPS forms, or the folder path where there is no origin |

## Failures

Record a failure in `failures` when an approved change or the owner record cannot be written, or a skill's eval cannot
be run. Give it one `source`:

- `harness` only where a limit the harness imposes shows it: a permission or sandbox denial, a tool the harness lacks,
  a session cut off mid-write. Report it as the harness's; it never becomes a proposal.
- `reflect` where it follows from what this skill did or gave a tool, such as a wrong path, even if the error came
  through the harness's tool.
- `unknown` where nothing shows which.

Two failures are the same when the same operation (writing a change, writing the owner record, running a skill's eval)
failed for the same cause, whatever file. Say whether the same failure was recorded before, counting only `reflect` and
`unknown` ones. An entry with source `retro`, as 0.1.0 wrote it, counts as `reflect`. Give the `source` for a failed write of the decision record and for a corrupt record or inbox too.
