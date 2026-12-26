---
'@cyber-uni/self-improve': minor
---

**Breaking:** the `retro` skill is now `reflect`: invoke `/self-improve:reflect` instead of `/self-improve:retro`. "Retro" is left to the Scrum ceremony, and "run a retro" no longer triggers the skill.

Coming from 0.1.0:

- Your settings and records are moved to the new names the first time the skill's script runs: the `self-improve/retro` state folder and your `retro.json` in the user config folder.
- A repository's `.agents/retro.json` is still read but never moved, because it is checked in. Rename it to `.agents/reflect.json` when you like.
- `RETRO_OFF` still opts out; the new name is `REFLECT_OFF`.
- Customizations of `retro.direction` still apply to `reflect.direction`.
- Sessions that 0.1.0 ran in are still recognized.
- An instruction of your own that names `/self-improve:retro` needs updating.
