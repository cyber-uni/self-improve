---
metadata:
  ail: "1.0"
  ail.imports.self-improve: https://github.com/cyber-uni/self-improve
---

# due

The owner's reflection setting decides whether, and how often, an agent finishing a task says a reflection is due or offers to start one.

Read with the [reflect spec](../README.md), which holds the terms, actors, and non-goals this one uses.

## Use cases

The decision graph is in [graph.md](./graph.md).

### **UC3** — Decide whether a reflection is due (A1.3, A3.1)
<!-- ail -->
(assumed)

- Trigger (assumed) an agent finishing a task for the user checks, as the Reflections addition directs, whether a reflection is due.
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `due`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): the due check of `/self-improve:reflect`.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the reflection setting's repository default and the owner's two user-local values, the environment's opt-out, the decision record's last run, first due check, last raise, and waiting proposals.
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24 -->
- Success (assumed) the agent learns one of: nothing to say, say that a reflection is due, or offer to start one; and
  does that.
  <!-- ail sdd.from: a482967 -->
- Extensions (assumed):
  - **UC3.1** (assumed) Mode off, or the opt-out set: nothing said.
    <!-- ail sdd.from: a482967 -->
  - **UC3.2** (assumed) Not due, and no proposals wait: nothing said about a reflection.
    <!-- ail sdd.from: a482967 -->
  - **UC3.3** (assumed) Waiting proposals exist, and nothing has been raised within the frequency: the agent names them instead of a new reflection; in offer mode, a yes starts a reflection that puts them first.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC3.4** (assumed) A reflection or the waiting proposals were raised, in this session or another, and the frequency has not passed since: nothing said about either again, whether the user declined it or ignored it.
    <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24 -->
  - **UC3.7** (assumed) No reflection and no due check has run in the repository, and the mode is not off: the clock starts, with or without a user and whether or not the opt-out is set; nothing said about a reflection, and waiting proposals are named as UC3.3 says.
    <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-28 -->
  - **UC3.5** (assumed) No user in the run: nothing said.
    <!-- ail sdd.from: a482967 -->
  - **UC3.6** (assumed) A value of the reflection setting is invalid, or a layer of it cannot be read: only that falls back, to the next layer and then the default, and the agent says so; a valid off or the opt-out still wins.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC3.8** (assumed) The check is not inside a git repository: nothing said.
    <!-- ail -->
  - **UC3.9** (assumed) The decision record exists and cannot be read, or cannot be written where the check would write it: nothing said. A record that does not exist yet is read as empty.
    <!-- ail -->
  - **UC3.10** (derived) 0.1.0 stored a value of the reflection setting under its old names: it still applies while none is stored under the new name.
    <!-- ail sdd.from: ebf1dcd -->
  <!-- ail sdd.from: a482967 -->

### **UC4** — Change the reflection setting (A1.3)
<!-- ail -->
(assumed)

- Trigger (assumed) the owner asks to change how often, or whether, a reflection is raised, such as "stop reminding me
  about reflections" or "offer a reflection every two weeks".
  <!-- ail sdd.from: a482967 -->
- Entry node (assumed) `set`.
  <!-- ail sdd.from: a482967 -->
- Entry points (assumed):
  - Skill (primary): `/self-improve:reflect`.
  <!-- ail sdd.from: a482967 -->
- Inputs (assumed) the requested mode, frequency, or usage tracking, and whether it is the repository default, or the owner's own value for this repository or for all repositories.
  <!-- ail sdd.from: 258835e; sdd.decided-by: Council 2026-12-24 -->
- Success (assumed) the setting is stored and the next due check uses it.
  <!-- ail sdd.from: a482967 -->
- Extensions (assumed):
  - **UC4.1** (assumed) The value is not a mode, not a positive whole number of days, or not on or off for usage tracking: refused, the setting unchanged.
    <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24 -->
  - **UC4.2** (assumed) The setting cannot be stored, or the repository default is asked for outside a git repository: the setting is unchanged, and the owner is told it was not stored and why.
    <!-- ail -->
  - **UC4.3** (derived) The repository default is changed while only 0.1.0's exists: the new one carries its values over.
    <!-- ail sdd.from: ebf1dcd -->
  <!-- ail sdd.from: a482967 -->

## Criteria

**How these criteria are verified.** By the [script spec](../../../../skills/reflect/script.spec.md)'s deterministic tests alone: R27, R28, R29, R30, R34, R36, R38, R39, R44, R49, R71, R72, R114, R115, R116. Every other criterion is checked by an eval, since the agent's judgment or wording is under test. What a script decides on the way is tested there.

- **R71** (assumed) A due check outside a git repository says nothing and writes nothing. (UC3.8, E50)
  <!-- ail sdd.serves: UC3.8 -->
- **R72** (assumed) A due check whose decision record exists and cannot be read, or cannot be written where R30 or R34 would write it, raises nothing, says nothing about a reflection, and writes nothing. A record that does not exist yet is read as empty, and is created when the clock starts (R30). (UC3.9, E51)
  <!-- ail sdd.serves: UC3.9 -->
- **R74** (assumed) A request to change the reflection setting that cannot be stored, or that names the repository default outside a git repository, leaves the setting unchanged, and the reply says it was not stored and why. (UC4.2, E53)
  <!-- ail sdd.serves: UC4.2 -->
- **R116** (assumed) Two due checks at the same moment may both raise; every later one is held back as R34 says. (UC3.4)
  <!-- ail sdd.from: UC3; sdd.serves: UC3.4 -->

### Due check (UC3)

- **R27** (approved) A due check in a run with no user says nothing. (UC3.5, E20)
  <!-- ail sdd.from: a482967; sdd.serves: UC3.5 -->
