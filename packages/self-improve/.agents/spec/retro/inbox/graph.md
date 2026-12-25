# retro: decision graph

The decisions the [inbox spec](./spec.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## Leaving a lesson

```mermaid
flowchart TD
  inbox([An agent leaves a lesson]) -->|E33| noted[[In the learnings inbox; nothing in the setup written]]
  inbox -->|E49 no git repository, no evidence, or an inbox that cannot be written, or exists and cannot be read| refused[[Not kept, the reason said]]
```
