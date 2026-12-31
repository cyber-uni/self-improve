---
'@cyber-uni/self-improve': patch
---

`reflect` no longer proposes removing a skill in several cases where its use was missed, such as a use through a differently named link, through a glob read, or after a reflection that never reported. It also keeps a skill that a script, hook, or CI job in the repository names. A session now counts only for the skills its harness loads. Deleting a whole skill is no longer held back by that skill's own evals.
