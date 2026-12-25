---
metadata:
  ail: "1.0"
---

# skill-usage

(assumed) A retrospective proposes removing a skill that no session has loaded over a long tracked span.
<!-- ail -->

The terms of the parent project spec, [retro](../README.md), hold here.

It is part of the prune pass of the [prune spec](../prune/spec.md), whose R73 and R86 hold here. How a proposal is put, answered, written, and recorded, a write that fails, and a run with no user follow the [retrospective spec](../retrospective/README.md), as they do for that pass.

## Key terms

- **K28** (assumed) skill use: a session in which an agent loaded one of the repository's skills.
  <!-- ail -->

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC1** (assumed) — Propose removing a skill no session uses (A1.4, A4.1)

<!-- ail -->

- Trigger (assumed) a retrospective runs its prune pass with usage tracking on.
  <!-- ail -->
- Entry node (assumed) `skillusage`.
  <!-- ail -->
- Entry points (assumed) Skill (primary): `/self-improve:retro`, as part of each run.
  <!-- ail -->
- Inputs (assumed) the repository's skills, the retro setting's usage tracking, and the skill uses the decision record has counted.
  <!-- ail -->
- Success (assumed) each skill unused over a long tracked span is proposed for deletion on its own, with the usage that shows it, except that a skill installed with others is proposed only as the removal of that whole install once every skill it brings is unused (R93).
  <!-- ail -->
- Extensions:
  - **UC1.1** (accepted) A skill was first seen, or skill uses have been counted, less than 90 days ago, or it has been available in fewer than 20 counted sessions: it is not proposed for having no use.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC1.2** (assumed) The counted span is not fully covered for a harness, by skill uses that can be traced: no skill is proposed for having no use.
    <!-- ail -->
  - **UC1.3** (assumed) The owner declines the deletion: the skill is kept, the rejection recorded with its reason, and the deletion proposed again only once its 90 days and 20 sessions with no use have passed again after the decline.
    <!-- ail -->

## Criteria

- **R94** (accepted) With usage tracking on, a run counts each skill use (K28) in the sessions it reads and adds it to the decision record, with the counted sessions each skill was available to load in, and records when a run with usage tracking on first saw each skill; a counted use stays counted after the harness's transcript of it expires. A read of a skill's file counts as a load where the harness's record shows that load no other way. Counting begins with the first run that counts skill uses. With usage tracking off, a run counts no use. (UC1, E75, E76)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R95** (accepted) With usage tracking on, a skill of the repository is proposed for deletion on its own for having no use only when it was first seen at least 90 days ago, the first run that counted skill uses ran at least 90 days ago, skill uses have been counted for all of the last 90 days with at least one session in them read, no use of it was counted in those days, it has been available to load in at least 20 counted sessions, and no use of it was counted in the last 20 of them. Once the owner declined its deletion, it is proposed again only when all of this holds over days and sessions counted after the decline. R96 can still withhold it. The proposal gives its count and the span it covers, and describes it as not cited rather than as not followed. (UC1, UC1.1, UC1.3, E77, E78)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R96** (accepted) A run proposes no deletion of a skill for having no use unless, for every harness whose session record for this repository a run has found, readable or not, the whole 90 days is covered (R73) by a record that shows skill loads as recorded (R97): one where they are inferred or unknown covers none of the span, though a use it does show is counted. The report names the harness or the uncovered span as the reason. (UC1.2, E79)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R97** (accepted) A run with usage tracking on records in the decision record, for each harness, with the span R73 records, whether that harness's record would show a skill load had there been one, as recorded (every load shows as a load), inferred (some or all loads show only as a read of the skill's file), or unknown. (UC1, E75)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->
- **R75** (accepted) With usage tracking on, a run counts each harness's skill loads from its session record, whether or not the harness also reports its skill usage. A use such a report shows is added where the report names a session of this repository whose record does not already show that use; a use it ties to no session, gives no date, or counts across repositories, is not counted. A report is never evidence that a skill was not used: what it leaves out, or lists as unused, removes no use and covers no span (R73). (UC1, E75)
  <!-- ail sdd.decided-by: Council 2026-12-24; sdd.serves: UC1 -->
- **R93** (accepted) For a skill installed in this repository from elsewhere that is unused as R95 says, the deletion proposed is the removal of the repository's install of it, its entry or its copy; nothing inside the skill is edited (R56). Where the skill was installed as part of a plugin or package that brings other skills, its removal is proposed only when every skill that install brings is unused as R95 says, and then as the removal of the whole install. (UC1, E77, E74)
  <!-- ail sdd.decided-by: Council 2026-12-25; sdd.serves: UC1 -->

## Open questions

- Q49: Does skill usage tracking get its own setting, off by default and separate from the section tracking the usage
  tracking setting turns on, so that it can be turned on for one repository or loaded on demand?
- Q50: Does the skill rely on what a harness already reports about skill use, rather than counting loads itself (R75,
  R94, R97)?
- Q51: Does a run propose removing an unused install that also brings something besides skills, such as agents, hooks,
  commands, or MCP servers, whose use it cannot count (R93; review finding F132)?