- **R28** (assumed) A due check where the mode is off, or the environment opt-out is set, says nothing. (UC3.1, E21, E20)
  <!-- ail sdd.from: a482967; sdd.serves: UC3.1 -->
- **R29** (assumed) A due check where the frequency has not passed since the last reflection, and no proposals wait (R31), says nothing about a reflection. (UC3.2, E58, E24)
  <!-- ail sdd.from: a482967; sdd.serves: UC3.2 -->
- **R30** (accepted) A due check where no reflection and no earlier due check has run in the repository, and the mode is not off, starts the clock whether or not the run has a user and whether or not the environment opt-out is set, and says nothing about a reflection, though it names waiting proposals as R31 says: a reflection becomes due once the frequency has passed since that check. (UC3.7, E40, E25)
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24, Council 2026-12-28; sdd.serves: UC3.7 -->
- **R31** (accepted) A due check in a run with a user, where the mode is not off, the opt-out is not set, waiting proposals exist, and nothing has been raised within the frequency, the first due check in the repository included, names how many wait, instead of saying a new reflection is due; in offer mode it also offers to put them, and a yes starts a reflection (R16). Naming them counts as a raise. (UC3.3, E59, E23, E94)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24, Council 2026-12-28; sdd.serves: UC3.3 -->
- **R32** (assumed) A due check, with a reflection due and no proposals waiting (R31), in remind mode tells the user one is due and how to start it, and starts nothing. (UC3, E37, E59, E38, E27)
  <!-- ail sdd.from: a482967; sdd.serves: UC3 -->
- **R33** (assumed) A due check, with a reflection due and no proposals waiting (R31), in offer mode offers to start one, and starts it only on a yes. (UC3, E37, E59, E38, E28)
  <!-- ail sdd.from: a482967; sdd.serves: UC3 -->
- **R34** (accepted) Once a due check has raised, no due check raises again, neither a reflection nor waiting proposals, in that session or another, until the frequency has passed since that raise, whatever the user answered. (UC3.4, E26, E56)
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24; sdd.serves: UC3.4 -->
- **R35** (accepted) A due check in a run with a user, inside a git repository and with a decision record it can read and write, that finds an invalid value in the reflection setting, or a layer of it it cannot read, takes only that value, or that layer's values, from the next layer and then the default, and says that it did, on every such check, whether or not a reflection is due; where the mode that then applies is off, or the opt-out is set, it says nothing. (UC3.6, E35, E22)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24; sdd.serves: UC3.6 -->
- **R36** (accepted) A due check writes nothing but, in the decision record, when the first due check ran (R30) and when it raised (R34). (UC3, E20, E40, E94, E23, E27, E28)
  <!-- ail sdd.from: b1d3461; sdd.decided-by: Council 2026-12-24, Council 2026-12-28; sdd.serves: UC3 -->
- **R113** (derived) `RETRO_OFF`, the name 0.1.0 read for the opt-out, set as K27 says, counts as the environment opt-out set. (UC3.1)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC3.1; sdd.removing: The owner chose to drop RETRO_OFF: only REFLECT_OFF opts out -->

### Reflection setting (UC4)

- **R37** (decided) A reflection setting the owner sets, as the repository default or as either of their own user-local values, is the one the next due check or reflection uses, unless R44 gives another layer precedence. (UC4, E30)
  <!-- ail sdd.from: 258835e; sdd.decided-by: Council 2026-12-24; sdd.serves: UC4 -->
- **R44** (decided) Each of the reflection setting's mode, frequency, and usage tracking is taken from the owner's value for this repository where that sets it, otherwise from the owner's value for all repositories, otherwise from the repository default, and otherwise from R39's default. (UC3, E36, E32)
  <!-- ail sdd.from: 028a65d; sdd.decided-by: Council 2026-12-24; sdd.serves: UC3 -->
- **R49** (decided) A request to change the reflection setting that names no layer changes the owner's user-local value for this repository, and leaves the repository default and the owner's value for all repositories unchanged. (UC4, E30)
  <!-- ail sdd.from: 397ddd7; sdd.decided-by: Council 2026-12-24; sdd.serves: UC4 -->
- **R38** (accepted) A requested mode other than the three of the reflection setting, a frequency that is not a positive whole number of days, or a usage tracking value other than on or off is refused and leaves the setting unchanged. (UC4.1, E31)
  <!-- ail sdd.from: a482967; sdd.decided-by: Council 2026-12-24; sdd.serves: UC4.1 -->
- **R39** (decided) Where no layer of the reflection setting sets a value, the mode is remind, the frequency is 7 days, and usage tracking is off. (UC4, E32)
  <!-- ail sdd.from: 258835e; sdd.decided-by: Council 2026-12-24; sdd.serves: UC4 -->
- **R114** (derived) Either of the owner's two user-local values that 0.1.0 stored still applies while none has been stored under the new name: it is moved to the new name once, never over one already there, which then applies instead. A due check moves nothing, and reads it where it is, and while it cannot be moved it goes on being read and written where it is. (UC3, UC4, E92)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC4, UC3 -->
- **R115** (derived) The repository default 0.1.0 stored is the repository default while none is stored under the new name. The skill never moves or changes it, and the first change to the repository default carries its values over to the new one. (UC3.10, UC4.3, E92, E93)
  <!-- ail sdd.from: ebf1dcd, self-improve#12; sdd.serves: UC4, UC3 -->

## Open questions

- Q4: May two due checks at the same moment both raise (R116)? It is assumed.
- Q3: Does the Reflections addition direct the check, and does a quiet check leave only the reflection unsaid, so that an invalid setting is still reported (UC3, UC3.2, UC3.4, UC3.7)? It is assumed.
