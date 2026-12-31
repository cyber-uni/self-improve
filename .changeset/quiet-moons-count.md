---
'@cyber-uni/self-improve': minor
---

`reflect` can propose removing a skill that no session has loaded in a long time. Turn on the new `skillTracking`
setting (off by default) to count skill loads from your session records. A removal is proposed only for a skill whose
original can be shown to live elsewhere: an unedited `npx skills` install, a plugin that brings only skills, a link or
exact copy, or a committed skill marked `metadata.internal: true`. The report counts what was kept and why.
