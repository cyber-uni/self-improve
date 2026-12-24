# Conclusion: where agent lessons land, by scope, and how tools extract them

## Last updated

December 2026

## Question

At which scopes do agent memory and self-improvement tools write the lessons they learn, who approves a write at
each scope, and how is a lesson kept out of always-loaded context until it is needed? For tools not covered by
buddy-agent-harness's `agent-self-improvement` research (November 2026): how does each detect a lesson, turn it
into a durable entry, merge it, and prune it? The answer feeds the destination list of the self-improve `retro`
skill (spec Q9, term K7).

## Verdict

1. **Six scopes recur, and the gate tightens as the scope widens.** Tools write to: repo-personal, repo-team
   (checked in), user (all of one person's repos), an external store (wiki, knowledge graph, memory service), team
   or org across repos, and company (admin-pushed). Session scope is not durable. Where a tool writes to a wider
   scope, it raises the bar: autoharness gives global skills a 300-request maturity gate and a cap of 20, against
   100 and 50 for project skills, "because its blast radius is every project" (A2-E03). ECC's `/learn` asks per item
   before writing to `~/.claude/skills` (A2-E18). Gemini CLI's Auto Memory holds patches in an inbox and may not
   touch the committed `GEMINI.md` at all (A1-E31).

2. **No tool writes to a team-across-repos or company scope.** Every such channel is curated by a person with
   authority: Claude Code's managed CLAUDE.md and org plugin marketplaces (A1-E02, A1-E12), Cursor Team Rules (A1-E18),
   Copilot org instructions (A1-E23), and Devin enterprise knowledge, promoted by a permission holder (A1-E25).
   Trail-Code's team tier is "soon" (A2-E21), and claude-mem's TeamBrain is a hosted product with no readable code
   (A2-E12). Copilot's repository facts are the one automatic write visible to a whole team, and they carry a
   90-day expiry and a check against the branch before each use (A1-E19, A1-E20). For a retro, a lesson for these
   scopes is a proposal handed to the curator, not a write.

3. **Repo-team writes go through review.** Trail-Code saves a repo learning only on request and reviews it in a PR
   (A2-E22). mex's team rules are committed by the user (A2-E25). operator-memory and ECC's vault write privately
   first and promote to the shared folder on request (A2-E19, A2-E23). Copilot's onboarding drafts the repo
   instructions file as a draft PR (A1-E22). Pocock's `retro` still only proposes (A2-E29).

4. **The default is the narrowest scope, and widening needs evidence.** autoharness picks `project` when unsure
   (A2-E02). operator-memory defaults to private (A2-E23). Trail-Code says "something about your own setup stays
   personal; something about code goes in the repo" (A2-E21). ECC promotes a project instinct to global only when
   it appears in two or more projects with average confidence 0.8 or more (A2-E15). autoharness forbids repo-local
   identifiers in a global skill (A2-E02). Every major system has a repo-personal tier: Claude Code auto memory and
   `CLAUDE.local.md` (A1-E01, A1-E05), `AGENTS.local.md` in Devin (A1-E24), Gemini's private project memory (A1-E30),
   operator-memory's private partition, and total-recall (A2-E23, A2-E26).

5. **Lessons stay out of always-loaded context in five ways.** In order of how often the tools use them:
   - a small index loaded at start, with details read on demand (Claude auto memory's 200-line `MEMORY.md`, A1-E06;
     claude-mem, A2-E09; operator-memory's catalogs, A2-E24; Letta MemFS, A3-E14; autoharness, A2-E04)
   - path scoping (Claude rules `paths:`, A1-E03; Cursor globs, A1-E17; Copilot `applyTo`, A1-E22; Trail-Code
     `touches`, A2-E22)
   - a description the agent matches (skills; Cursor's agent-requested rules; Devin's knowledge triggers, A1-E25)
   - a confidence floor and count cap (ECC injects at most 6 instincts at 0.7 or more, A2-E16)
   - retrieval by relevance (mem0, Zep, EverOS, A3)

   The opposite design fails visibly: Cline's Memory Bank reads every file on every task with no size limit
   (A2-E34).

6. **Automatic capture without a reject path produces mostly junk.** In one mem0 deployment 97.8% of 10,134
   entries were junk, and one false preference grew to 808 entries (A3-E09). In one ECC field report about a quarter
   of 260 instincts were useful, and some wrong ones sat at 0.85 confidence (A2-E17). Both name the same mechanism:
   **a loaded lesson confirms itself.** An injected instinct is followed, the observer sees it followed, and its
   confidence rises. Recalled memories are re-extracted as new ones (A3-E09, A2-E17). This adds one rule to the
   earlier research's "challenge each candidate": a session in which a lesson was already loaded is not evidence
   for that lesson.

7. **Supersede, do not rewrite.** mem0 dropped its LLM-driven UPDATE and DELETE because that step "was where context
   got destroyed", and moved to add-only extraction (A3-E06). Zep and Graphiti invalidate a fact and keep it
   (A3-E17). Trail-Code, ECC's vault and Pocock's in-progress `ea` write a new entry that supersedes the old one
   (A2-E19, A2-E22, A2-E30). autoharness edits only the skills it created itself. For hand-written skills, CLAUDE.md
   and plugin skills, it emits a suggestion (A2-E06). DNA's rule that "a datum never changes" is the same model.

8. **Pruning is by evidence, use or age, and archives instead of deleting.** mex checks that the file or symbol a
   rule names still exists (A2-E25). autoharness archives skills that are never loaded (A2-E07). Copilot expires
   memories after 90 days unless they are confirmed again (A1-E20). ECC decays confidence and deletes pending
   instincts after 30 days (A2-E16). Pruning has bugs too: an autoharness fold reset use counts and archived proven
   skills (A2-E08).

9. **The external knowledge store has one close precedent.** Pocock's in-progress `ea` skill writes durable
   knowledge to a wiki the user already keeps. With no such wiki, it agrees a location with the user before the
   first write. Its pages are dated and cite commits, and new pages supersede old ones instead of editing them. A
   lint pass looks for contradictions and orphans, and "every change to your own setup and tools starts as an offer"
   (A2-E30). Second-brain bridges range from per-note approval to autonomous writes with git undo (A3-E24).
   basic-memory relies on the MCP client's tool approval (A3-E22). No harness writes to an external store by itself.
   Managed Agents memory stores are the nearest (A1-E13), and their docs warn that a store others read can be
   poisoned through prompt injection (A1-E14).

10. **Lessons leak across scopes.** claude-mem stored `<private>` blocks from explicit saves (A2-E13), and its
    condenser stored commentary on the user's CLAUDE.md (A2-E13). ECC's redaction missed bare API keys (A2 problems
    list). mem0 had a scope-key collision CVE and a CLI bug that dropped `--user-id` (A3-E11). Claude Code asks
    before a project file imports anything outside the repo (A1-E04). A write to a wider scope needs its own check
    for content from narrower scopes.

11. **New extraction signals since the November research:**
    - idle-session mining that leans toward producing nothing (Gemini Auto Memory, Codex memories; A1-E27, A1-E31)
    - human reviewers' PR comments over 18 months (mex, A2-E25)
    - lessons the user repeated in two or more past sessions, as a one-time bootstrap (Trail-Code, A2-E22)
    - a fixed tool-call cadence (autoharness, every 50 calls, A2-E05)

    pstack's `/reflect` adds two signals worth naming: context the user supplied that the agent could have fetched,
    and checks never run on the real artifact (A2-E36). The explicit triggers in self-improving-agent are the most complete list found: command failure, user
    correction, missing capability, stale knowledge, better approach (A2-E27).

12. **pstack routes each lesson to the unit that owns it, and forks plugin skills to do so.** `/reflect` keeps a
    lesson only if it routes to a skill the session used, sends enforceable ones to a backlog instead of prose, and
    waits for approval (A2-E36, A2-E37). It writes at repo or user scope, and for a plugin skill it copies the folder
    and edits the copy (A2-E38), which cuts the copy off from upstream updates. `/correct` ranks fixes architecture,
    types, lint, test, docs, proves each check fails on a real past mistake, and keeps a rule-to-enforcer table in the
    instruction file (A2-E39). `/automate-me` turns personal conventions into a personal skill, not instruction lines
    (A2-E40).

## Reference material

### Destinations for a retro lesson, with precedent

| Destination | Who approves | What a lesson becomes | How it stays out of always-loaded context | Precedent |
| --- | --- | --- | --- | --- |
| Repo, team (checked in) | The owner per item; lands by commit or PR | A check, a skill, a skill's repo reference, a path-scoped rule, an instruction line last | Path scope, skill description, index | Pocock `retro`, Trail-Code, mex, Copilot repo instructions |
| Repo, personal (not checked in) | The owner per item | A local instruction file, a private reference, local memory | Index, small file | Claude `CLAUDE.local.md` and auto memory, `AGENTS.local.md`, operator-memory private, Gemini private memory |
| User (all repos) | The owner per item, stricter bar | A user skill, a user reference, a global instruction line | Skill description, index | ECC `/learn`, autoharness global (stricter gates), Gemini global |
| Owner's knowledge store (second brain) | The owner per item; location agreed before the first write | A dated note citing its source, superseding older notes | Read on demand when a question needs it | Pocock `ea`, basic-memory, Letta MemFS |
| Team across repos | The curator, not retro | A proposal (an issue or a PR against the team's shared config) | The curator's channel decides | Cursor Team Rules, Copilot org instructions, Claude org marketplaces, all curated |
| Company (managed) | An admin, not retro | A proposal | Managed settings | Claude managed CLAUDE.md, Devin enterprise knowledge |

### Rules that recur across tools

| Rule | Where it is seen |
| --- | --- |
| Default to the narrowest scope; widen on evidence from more than one repo or on the owner's word | autoharness, operator-memory, Trail-Code, ECC promote |
| A wider scope carries no narrower scope's identifiers or private content | autoharness global rule, claude-mem and ECC leak bugs |
| A session where the lesson was loaded does not count as evidence for it | ECC #4286, mem0 #4573 |
| Edit only what retro wrote; for anything else, propose | autoharness `suggest`, ECC vault "cannot silently become rules" |
| A lesson routes to a unit the session used; enforceable lessons become checks, proven on a real past mistake | pstack `/reflect` and `/correct` |
| Supersede instead of rewriting | mem0 add-only, Zep invalidation, Trail-Code, `ea`, DNA |
| Prune on evidence that no longer exists, on disuse, or by age; archive instead of deleting | mex check, autoharness archive, Copilot expiry |

## Confidence

Medium-high on the scope pattern: all three angles agree that automatic writes stop at repo-personal, user, or a
single repo's facts, and that team-across-repos and company channels are curated by people. Medium on individual
vendor details: Cursor's docs now redirect to a Grok page, the Windsurf memories page could not be fetched, and
several open-source tools were read from their READMEs, not their code. Low on any benchmark number: LoCoMo's
answer key is disputed (A3-E04, A3-E05).

## Strongest supporting evidence

- mem0 #4573: a 32-day audit with numbers, and the vendor's own change to add-only extraction (A3-E09, A3-E06).
- ECC #4286: a 10-day hand review of 260 instincts that names the self-confirmation loop (A2-E17).
- autoharness code: scope choice, stricter global gates, edit-only-own-skills (A2-E01 to A2-E07), and its bug
  reports with numbers (A2-E08).
- Gemini CLI Auto Memory docs: inbox, per-item approval, committed file excluded (A1-E31).
- GitHub's Copilot Memory docs: two scopes, validation before use, expiry, admin controls (A1-E19 to A1-E21).

## Strongest weakening or contradictory evidence

- Copilot writes repository facts that the whole team sees, with no approval (A1-E19). It is the one automatic
  team-visible write, and it relies on validation and expiry instead of approval.
- Claude Code's opt-in `project` subagent memory is committed to the repo with no documented approval (A1-E11).
- ECC states that memory "cannot silently become rules", yet its instinct path promotes and injects automatically
  (A2-E19, A2-E15).
- Approval at user scope varies within one tool family (ECC `/learn` asks, the ECC observer does not).

## What is not supported

- That any shipping tool writes lessons to a team-across-repos or company store by itself.
- That LLM-driven merge (UPDATE or DELETE) keeps context: the vendor that built it abandoned it.
- Any LoCoMo score as evidence of quality.
- Claude Code "auto dream" consolidation: reported by blogs, absent from Anthropic's docs (A1-E08).

## Where evidence is thin

- Cursor's own rules docs, Windsurf memories, Codex managed configuration, and Gemini's direct tier edits
  (whether they ask).
- Who approves a Devin knowledge suggestion at org scope.
- Code-level reads of Trail-Code, mex, operator-memory, total-recall and pro-workflow.
- Hosted team layers (claude-mem TeamBrain, Trail-Code's team tier): no code.
- Whether any tool measured the effect of its lessons on later sessions, as opposed to counting them.

## What should be checked again later

- Trail-Code's team-across-repos tier when it ships.
- Pocock's `ea` skill when it leaves `in-progress`.
- Whether Anthropic documents auto-memory consolidation, or adds approval to auto memory (users asked, A1-E09).
- ECC's response to #4286, and autoharness #301.
- Cursor's docs location, after the redirect to docs.grok.com.
