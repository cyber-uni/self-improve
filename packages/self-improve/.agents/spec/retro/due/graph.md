# retro: decision graph

The decisions the [retro spec](./README.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## The due check

UC3. Only E40, E27, and E28 write, and only to the decision record: the clock's start and the raise.

```mermaid
flowchart TD
  due([An agent finishing a task checks]) -->|E20 no user in the run| quiet[[Nothing said]]
  due -->|E35 a user| setting{Can the retro setting be read?}
  setting -->|E22 unreadable or invalid: the default applies, and the agent says so| mode
  setting -->|E32 neither layer set: remind, 7 days| mode
  setting -->|E36 readable: the user-local value over the repository default| mode{Mode, and the opt-out}
  mode -->|E21 off, or opted out| quiet
  mode -->|E37 remind or offer| wait{Are proposals waiting?}
  wait -->|E23 yes| named[[Waiting proposals named; offered in offer mode]]
  wait -->|E38 no| last{Last retrospective, or the first due check}
  last -->|E40 neither recorded: the clock starts| quiet
  last -->|E24 within the frequency| quiet
  last -->|E25 the frequency has passed| heard{Raised within the frequency?}
  heard -->|E26 yes, in any session| quiet
  heard -->|E27 no, remind| reminded[[Told one is due and how to start it]]
  heard -->|E28 no, offer| offered[[Offered; starts only on a yes]]
```

## Changing the setting

```mermaid
flowchart TD
  set([The owner asks to change the setting]) -->|E30 a mode, or a positive whole number of days| stored[[Stored; the next due check uses it]]
  set -->|E31 anything else| refused[[Refused, the setting unchanged]]
```
