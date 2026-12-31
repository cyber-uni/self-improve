---
metadata:
  ail: "0.1"
---

# skill-usage

(assumed) A reflection proposes removing a skill that no session it has recorded has loaded over a long tracked span.
<!-- ail -->

The terms of the parent project spec, [reflect](../README.md), hold here.

It is part of the prune pass of the [prune spec](../prune/spec.md), whose R86 holds here, and whose R73 holds as R153 adapts it. How a proposal is put, answered, written, and recorded, a write that fails, and a run with no user follow the [reflection spec](../reflection/README.md), as they do for that pass.

## Key terms

- **K31** (assumed) skill use: a session in which an agent loaded one of the repository's skills.
  <!-- ail -->

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC1** — Propose removing a skill no session uses (A1.4, A4.1)
<!-- ail -->
(assumed)

- Trigger (assumed) a reflection runs its prune pass with skill tracking on.
  <!-- ail -->
- Entry node (assumed) `skillusage`.
  <!-- ail -->
- Entry points (assumed) Skill (primary): `/self-improve:reflect`, as part of each run.
  <!-- ail -->
- Inputs (assumed) the repository's skills, the reflection setting's skill tracking, what each skill's install brings, and the skill uses the decision record has counted.
  <!-- ail -->
- Success (assumed) each skill unused over a long tracked span is proposed for deletion on its own, with the usage that shows it, except that a skill installed with others is proposed only as the removal of that whole install once every skill it brings is unused (R93), and nothing is proposed where R155, R156, R139, R142, or R161 withholds it.
  <!-- ail -->
- Extensions:
  - **UC1.1** (accepted) A skill was first seen, or skill uses have been counted, less than 90 days ago, or it has been available in fewer than 20 counted sessions: it is not proposed for having no use.
    <!-- ail sdd.decided-by: Council 2026-12-25 -->
  - **UC1.2** (assumed) The counted span is not fully covered for a harness, by skill uses that can be traced: no skill is proposed for having no use.
    <!-- ail -->
  - **UC1.3** (assumed) The owner declines the deletion: the skill is kept, the rejection recorded with its reason, and the deletion proposed again only once its 90 days and 20 sessions with no use have passed again after the decline.
    <!-- ail -->
  - **UC1.4** (accepted) The skill's install also brings hooks, agents, or MCP servers: that install is not proposed for removal for having no use.
    <!-- ail sdd.decided-by: Council 2026-12-30 -->
  - **UC1.5** (accepted) The skill's original cannot be shown to live elsewhere, as R142 says: it is not proposed for removal for having no use.
    <!-- ail sdd.decided-by: Council 2026-12-30 -->
  - **UC1.6** (accepted) An agent definition preloads the skill: neither it nor an install that brings it is proposed for removal for having no use.
    <!-- ail sdd.decided-by: Council 2026-12-30 -->

## Criteria

- **R94** (accepted) With skill tracking on, a run counts each skill use (K31) in the sessions it reads and adds it to the decision record, with the counted sessions each skill was available to load in, and records when a run with skill tracking on first saw each skill; a counted use stays counted after the harness's transcript of it expires. A read of a skill's file counts as a load where the harness's record shows that load no other way. Counting begins with the first run that counts skill uses. With skill tracking off, a run counts no use. (UC1, E75, E76)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30; sdd.serves: UC1 -->
- **R95** (accepted) With skill tracking on, a skill of the repository is proposed for deletion on its own for having no use only when it was first seen at least 90 days ago, the first run that counted skill uses ran at least 90 days ago, skill uses have been counted for all of the last 90 days with at least one session in them read, no use of it was counted in those days, it has been available to load in at least 20 counted sessions, and no use of it was counted in the last 20 of them. Once the owner declined its deletion, it is proposed again only when all of this holds over days and sessions counted after the decline. R96 can still withhold it, and so can R155, R156, R139, R142, and R161. The proposal gives its count and the span it covers, and describes it as not cited rather than as not followed. (UC1, UC1.1, UC1.3, E77, E78)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30; sdd.serves: UC1 -->
- **R96** (accepted) A run proposes no deletion of a skill for having no use unless, for every harness whose session record for this repository a run has found, readable or not, the whole 90 days is covered (R153) by a record that shows skill loads as recorded (R97): one where they are inferred or unknown covers none of the span, though a use it does show is counted. The report names the harness or the uncovered span as the reason. (UC1.2, E79)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30; sdd.serves: UC1 -->
- **R97** (accepted) A run with skill tracking on records in the decision record, for each harness, with the span R153 records, whether that harness's record would show a skill load had there been one, as recorded (every load shows as a load), inferred (some or all loads show only as a read of the skill's file), or unknown. (UC1, E75)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30; sdd.serves: UC1 -->
- **R75** (accepted) With skill tracking on, a run counts each harness's skill loads from its session record, which is its one source of skill uses: it adds no use from a harness's own report of skill usage, and what such a report shows or leaves out removes no use and covers no span (R153). (UC1, E75)
  <!-- ail sdd.decided-by: Council 2026-12-24, Council 2026-12-30; sdd.serves: UC1 -->
- **R93** (accepted) For a skill installed in this repository from elsewhere that is unused as R95 says, the deletion proposed is the removal of the repository's install of it, its entry or its copy; nothing inside the skill is edited (R56). Where the skill was installed as part of a plugin or package that brings other skills, its removal is proposed only when every skill that install brings is unused as R95 says, and then as the removal of the whole install. No removal is proposed where R155, R156, R139, R142, or R161 withholds it. (UC1, E77, E74, E108)
  <!-- ail sdd.decided-by: Council 2026-12-25, Council 2026-12-30; sdd.serves: UC1 -->
