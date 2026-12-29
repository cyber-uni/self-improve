---
"@cyber-uni/self-improve": patch
---

`reflect` now refuses to save a run that leaves a contradicted change without a revert or replacement, and records in `undoes` which change each revert or replacement undoes.
