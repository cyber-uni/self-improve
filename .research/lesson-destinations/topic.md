# Where agent lessons land, by scope, and how tools extract them (December 2026)

## Question

At which scopes do agent memory and self-improvement tools write the lessons they learn (session, repo-personal,
repo-team, user across repos, team or org across repos, company or managed, an external knowledge store), who
approves a write at each scope, and how is a lesson kept out of always-loaded context until it is needed? For tools
not covered by earlier research: how does each detect a lesson, turn it into a durable entry, merge or dedupe it, and
prune it?

## Scope

In scope: the scope axis for every candidate; the extraction pipeline for candidates not in the earlier research.
Out of scope, already covered by repobuddy/buddy-agent-harness `.research/agent-self-improvement` (November 2026):
extraction in Matt Pocock's `/retro`, Every's `/ce-retro` and `/ce-compound`, claude-reflect, UiPath and Spatie CI
loops, review bots, SDD v1's doctrine loop, and the "cheapest durable form" ordering. Model training is out of scope.

Purpose: decide the destination list for the self-improve `retro` skill (spec Q9, term K7): repo, user, the user's
second brain, team, company.

## Source angles

- A1. Harness and vendor built-in memory and instruction scopes: Claude Code, Claude Managed Agents, Cursor, GitHub
  Copilot, Windsurf, Devin, Codex, Gemini CLI. Docs plus issue threads and user reports.
- A2. Open-source plugins and skills that learn from sessions: autoharness, claude-mem, ECC, superpowers, learnharness,
  Cline Memory Bank, mattpocock/skills since November 2026, compound-engineering's scope only. Code first.
- A3. Memory services and their scope models: mem0, Letta, Zep, EverOS, plus agent-to-personal-knowledge-base bridges
  (for example basic-memory, Obsidian MCP). Papers, code, benchmarks.

## Findings

### Scope and approval

Automatic writes stop at repo-personal, user, or one repo's facts. Team-across-repos and company channels are all
curated by people (A1-E02, A1-E12, A1-E18, A1-E23, A1-E25; A2-E12, A2-E21). Repo-team writes go through a PR or an
explicit promotion (A2-E19, A2-E22, A2-E23, A2-E25). The gate tightens with scope (A2-E03, A2-E18, A1-E31).

### Loading

An index plus on-demand reads, path scoping, description matching, confidence caps, and relevance retrieval
(A1-E03, A1-E06, A1-E17, A1-E22, A2-E04, A2-E09, A2-E16, A2-E24, A3-E14). Always-read memory (Cline) is the counterexample (A2-E34).

### Extraction, merge and prune

Capture without a reject path produces junk, and loaded lessons confirm themselves (A3-E09, A2-E17). Supersede
instead of rewriting (A3-E06, A3-E17, A2-E22, A2-E30). Prune by evidence, use or age, and archive (A2-E07, A2-E25,
A1-E20). New signals: idle-session mining, PR review comments, repeated user statements (A1-E31, A2-E25, A2-E22).

See conclusion.md for the full verdict and the destination table.

## Contradictions

- Copilot repository facts are an automatic team-visible write with no approval (A1-E19, A1-E20).
- Claude Code `project` subagent memory is committed with no documented approval (A1-E11).
- ECC says memory cannot silently become rules, while its instinct path promotes and injects automatically (A2-E15, A2-E19).
- mem0's paper design (ADD/UPDATE/DELETE/NOOP) versus its April 2026 add-only algorithm (A3-E01, A3-E06).
- LoCoMo scores: mem0 versus Zep, and the answer-key audit (A3-E03 to A3-E05).
- Copilot memory expiry: 90 days in the docs, 28 days on third-party pages (A1-E20).

## Open questions

- Cursor's own rules docs (the URL now redirects to docs.grok.com); Windsurf's memories page.
- Who approves a Devin knowledge suggestion at org scope.
- Whether Gemini CLI's direct tier edits ask for approval.
- Code-level behavior of Trail-Code, mex, operator-memory, total-recall, pro-workflow.
- Whether any tool measures the effect of its lessons, not just their count.

## Sources consulted

The source URL for each claim is in evidence.md. Primary sources: code.claude.com memory, sub-agents and plugin
org docs; platform.claude.com Managed Agents memory; docs.github.com Copilot Memory and custom instructions;
docs.devin.ai; learn.chatgpt.com Codex docs; geminicli.com; forum.cursor.com; tigerless-labs/autoharness;
thedotmack/claude-mem; affaan-m/ECC; trailhq/Trail-Code; aerovato/operator-memory; mex-memory/mex;
davegoldblatt/total-recall; pskoett/self-improving-agent; rohitg00/pro-workflow; mattpocock/skills; obra/superpowers
and obra/episodic-memory; docs.cline.bot; EverMind-AI/EverOS; arXiv 2504.19413 (mem0) and 2501.13956 (Zep);
mem0ai/mem0 issues; getzep/graphiti; docs.letta.com; basicmachines-co/basic-memory.
