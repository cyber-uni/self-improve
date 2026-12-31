# skill-usage: decision graph

The decisions the [skill-usage spec](./spec.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## Unused skills

Part of the [prune pass](../prune/graph.md) of every reflection (UC1). E12 to E14, E55, and E82 are edges of the [reflection graph](../reflection/graph.md).

```mermaid
flowchart TD
  skillusage([The prune pass starts]) --> track{Skill tracking on?}
  track -->|E75 skill tracking on: the skill uses in the sessions read are counted, with what each harness's record would show of a skill load| scan{Read the skills and their counted uses}
  track -->|E76 skill tracking off| nocount[[No skill use counted, and no skill proposed for having no use]]
  scan -->|E77 a skill unused as R95 says, every harness covering the 90 days as R96 says, for a skill installed with others every skill of that install unused as R93 says, and nothing R155, R156, R139, R142, R161, R207, or R210 withholds it for, and not already waiting| del[Proposed for deletion, then answered as in E12 to E14, E55, and E82]
  scan -->|E74 a skill unused as R95 says, every harness covering the 90 days as R96 says, not already waiting, installed with others of which one is not unused as R95 says, and nothing R155, R156, R139, R142, R161, R207, or R210 withholds it for| sharednot[[Not proposed while its install brings a skill not unused]]
  scan -->|E108 a skill unused as R95 says, every harness covering the 90 days as R96 says, not already waiting, where the skill or its install is depended on as R139 says or preloaded as R161 says, or the install brings something besides skills as R155 or R156 says, cannot be looked into, holds a skill in an unread layout as R207 says, or is named by a script or CI job as R210 says| notinstall[[No removal of that skill or install proposed]]
  scan -->|E105 a skill unused as R95 says, every harness covering the 90 days as R96 says, not already waiting, not one E108 keeps, that R142 does not allow to be proposed| notsource[[Kept, and counted in the report]]
  scan -->|E109 a skill with no use counted, every harness covering the 90 days as R96 says, not yet unused as R95 says, not already waiting, never declined| notyet[[Not proposed for having no use yet]]
  scan -->|E110 a skill deletion already waiting| waiting[Put again only as R158 says, never proposed a second time]
  track -->|E104 skill tracking invalid or unreadable: it falls back as R157 says, and the report says so| track
  scan -->|E78 a deletion for having no use, not already waiting, declined before, every harness covering the 90 days as R96 says, whose 90 days and 20 sessions with no use have not passed again since the decline| notproposed[[Not proposed again]]
  scan -->|E79 a skill with no use counted and not already waiting, where skill uses cannot be traced for a harness or the 90 days are not fully covered| nouse[[No skill proposed for having no use]]
```
