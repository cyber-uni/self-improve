---
"@cyber-uni/self-improve": patch
---

`reflect` now looks at a repository's languages and tooling before it proposes a check, and prefers one that fits
them. Where nothing there can enforce the lesson, it recommends a widely used tool instead of adding an instruction
line. Every check proposal says where the check runs, and approving a recommended tool adds its dependency and config.
