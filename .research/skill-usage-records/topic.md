# Do harness records show skill use, and do harnesses report unused skills (December 2026)

## Question

For each harness the self-improve `retro` skill supports:

- Q1. Where are session transcripts stored, in what format, and how long are they kept?
- Q2. Does a transcript record that a skill (`SKILL.md`) was loaded, apart from listed as available, and in what shape?
- Q3. Does it record which instruction file sections were read, or only that a file was loaded?
- Q4. Does the harness itself report skill usage or unused skills, and over what window?

## Scope

In scope: Claude Code, OpenAI Codex CLI, Cursor, GitHub Copilot CLI, Gemini CLI, and Devin Desktop (the harnesses the
spec's R48 names directly or through `global-instructions`). OpenCode is noted in passing. Out of scope: writing a
session reader, and hooks the user would install (spec N1).

Purpose: the retro spec counts skill and instruction section use from transcripts (R51, R53, R70, R73, Q31) and may
drop or make optional that counting where a harness already reports it (P15, P16).

## Source angles

One per harness, A1 to A7. Method: local transcripts first, structure only; then official docs, source code and issue
trackers.
