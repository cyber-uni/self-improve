# skill-usage: decision graph

The decisions the [skill-usage spec](./spec.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## Unused skills

Part of the [prune pass](../prune/graph.md) of every retrospective (UC1). E12 to E14, E55, and E82 are edges of the [retrospective graph](../retrospective/graph.md).

```mermaid
flowchart TD
  skillusage([The prune pass starts]) --> track{Usage tracking on?}
  track -->|E75 usage tracking on: the skill uses in the sessions read are counted, with what each harness's record would show of a skill load| scan{Read the skills and their counted uses}
  track -->|E76 usage tracking off| nocount[[No skill use counted, and no skill proposed for having no use]]
  scan -->|E77 a skill unused as R95 says, every harness covering the 90 days as R96 says, for a skill installed with others every skill of that install unused as R93 says, and not already waiting| del[Proposed for deletion, then answered as in E12 to E14, E55, and E82]
  scan -->|E74 a skill unused as R95 says, every harness covering the 90 days as R96 says, not already waiting, installed with others of which one is not unused as R95 says| sharednot[[Not proposed while its install brings a skill not unused]]
  scan -->|E78 a deletion for having no use, not already waiting, declined before, every harness covering the 90 days as R96 says, whose 90 days and 20 sessions with no use have not passed again since the decline| notproposed[[Not proposed again]]
  scan -->|E79 a skill with no use counted and not already waiting, where skill uses cannot be traced for a harness or the 90 days are not fully covered| nouse[[No skill proposed for having no use]]
```
