# reflect: decision graph

The decisions the [due spec](./README.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## The due check

UC3. Only E40, E94, E23, E27, and E28 write, and only to the decision record: the clock's start and the raise.

```mermaid
flowchart TD
  due([An agent finishing a task checks]) -->|E50 not inside a git repository| quiet[[Nothing said]]
  due -->|E51 the decision record exists and cannot be read, or cannot be written where the check would write it| quiet
  due -->|E35 otherwise| setting{Can the reflection setting be read?}
  setting -->|E22 unreadable or invalid: that value falls back to the next layer, then the default, and with a user the agent says so unless the mode that then applies is off or the opt-out is set| mode
  setting -->|E32 no layer set: remind, 7 days, usage tracking off, skill tracking off| mode
  setting -->|E92 a value 0.1.0 stored under its old names, and none under the new: it still applies| mode
  setting -->|E36 readable: the owner's value for this repository, then for all repositories, then the repository default| mode{Mode}
  mode -->|E21 off| quiet
  mode -->|E37 remind or offer| clock{Last reflection, or the first due check, recorded?}
  clock -->|E40 neither recorded, and no proposals wait, no user, or the opt-out set: the clock starts| quiet
  clock -->|E94 neither recorded, proposals waiting, a user, not opted out: the clock starts| named
  clock -->|E58 recorded| user{A user, and the opt-out not set?}
  user -->|E20 no user in the run, or the opt-out set| quiet
  user -->|E59 a user, not opted out| wait{Are proposals waiting?}
  wait -->|E23 yes, and nothing raised within the frequency| named[[Waiting proposals named; in offer mode, a yes starts a reflection with them first]]
  wait -->|E56 yes, raised within the frequency| quiet
  wait -->|E38 no| last{Since the last reflection, or the first due check}
  last -->|E24 within the frequency| quiet
  last -->|E25 the frequency has passed| heard{Raised within the frequency?}
  heard -->|E26 yes, in any session| quiet
  heard -->|E27 no, remind| reminded[[Told one is due and how to start it]]
  heard -->|E28 no, offer| offered[[Offered; starts only on a yes]]
```

## Changing the setting

```mermaid
flowchart TD
  set([The owner asks to change the setting]) -->|E30 a mode, a positive whole number of days, or usage tracking or skill tracking on or off, as the repository default or either of the owner's values, this repository's where none is named| stored[[Stored; the next due check uses it]]
  set -->|E93 the repository default while only 0.1.0's exists: the new one carries its values over| stored
  set -->|E31 anything else| refused[[Refused, the setting unchanged]]
  set -->|E53 cannot be stored, or the repository default outside git| unstored[[Unchanged, the reason said]]
```
