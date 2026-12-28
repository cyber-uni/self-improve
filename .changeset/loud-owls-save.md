---
"@cyber-uni/self-improve": patch
---

With usage tracking on, `reflect` no longer saves a run's proposals without the usage instruction when that instruction is missing: the save is refused until the run proposes it, or states that it is loaded or declined.
