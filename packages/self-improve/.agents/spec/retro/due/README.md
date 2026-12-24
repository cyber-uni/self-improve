# due

An agent finishing a task learns, at the pace the owner set, whether to say a retrospective is due or to offer one.

Read with the [retro spec](../README.md), which holds the terms, actors, and non-goals this one uses.

## Use cases

The decision graph is in [graph.md](./graph.md).

### UC3 — Decide whether a retrospective is due (A1.3, A3.1)

- **Trigger**: an agent finishing a task for the user checks, as the Retrospectives addition directs, whether a
  retrospective is due.
- **Entry node**: `due`.
- **Entry points**:
  - Skill (primary): the due check of `/self-improve:retro`.
- **Inputs**: the retro setting's repository default and user-local value, the environment's opt-out, the decision record's last run, first due check, last raise,
  and waiting proposals.
- **Success**: the agent learns one of: nothing to say, say that a retrospective is due, or offer to start one; and
  does that.
- **Extensions**:
  - UC3.1 Mode off, or the opt-out set: nothing said.
  - UC3.2 Not due: nothing said.
  - UC3.3 Waiting proposals exist: the agent names them instead of a new retrospective.
  - UC3.4 A retrospective was raised, in this session or another, and the frequency has not passed since: nothing
    said again, whether the user declined it or ignored it.
  - UC3.7 No retrospective and no due check has run in the repository: the clock starts, nothing said.
  - UC3.5 No user in the run: nothing said.
  - UC3.6 The retro setting cannot be read or holds an invalid value: the default applies and the agent says so.

### UC4 — Change the retro setting (A1.3)

- **Trigger**: the owner asks to change how often, or whether, a retrospective is raised, such as "stop reminding me
  about retros" or "offer a retro every two weeks".
- **Entry node**: `set`.
- **Entry points**:
  - Skill (primary): `/self-improve:retro`.
- **Inputs**: the requested mode or frequency, and whether it is the repository default or the owner's own value.
- **Success**: the setting is stored and the next due check uses it.
- **Extensions**:
  - UC4.1 The value is not a mode or not a positive number of days: refused, the setting unchanged.

## Criteria

### Due check (UC3)

- **R27** A due check in a run with no user says nothing. (UC3.5, E20)
- **R28** A due check where the mode is off, or the environment's opt-out is set, says nothing. (UC3.1, E21)
- **R29** A due check where the frequency has not passed since the last retrospective says nothing. (UC3.2, E24)
- **R30** A due check where no retrospective and no earlier due check has run in the repository, and the mode is not
  off, says nothing and starts the clock: a retrospective becomes due once the frequency has passed since that check.
  (UC3.7, E40, E25)
- **R31** A due check where waiting proposals exist and the mode is not off names how many wait, instead of saying a
  new retrospective is due; in offer mode it also offers to put them. (UC3.3, E23)
- **R32** A due check, with a retrospective due, in remind mode tells the user one is due and how to start it, and
  starts nothing. (UC3, E27)
- **R33** A due check, with a retrospective due, in offer mode offers to start one, and starts it only on a yes.
  (UC3, E28)
- **R34** Once a retrospective has been raised, no due check raises one again, in that session or another, until the
  frequency has passed since that raise, whatever the user answered. (UC3.4, E26)
- **R35** A due check whose retro setting cannot be read, or holds an invalid value, applies the default mode and
  frequency and says that it did. (UC3.6, E22)
- **R36** A due check writes nothing but, in the decision record, when the first due check ran (R30) and when it
  raised a retrospective (R34). (UC3, E20, E40, E27, E28)

### Retro setting (UC4)

- **R37** A retro setting the owner sets, as the repository default or as their own value, is the one the next due
  check uses, unless R44 gives another layer precedence. (UC4, E30)
- **R44** A due check takes each of the retro setting's mode and frequency from the user-local value where that sets
  it, from the repository default where only that sets it, and from R39's default where neither does. (UC3, E36, E32)
- **R49** A request to change the retro setting that does not say whether it is for the repository or for the owner
  changes the owner's user-local value and leaves the repository default unchanged. (UC4, E30)
- **R38** A requested mode other than the three of the retro setting, or a frequency that is not a positive whole
  number of days, is refused and leaves the setting unchanged. (UC4.1, E31)
- **R39** Where neither a repository default nor a user-local value of the retro setting is set, the mode is remind
  and the frequency is 7 days. (UC4, E32)

## Open questions

None.
