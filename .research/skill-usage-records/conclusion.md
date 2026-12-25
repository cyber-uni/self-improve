# Conclusion: do harness records show skill use, and do harnesses report unused skills

## Last updated

December 2026

## Question

Where does each harness keep transcripts and for how long; does a transcript record a skill load and the instruction
sections read; and does the harness itself report skill usage or unused skills? The answers decide the self-improve
`retro` skill's use counting (R51, R53, R70, R73, Q31) and P15 and P16.

## Verdict

1. **A skill load can be traced in five of the six harnesses, with unequal strength.** Claude Code, Copilot CLI and
   Gemini CLI record it as its own event or tool call (A1-E03, A4-E03, A5-E02). Codex records an explicit use, but a
   skill the model picks up by itself shows only as a shell read of `SKILL.md` (A2-E03, A2-E04). Cursor has no skill
   record: only a file read or an attached-skill block (A3-E03). Devin is unknown (A6-E03). Listing is kept apart
   from loading wherever it could be checked.

2. **No record says which instruction section was read.** At best the whole file is recorded as loaded (A1-E07,
   A2-E05, A4-E06); Gemini and Cursor show nothing (A5-E03, A3-E04). Counting section use rests wholly on the usage
   instruction (K20).

3. **Only Claude Code has a local unused-skill report.** `/skill-doctor` flags listed skills never invoked, and
   `/doctor` checks unused skills (A1-E08, A1-E09, A1-E12). None was found for Codex, Cursor, Copilot CLI, Gemini CLI
   or Devin. Several report *usage* to an account or an organization admin (A2-E07, A3-E06, A4-E08, A6-E04), which a
   local retro run cannot count on reaching. The belief that many harnesses report unused skills is not supported.

4. **Claude Code's report answers a different question from R53.** It counts per user across all repositories, states
   no window and no counting start date, excludes bundled and enterprise skills, and knows nothing of sections
   (A1-E08, A1-E10). Its counter is also lower than the transcripts for some skills (A1-E11).

5. **Retention is shorter than R53's 90 days in two harnesses.** Claude Code and Gemini CLI delete sessions after 30
   days by default (A1-E01, A1-E02, A5-E01). Codex, Cursor and Copilot CLI showed no expiry (A2-E01, A3-E02, A4-E02).

## Reference material

Marks: O observed locally, D documented (docs or source), R reported by users or third parties.

| Harness | Transcripts and retention | Records a skill load | Records instruction sections | Native usage or unused report |
| --- | --- | --- | --- | --- |
| Claude Code | `~/.claude/projects/**.jsonl`; 30 days default (O, D) | Yes: `Skill` tool call, or `<command-name>` plus skill body (O) | No; whole files only (O) | Unused: `/skill-doctor`, `/doctor`. Usage: `/usage` 24h and 7d, OTel, Enterprise API (D, O) |
| Codex CLI | `~/.codex/sessions/**.jsonl`; no expiry found (D, O) | Explicit: `<skill>` message (O, D). Implicit: file read only (D, O) | No; whole AGENTS.md (O) | Usage only: account view 7 or 30 days, OTel (D). No unused report found |
| Cursor | `~/.cursor/projects/*/agent-transcripts/**.jsonl`, no timestamps (O); no expiry found (R) | Weak: `Read` of SKILL.md, or attached block (O) | Nothing seen (O) | Usage only, Enterprise: OTel, API up to 30 days (D). No unused report found |
| Copilot CLI | `~/.copilot/session-state/*/events.jsonl` (D, O); no expiry found (R) | Yes: `skill.invoked` with `name`, `trigger` (D, O) | No; system prompt only (O, D) | Usage only: org API 1 and 28 days, top five; OTel (D). No unused report found |
| Gemini CLI | `~/.gemini/tmp/<project>/chats/`; 30 days default (D, O for path) | Yes: `activate_skill` tool call (D) | No (D) | None for skills (D) |
| Devin Desktop | SQLite `sessions.db` (R); retention unknown | Unknown | Unknown per section | Usage: Analytics page, window unstated (D) |

Load record shapes, redacted:

- Claude Code: `{"type":"tool_use","name":"Skill","input":{"skill":"<name>"}}`
- Copilot CLI: `{"type":"skill.invoked","data":{"name":"<name>","path":"<path>","trigger":"agent-invoked"}}`
- Gemini CLI: `{"name":"activate_skill","args":{"name":"<name>"}}`
- Codex, explicit: a user message `<skill><name>NAME</name><path>PATH</path>...`
- Codex implicit and Cursor: a command or `Read` whose path ends in `<name>/SKILL.md`

## What this means for the spec

These are recommendations for the owner, not decisions.

- **Q31** is answered without a further check: the Claude Code record shows skill loads.
- **R51**: count per harness with that harness's own load shape. Count slash invocations, and skip listings and
  compaction replays. Counting a plain `SKILL.md` read errs toward keeping a skill.
- **R73 and R70**: "would show a skill load" needs three values, not two: recorded, inferred from reads, unknown.
  Cursor has no timestamps, so a span there rests on file times. Under 30-day retention, runs more than 30 days apart
  leave gaps, and R53 then never fires.
- **R53**: section deletion for no use depends on the usage instruction in every harness.
- **P16**: reading a harness report can replace counting only for Claude Code, and only as "used or never used" per
  user. A skill the report shows as used elsewhere may be unused in this repository.
- **P15**: the evidence favors keeping counting optional. Where it is on, Claude Code's `skillUsage` can add evidence
  that a skill was used (it outlives transcripts) but should not be the sole proof that it was not.

## Confidence

High for the Claude Code, Codex and Copilot CLI record shapes, seen locally. Medium for Gemini CLI (source, no local
activation) and Cursor (a small, older sample). Low for Devin. Absences of reports and of expiry come from searches.

## Strongest supporting evidence

- Local records for Claude Code, Codex and Copilot CLI loads (A1-E03, A2-E03, A4-E03).
- A live `/skill-doctor` run and its documentation (A1-E08, A1-E09).

## Strongest weakening or contradictory evidence

- Claude Code documents its transcript format as internal and changeable (A1-E01). Every parser here can break.
- The `skillUsage` counter disagrees with the transcripts, cause unknown (A1-E11).

## What is not supported

- That many harnesses report unused skills.
- That any record shows which instruction section was read or applied.
- That the absence of a load record in Cursor or Codex means a skill was not used.

## Where evidence is thin

- Devin on every question; Cursor's current version and docs, which redirect to another product's site.
- Whether Gemini CLI's `maxCount` has a default.
- Loads by skills preloaded into subagents, which were not tested.

## What should be checked again later

- Claude Code's report and counter: window, per-repository scope, the undercount.
- Gemini CLI and Codex adding a skill event or attribution.
- Any harness adding a local unused-skill report.