- **R152** (accepted) Skill tracking is a setting of its own, on or off and off by default, apart from usage tracking, which covers only instruction sections: turning either on or off leaves the other as it is, and the owner can turn skill tracking on for one repository. With skill tracking off, a run counts no skill use and proposes no skill for having no use. (UC1, E76)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R153** (accepted) The span R96 needs covered is recorded as R73 records it, with skill tracking in place of usage tracking: time whose sessions were read with skill tracking off is not covered until they are read again with it on, of a session read only in part the time of the unread part is not covered until it is read, the lines a run's own session adds after the run started do not count against the span it judges, and usage tracking being off does not uncover any. (UC1, E75)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R154** (accepted) Skill tracking is a value of the reflection setting, set and taken in its three layers as usage tracking is (R44, R49): a repository default for the team, and the owner's values for all repositories and for this one. (UC1)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R155** (accepted) A run never proposes, for having no use, removing an install that also brings hooks, agents, or MCP servers, since their use cannot be counted, however long its skills have gone unused. (UC1, UC1.4, E108)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R156** (accepted) A run also proposes no removal, for having no use, of an install that brings anything besides skills that a harness loads or runs, or that the repository's code, scripts, or people can use, such as a command, a library, or a command-line tool, or whose contents it cannot find; manifests, documents, and the files a skill itself uses do not count. (UC1, E108)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R157** (accepted) A run treats an invalid or unreadable skill tracking value as R87 treats usage tracking's. (UC1, E104)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R158** (accepted) A waiting skill deletion survives the challenge of R16 only while skill tracking is on and R93, R95, R96, R155, R156, R139, R142, and R161 still allow it. (UC1, E110)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R159** (accepted) With skill tracking off, every run's report, a run for one lesson included, says that unused skills were not checked, because skill tracking is off. (UC1, E76)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R160** (accepted) By default the report gives one line that counts, by reason, the unused skills that R155, R156, R139, R142, or R161 keeps, and says the list can be asked for, rather than naming each. (UC1, E108, E105)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R138** (accepted) A use recorded under any name the harness shows for a skill, such as its plugin-qualified name, counts for that skill, and for each such skill where the name fits more than one; a renamed skill is first seen by the run that first sees its new name. (UC1, E75)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R139** (accepted) A run proposes no removal, for having no use, of a skill or an install that any other skill or plugin in the repository, installed or its own, and outside that install, declares as a dependency. (UC1, E108)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R140** (accepted) A proposal to delete a skill for having no use says its evidence covers only the sessions read into this user's decision record, not those of other users or machines. (UC1, E77)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R141** (accepted) In a run with no user, a skill deletion is left as a waiting proposal, as R42 leaves the other prune deletions. (UC1, E77)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R142** (accepted) A run proposes removal, for having no use, only of a skill whose original can be shown to live elsewhere, and never guesses whether a skill is public. It can be shown for a skill installed by `npx skills`, listed in `skills-lock.json`, and shown not edited since; a plugin that brings only skills, as a whole; a link to, or exact copy of, a skill kept elsewhere in the repository, and then only the link or copy is removed; and a skill written here with `metadata.internal: true` in its frontmatter and no uncommitted changes. Any other skill, in any folder, is never proposed. R155, R156, R139, and R161 still withhold. (UC1, UC1.5, E105)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R161** (accepted) A run never proposes, for having no use, removing a skill that an agent definition preloads, or an install that brings such a skill. (UC1, UC1.6, E108)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R162** (accepted) When the user asks reflect for the details, the run lists each kept skill or install with why it was kept; no flag is needed. (UC1, E108, E105)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R145** (accepted) Whether a harness's record shows a preload by an agent definition does not lower how R97 records that harness, so it holds back no proposal: R161 keeps the preloaded skill. (UC1, E75)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R146** (accepted) The agent definitions R161 covers are every one a harness loads for this repository, wherever it is kept: the repository's, an installed plugin's, and the user's own. (UC1, E108)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R147** (accepted) A skill that R142 keeps because it was written here is counted in the line of R160, not silently left out. (UC1, E105)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R148** (accepted) An attempt to load a skill counts as a use of it even when the load fails. (UC1, E75)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R149** (accepted) A skill's uses are counted by its name, whatever folder holds it; the folder affects only what can be proposed. (UC1, E75)
  <!-- ail sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R150** (accepted) R142's cases are read toward proposing less: the plugin is an installed one, removed as its install; an exact copy is proposed only when it is in a folder a harness loads skills from and the skill it copies is not, so two identical folders are never both proposed; a skill reached through a linked parent folder is judged where it really is; a skill listed in `skills-lock.json` is proposed once, as the removal of its install with the links to it; and an internal skill has uncommitted changes when any file of it is not committed, an ignored file included. (UC1, E105)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->
- **R151** (accepted) The line of R160 counts each kept skill once, under one of its reasons, so the counts add up to its total; the list of R162 gives every reason. (UC1, E105)
  <!-- ail from: UC1; sdd.decided-by: Council 2026-12-30; sdd.serves: UC1 -->

## Open questions

- Q92: A skill deletion the owner approved is found already in the files, whole or in part, and not recorded, as after a
  cut-off run. In an attended run R158 drops it, since R95 no longer allows it, while the reflection spec's R120 shows
  the owner what is there and what is missing and records their answer. Recommend: it is handled as R120 says, and R158
  does not drop it. Unsure: two settled statements give different results.
- Q93: R140 has a proposal say its evidence covers this user's decision record, not those of other users or machines,
  while K11 keeps one record for each clone. Recommend: it says this clone's record, not those of the user's other
  clones, other users, or other machines. Unsure: R140 is settled, and as it reads the owner can take another clone of
  theirs as counted.
