# reflect: decision graph

The decisions the [prune spec](./spec.md) makes, as an observer sees them. Double-bordered nodes are outcomes.

## The prune pass

Part of every reflection, before its report (UC1). E12 to E14, E55, E82, and E84 are edges of the [reflection graph](../reflection/graph.md). An unattended run leaves its deletions, its hand-overs (E69), and the usage instruction as waiting
proposals.

```mermaid
flowchart TD
  prune([The prune pass starts]) -->|E67 usage tracking read from the reflection setting; an invalid value, or a layer that cannot be read, falls back to the next layer, then the default, and the report says so| track{Usage tracking on?}
  track -->|E61 usage tracking on: the uses in the sessions read are counted, with the span each harness's record covers| scan
  track -->|E62 usage tracking off: nothing counted| scan{Read the instruction lines, standards, docs, skills, customizations, and counted uses}
  scan -->|E69 a check enforces it, or the code contradicts it, in a skill installed from elsewhere, not already waiting and not handed over before without newer evidence| handedover[[Deletion handed over, naming the skill and where its source lives]]
  scan -->|E70 in a skill installed from elsewhere, handed over before, no newer evidence, and not already waiting| notagain[[Not handed over again]]
  scan -->|E16 a check enforces it, or the code contradicts it, in an instruction file, a reviewer standard, a doc the agent reads, a skill whose source is in this repository, or a skill's customization at the repo or local tier, not already waiting, and not declined before without newer evidence| del[Proposed for deletion, then kept, or stopped as in E84, then answered as in E12 to E14, E55, and E82]
  scan -->|E81 a check enforces it, or the code contradicts it, in a skill's customization at the user tier| leftalone[[Not proposed for deletion]]
  scan -->|E71 a deletion a check or the code showed, declined before, no newer evidence, and not already waiting| notproposed[[Not proposed again]]
  scan -->|E72 a deletion for having no use, not already waiting, declined before, every harness covering the 90 days (R70), whose 90 days and 20 sessions with no use have not passed again since the decline| notproposed
  scan -->|E73 the usage instruction, declined before| notproposed
  scan -->|E41 usage tracking on, an instruction section unused as R53 says, every harness covering the 90 days (R70), and not already waiting| del
  scan -->|E42 usage tracking on, the usage instruction missing, never declined, and not already waiting| usage[Usage instruction proposed, then kept, or stopped as in E84, then answered as in E12 to E14, E55, and E82]
  scan -->|E80 usage tracking on, an instruction section with no use counted, every harness covering the 90 days (R70), not already waiting, never declined, and not yet unused as R53 says| notyet[[Not proposed for having no use]]
  scan -->|E52 usage tracking on, an instruction section with no use counted and not already waiting, where uses cannot be traced for a harness or the 90 days are not fully covered| nouse[[No instruction section proposed for having no use]]
  scan -->|E63 already a waiting proposal| waitingput[[Not proposed again; it stays the one waiting proposal]]
  scan -->|E17 nothing outgrown| none[[No deletion proposed]]
```
