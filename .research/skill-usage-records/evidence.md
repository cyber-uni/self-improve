# Evidence: do harness records show skill use, and do harnesses report unused skills

Claim IDs carry their harness (A1 Claude Code to A7 OpenCode). Accessed 2026-12-24. `source.type` `observed` means read on one Linux (WSL) machine, structure only. Many web reads went through a summarizing fetch tool, so wording may not be verbatim.

## Angle A1: Claude Code

### A1-E01
- claim: Transcripts are JSONL at `~/.claude/projects/<project>/<session>.jsonl`, with subagent transcripts in `<session>/subagents/`. `cleanupPeriodDays` defaults to 30 and sweeps both. The entry format is internal and may change in any release.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Claude Code docs, .claude directory and sessions
- source.url: https://code.claude.com/docs/en/claude-directory
- source.type: docs
- notes: `CLAUDE_CONFIG_DIR` moves the folder.

### A1-E02
- claim: On this machine, with `cleanupPeriodDays` unset, the oldest transcript file is exactly 30 days old.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Claude Code 2.1.358. About 11,700 transcript files, about 1,480 of them subagent files.

### A1-E03
- claim: A model-invoked skill load is a `tool_use` block `{"type":"tool_use","name":"Skill","input":{"skill":"<name>","args":"..."}}`, a result with `toolUseResult: {"commandName":"<name>","success":true}`, then an `isMeta` user message that starts `Base directory for this skill:` and carries `sourceToolUseID`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Versions 2.1.319 to 2.1.358.

### A1-E04
- claim: A user slash invocation is a user message holding `<command-name>/<name></command-name>`, followed by the same `Base directory for this skill:` message. Built-in commands have the tag and no skill body, so the body is what tells a skill load apart.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed

### A1-E05
- claim: Listing is a separate record: `{"type":"attachment","attachment":{"type":"skill_listing","names":[...],"skillCount":n,"isInitial":bool,"content":"..."}}`. It is not a load.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Also reported in https://github.com/anthropics/claude-code/issues/83367.

### A1-E06
- claim: Three other records mention skills and are not new loads: `invoked_skills` (`skills[]{name,path,content}`, replayed after compaction), `attributionSkill` on assistant lines, and `skill_mention` (`skillName`).
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Replay: https://github.com/anthropics/claude-code/issues/116135. Attribution reported imperfect: https://github.com/Ilya1vanov/claude-cost/issues/159. The meaning of `skill_mention` was not determined.

