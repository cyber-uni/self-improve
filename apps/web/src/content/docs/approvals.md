---
title: How approvals work
description: Nothing in the agent setup changes without your approval of that one change.
---

Nothing in the agent setup (instruction files, skills, checks, standards, docs, customizations) is written without
your approval of that one change. What the skill writes in the repository is left uncommitted for you to review. It
stages and commits it only when you directly ask. It never pushes, and never commits or pushes a note it adds to your
knowledge store. A change to your user-tier settings that live in a git repository, such as a dotfiles one, is treated
the same way.

## What a proposal tells you

Every proposal is saved before the first question, so it waits even if you stop answering. The first message names the
sources read and every proposal still to come. Then each is put on its own, and the skill waits for your answer. A
proposal names:

- its durable form and the exact change;
- the sessions, entries, merged pull requests, and memories it rests on;
- how often the friction recurred;
- why no cheaper form would stop it;
- its scope, and why no narrower one would do;
- earlier decisions on the same friction;
- for a high-impact one, that rating and its evidence.

A change to an existing file is an edit of named lines, never a rewrite. A revert or replacement is drawn against the
lines as they stand: if you edited them since, you are shown the edit, and it is removed only when you approve removing
it by name. A proposed check is first shown failing on
the past mistake. A change to a skill that has an eval is written only when no criterion gets worse.

## Your answer

| You | What happens |
| --- | --- |
| approve | The change is written as proposed and recorded, with what a later session should show if it worked. If the named lines changed in the meantime, you are asked again. |
| reword | Your wording becomes the proposal, not yet an approved change. It goes through the same checks. If it fails one, you are told which and offered a change to approve. |
| decline | Nothing is written. The rejection is recorded with your reason. |
| do not answer | Nothing is recorded. The proposal keeps waiting. |

If an approved change cannot be written, or a skill's eval cannot be run, the proposal keeps waiting and the failure
is reported.

## Runs with no user

A headless or scheduled run asks nothing and never treats silence as an answer. It writes nothing in the agent setup
and records no decision. It leaves at most three proposals waiting, not counting any you already approved, and drops the
rest. A dropped proposal is not a
declined one: it comes back when the friction is seen again.

## Secrets and private detail

A proposal, record, written change, or report never repeats a secret found in a session: it says what kind it was.
Nothing written to the agent setup paraphrases a session; it cites one by date and harness.
