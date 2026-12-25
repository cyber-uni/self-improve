# Records

Three stores, all outside the repository. Read with `record read`, `owner read`, and `inbox list`. Write with
`record write` and `owner write`, passing JSON on stdin: each top-level key you pass replaces that key, and the others
stay. So pass a list whole, with its earlier entries. A `corrupt` or `notRead` answer means the store exists and cannot
be read: leave the file untouched, never repair or delete it.

## Decision record

| Key | Holds |
| --- | --- |
| `lastRun` | when the last run that reached its report ran |
| `lastSkip` | when an unattended run last skipped |
| `decisions` | `{id, date, outcome: accepted or rejected or reverted or replaced or deleted, friction, reason, signal, form, replaced, wrote, sources, models, harnesses, occasions}` |
| `waiting` | waiting proposals: `{id, date, friction, form, change, evidence, reason, unattended, section}` |
| `handovers` | `{date, friction, change, to, curator, sources}` |
| `singles` | candidates seen once that only an always-loaded line would stop: `{friction, date, source}` |
| `failures` | `{date, operation, cause, source: harness or retro or unknown, detail}` |

`sources` is one entry per session or inbox entry: `{id, date, harness, paraphrase}`. A paraphrase is short, is
enough to grade the decision and match a later candidate without the transcript, and is never loaded as instructions.
`occasions` is `{date, session, model, harness, recurred}`. `reason` of a rejection is the owner's, or `none given`.
A deletion for having no use also carries `section`. The script keeps `firstDueCheck`, `lastRaised`, `sessions`, and
`usage`; do not write them by hand, except `usage.sections.<section>.declined`, the date the owner declined deleting a
section for having no use.

## Owner record

| Key | Holds |
| --- | --- |
| `knowledgeStore` | where the owner said the knowledge store is, in their words |
| `lessons` | `{friction, repository}`: each lesson proposed at a repository scope |

## Failures

Record a failure in `failures` when an approved change or the owner record cannot be written, or a skill's eval cannot
be run. Give it one `source`:

- `harness` only where a limit the harness imposes shows it: a permission or sandbox denial, a tool the harness lacks,
  a session cut off mid-write. Report it as the harness's; it never becomes a proposal.
- `retro` where it follows from what this skill did or gave a tool, such as a wrong path, even if the error came
  through the harness's tool.
- `unknown` where nothing shows which.

Two failures are the same when the same operation (writing a change, writing the owner record, running a skill's eval)
failed for the same cause, whatever file. Say whether the same failure was recorded before, counting only `retro` and
`unknown` ones. Give the `source` for a failed write of the decision record and for a corrupt record or inbox too.