### A1-E07
- claim: Instruction loads are recorded per file with their whole content: attachment `instructions` with `files[]{path,type,content}` (types seen: `User`, `Project`, `AutoMem`), and `nested_memory` with `path` for on-demand loads. Nothing records which section was read or applied.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: The `InstructionsLoaded` hook (https://code.claude.com/docs/en/hooks) is also per file.

### A1-E08
- claim: `/skill-doctor` (v2.1.252+) shows each skill's context cost and how often it is used, flags listed skills never invoked, and lists plugins not used recently. It excludes bundled and enterprise skills. It prints as text under `claude -p`. No time window is stated.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Claude Code docs, Skills, Find unused skills
- source.url: https://code.claude.com/docs/en/skills
- source.type: docs
- notes: Needs feature-flag fetching.

### A1-E09
- claim: Run here under `claude -p`, `/skill-doctor` printed `skill, source, context, 7d tokens, uses, last used`. `uses` is a running count, `last used` reaches back more than 80 days (past transcript retention), 66 rows read `0× never`, and it lists plugins not used for 20 to 41 days.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: /skill-doctor
- source.url: local observation (no URL)
- source.type: observed
- notes: It covers the skills in that session's listing, so a repository's skills appear when it runs there.

### A1-E10
- claim: The counts live in `~/.claude.json` as `skillUsage.<name>.{usageCount,lastUsedAt}`: one map per user, with no repository field and no start date.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude.json
- source.url: local observation (no URL)
- source.type: observed
- notes: A third party describes the same key: https://loadout.migsilva.dev/guides/claude-code-skill-usage-count/.

### A1-E11
- claim: The counter and the transcripts disagree: for 15 of 46 skills that the retained transcripts show loaded with the `Skill` tool, `usageCount` is below the number of those calls.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.claude.json against ~/.claude/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Cause not determined. 9 of the 15 are below even when subagent calls are left out. The counter still has an entry for 46 of 47 loaded names.

### A1-E12
- claim: `/doctor` checks unused skills, MCP servers and plugins against their context cost and asks before changing anything. No window is stated for that check; its separate usage check uses 7 days.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Claude Code docs, Skills, /doctor
- source.url: https://code.claude.com/docs/en/skills
- source.type: docs

### A1-E13
- claim: `/usage` attributes recent use to skills, subagents, plugins and MCP servers over 24 hours or 7 days, from this machine only, on paid plans.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Claude Code docs, costs
- source.url: https://code.claude.com/docs/en/costs
- source.type: docs

### A1-E14
- claim: OpenTelemetry emits `claude_code.skill_activated` with `skill.name` (redacted to `custom_skill` unless `OTEL_LOG_TOOL_DETAILS=1`), `invocation_trigger`, `skill.source`, `plugin.name`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Claude Code docs, monitoring
- source.url: https://code.claude.com/docs/en/monitoring-usage
- source.type: docs

### A1-E15
- claim: The Enterprise analytics API `GET /v1/organizations/analytics/skills` returns invocation and user counts per skill, up to 366 days. Reading SKILL.md as a plain file does not count.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Claude Admin API, skills analytics
- source.url: https://platform.claude.com/docs/en/api/admin/analytics/skills/list
- source.type: docs
- notes: Needs a `read:analytics` key.

## Angle A2: OpenAI Codex CLI

### A2-E01
- claim: Rollouts are JSONL under `$CODEX_HOME/sessions/YYYY/MM/DD/`, with `archived_sessions/` beside it. No time-based expiry was found in docs or source.
- date: accessed 2026-12-24
- status: confirmed
- confidence: medium
- source.label: openai/codex source
- source.url: https://github.com/openai/codex/blob/1c48bf80c58773e3fd012667fa450b66cd5092c0/codex-rs/rollout/src/lib.rs
- source.type: code
- notes: Absence of expiry is from a search, not proof. zstd compression of files 7 days old exists and is off by default (rollout/src/compression.rs, features/src/lib.rs). `history.jsonl` has its own `history.persistence` and `history.max_bytes`.

### A2-E02
- claim: Sessions from about 80 days back are still on disk here.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.codex/sessions
- source.url: local observation (no URL)
- source.type: observed
- notes: codex-cli 0.177.4.

### A2-E03
- claim: An explicit skill use adds a role `user` message `<skill><name>..</name><path>..</path>..` whose metadata `content_item_kinds` holds `skills.selected_skill_instructions`. The listing is a `developer` message in `<skills_instructions>` (kind `host_skills.instructions` in rollouts, `skills.catalog` in source).
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.codex/sessions
- source.url: local observation (no URL)
- source.type: observed
- notes: Fragments: https://github.com/openai/codex/blob/1c48bf80c58773e3fd012667fa450b66cd5092c0/codex-rs/ext/skills/src/fragments.rs.

### A2-E04
- claim: An implicit use (the model reads SKILL.md or runs a skill script) has no skill record in the rollout. Only the command is there, as `CommandExecution` with `parsed_cmd[]{type:"read",name,path,cmd}` or type `unknown`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: openai/codex source; rollouts observed
- source.url: https://github.com/openai/codex/blob/1c48bf80c58773e3fd012667fa450b66cd5092c0/codex-rs/skills/src/invocation.rs
- source.type: code
- notes: Detection goes to telemetry and analytics only. Local rollouts show both parsed_cmd shapes, so not every read parses as `read`.

### A2-E05
- claim: AGENTS.md is recorded as a `user` message headed `# AGENTS.md instructions` (kind `agents_md.instructions`), and in `world_state.state.agents_md.text`. No per-section record.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.codex/sessions
- source.url: local observation (no URL)
- source.type: observed
- notes: Source: https://github.com/openai/codex/blob/1c48bf80c58773e3fd012667fa450b66cd5092c0/codex-rs/core/src/context/user_instructions.rs.

### A2-E06
- claim: OpenTelemetry has the counter `codex.skill.injected` (`skill`, `status`, `invoke_type` explicit or implicit). A `skill_invocation` analytics event goes to OpenAI.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: openai/codex source
- source.url: https://github.com/openai/codex/blob/1c48bf80c58773e3fd012667fa450b66cd5092c0/codex-rs/core/src/skills.rs
- source.type: code
- notes: Analytics event: analytics/src/events.rs. Open requests for local attribution: https://github.com/openai/codex/issues/45357, https://github.com/openai/codex/issues/41760.

### A2-E07
- claim: The TUI account analytics view requests `analytics/daily-skill-usage-metrics` with a top-skill limit, over 7 or 30 days. It needs a ChatGPT account. It lists used skills, not unused ones.
- date: accessed 2026-12-24
- status: confirmed
- confidence: medium
- source.label: openai/codex source
- source.url: https://github.com/openai/codex/blob/1c48bf80c58773e3fd012667fa450b66cd5092c0/codex-rs/backend-client/src/client/analytics.rs
- source.type: code
- notes: Not run here.

### A2-E08
- claim: ChatGPT Desktop shows skill invocations over 7 or 30 days on some Enterprise and Edu plans, and the ChatGPT admin Skills page shows "Invocations (30d)". Neither page says the CLI is covered.
- date: accessed 2026-12-24
- status: confirmed
- confidence: medium
- source.label: OpenAI Help Center
- source.url: https://help.openai.com/en/articles/20001478-reviewing-work-and-codex-usage-and-using-personal-analytics-in-chatgpt-desktop
- source.type: docs
- notes: Admin page: https://help.openai.com/en/articles/20001066-skills-in-chatgpt.

## Angle A3: Cursor

### A3-E01
- claim: Agent transcripts are JSONL at `~/.cursor/projects/<slug>/agent-transcripts/<id>/<id>.jsonl`. Records are `{"role":..,"message":{"content":[..]}}` or a turn status, with no timestamps.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.cursor/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: 14 files. Tool results are absent (also reported: https://github.com/Cygnux-Labs/Tracekit/issues/716). On this machine the `cursor-agent` command now starts a different CLI, so no current Cursor version was read.

### A3-E02
- claim: No expiry is documented; staff describe clean-up as manual.
- date: accessed 2026-12-24
- status: reported
- confidence: medium
- source.label: Cursor forum
- source.url: https://forum.cursor.com/t/cursor-agent-create-chat-and-how-to-delete-old-chats/156640
- source.type: user-report
- notes: Files about 80 days old are still on disk here.

### A3-E03
- claim: A skill load has no record of its own. It appears as a `Read` `tool_use` on a SKILL.md path, or, when the user attaches it, as a `<manually_attached_skills>` block in the user message with possibly no Read.
- date: accessed 2026-12-24
- status: confirmed
- confidence: medium
- source.label: ~/.cursor/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Also reported: https://github.com/Tencent/teamai-cli/issues/1156.

### A3-E04
- claim: No instruction-file or rule record was found in transcripts, and no documentation says one exists.
- date: accessed 2026-12-24
- status: unverified
- confidence: low
- source.label: ~/.cursor/projects
- source.url: local observation (no URL)
- source.type: observed
- notes: Absence in a small sample.

### A3-E05
- claim: Enterprise OpenTelemetry export emits `cursor.skill.activated` with `cursor.skill.name`, `.trigger` (`agent_read`, `manually_attached`, `skill_name_in_prompt`) and `.source`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Cursor docs (redirected)
- source.url: https://docs.grok.com/build/agents-window/enterprise/opentelemetry-export/wire
- source.type: docs

### A3-E06
- claim: The Enterprise analytics API `GET /analytics/team/skills` returns `event_date`, `skill_name`, `usage`; default window 7 days, at most 30 per request.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Cursor docs (redirected)
- source.url: https://docs.grok.com/build/agents-window/account/teams/analytics-api
- source.type: docs

### A3-E07
- claim: No local usage or unused-skill report was found. `/context` shows the context share of skills.
- date: accessed 2026-12-24
- status: unverified
- confidence: low
- source.label: Cursor changelog
- source.url: https://cursor.com/changelog/05-06-26
- source.type: docs
- notes: Absence from a search.

## Angle A4: GitHub Copilot CLI

### A4-E01
- claim: Events are at `~/.copilot/session-state/<id>/events.jsonl` (`COPILOT_HOME` moves it), with a SQLite `session-store.db`. Sessions are synced to GitHub by default.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: GitHub Docs
- source.url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference
- source.type: docs

### A4-E02
- claim: No automatic session expiry was found; `/session prune --older-than <days>` is manual.
- date: accessed 2026-12-24
- status: reported
- confidence: medium
- source.label: copilot-cli issue and changelog
- source.url: https://github.com/github/copilot-cli/issues/1451
- source.type: user-report
- notes: Files about 80 days old are still on disk here.

### A4-E03
- claim: A load is the event `skill.invoked` with `data` `{name,path,content,trigger,source,pluginName,pluginVersion,description,allowedTools,model,invokedAtTurn}`; `trigger` is `user-invoked`, `agent-invoked` or `context-load`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: copilot-sdk generated types; observed locally
- source.url: https://raw.githubusercontent.com/github/copilot-sdk/main/nodejs/src/generated/session-events.ts
- source.type: code
- notes: One `skill.invoked` seen locally (CLI 1.0.100 era), with these fields.

### A4-E04
- claim: A repeat use is logged as `skill.invoked_ref`.
- date: accessed 2026-12-24
- status: reported
- confidence: low
- source.label: third-party parser
- source.url: https://github.com/rellik92j/sessionsai/pull/354
- source.type: user-report
- notes: Not in the SDK types that were read, and not seen locally.

### A4-E05
- claim: The listing is separate. The `session.skills_loaded` event is ephemeral, and the listing also sits in the `system.message` prompt as `<available_skills>`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: ~/.copilot/session-state
- source.url: local observation (no URL)
- source.type: observed
- notes: Ephemeral flag: copilot-sdk types above.

### A4-E06
- claim: Custom instructions are recorded only inside the `system.message` prompt, with no per-file or per-section field. A `system.notification` of kind `instruction_discovered` (`sourcePath`, `triggerFile`) marks files found during work.
- date: accessed 2026-12-24
- status: confirmed
- confidence: medium
- source.label: copilot-sdk types; observed locally
- source.url: https://raw.githubusercontent.com/github/copilot-sdk/main/nodejs/src/generated/session-events.ts
- source.type: code
- notes: Whether the notification is persisted was not determined.

### A4-E07
- claim: OpenTelemetry emits `github.copilot.skill.invoked` with `gen_ai.skill.name`.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: GitHub Docs
- source.url: https://docs.github.com/en/copilot/how-tos/copilot-sdk/observability/opentelemetry
- source.type: docs

### A4-E08
- claim: The usage metrics API reports `totals_by_skill` (top five) and `distinct_skill_use_count` in 1-day and 28-day reports, for organizations.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: GitHub changelog
- source.url: https://github.blog/changelog/2026-09-17-agentic-cli-customizations-now-in-the-usage-metrics-api/
- source.type: docs

### A4-E09
- claim: No local usage or unused-skill report was found; `/skills` offers list, info, add, remove and reload.
- date: accessed 2026-12-24
- status: unverified
- confidence: medium
- source.label: GitHub Docs
- source.url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
- source.type: docs
- notes: Absence.

## Angle A5: Gemini CLI

### A5-E01
- claim: Sessions are under `~/.gemini/tmp/<project>/chats/`. `general.sessionRetention` is on by default with `maxAge` 30d, and `maxCount` can cap the number.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Gemini CLI docs; installed 0.62.0 copy read
- source.url: https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/session-management.md
- source.type: docs

### A5-E02
- claim: A skill load is a tool call `name: "activate_skill"` with `args.name`, inside a message `toolCalls[]{name,args,result,status,timestamp}`; the result is wrapped in `<activated_skill>`. Listing is separate.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Gemini CLI source
- source.url: https://github.com/google-gemini/gemini-cli/blob/main/packages/core/src/tools/activate-skill.ts
- source.type: code
- notes: The tool name and wrapper are in the installed 0.62.0 bundle. No activation occurs in the five local sessions, so the record was not observed.

### A5-E03
- claim: The session recording types have no instruction-load or section record.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Gemini CLI source
- source.url: https://github.com/google-gemini/gemini-cli/blob/main/packages/core/src/services/chatRecordingTypes.ts
- source.type: code
- notes: None seen locally either.

### A5-E04
- claim: Telemetry has no skill event; `gemini_cli.tool_call` covers activation, and with `logPrompts: false` the arguments, so the skill name, are stripped.
- date: accessed 2026-12-24
- status: reported
- confidence: medium
- source.label: Gemini CLI issue and telemetry docs
- source.url: https://github.com/google-gemini/gemini-cli/issues/30155
- source.type: user-report
- notes: A fix, pull 30010, was closed unmerged.

### A5-E05
- claim: `/stats` covers the current session, and `/skills` only lists, enables, disables and reloads. No unused-skill report.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Gemini CLI docs
- source.url: https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/commands.md
- source.type: docs

## Angle A6: Devin Desktop

### A6-E01
- claim: Devin Local and the CLI keep sessions in SQLite `~/.local/share/devin/cli/sessions.db`; `--export` writes ATIF JSON. Retention is unknown.
- date: accessed 2026-12-24
- status: reported
- confidence: medium
- source.label: third-party readers; docs.devin.ai CLI reference for --export
- source.url: https://github.com/samzong/Recall/pull/272
- source.type: user-report
- notes: Not installed here.

### A6-E02
- claim: Legacy Cascade could write `~/.windsurf/transcripts/<id>.jsonl` through a hook, keeping at most 100 files, with applied rules included.
- date: accessed 2026-12-24
- status: reported
- confidence: low
- source.label: search excerpt of a page no longer served
- source.url: https://docs.devin.ai/desktop/cascade/hooks
- source.type: user-report
- notes: Needs a hook, which the retro skill does not install (N1).

### A6-E03
- claim: Whether a local transcript records a skill load is unknown.
- date: accessed 2026-12-24
- status: unverified
- confidence: low
- source.label: Devin docs
- source.url: https://docs.devin.ai/desktop/devin-local/customizations
- source.type: docs
- notes: Analytics has a `SKILL` tool category server-side.

### A6-E04
- claim: Settings, Analytics lists per skill: invocations, sessions, users, last used. The window and the covered surfaces are not stated.
- date: accessed 2026-12-24
- status: confirmed
- confidence: high
- source.label: Devin docs
- source.url: https://docs.devin.ai/product-guides/skills
- source.type: docs

## Angle A7: OpenCode

### A7-E01
- claim: OpenCode, which the spec does not name, stores sessions in `~/.local/share/opencode/opencode.db`, records a load as a `skill` tool part, and `opencode stats` reports no skills.
- date: accessed 2026-12-24
- status: confirmed
- confidence: medium
- source.label: opencode source
- source.url: https://github.com/anomalyco/opencode/blob/dev/packages/core/src/tool/plugin/skill.ts
- source.type: code
- notes: No skill call in the local database. Retention unknown.
