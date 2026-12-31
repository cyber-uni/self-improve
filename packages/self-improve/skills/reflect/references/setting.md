# Change the setting

The setting is the mode (`off`, `remind`, or `offer`), the frequency in whole days, usage tracking (`on` or `off`,
instruction sections), and skill tracking (`on` or `off`, unused skills; each tracking setting leaves the other as it
is). It has three layers; each value comes from the first that sets it: the owner's value for this repository,
then the owner's value for all repositories, then the repository default (`.agents/reflect.json`, checked in), then
`remind`, 7 days, `off`, `off`. Where the repository has no `.agents/reflect.json`, the script reads the
`.agents/retro.json` that 0.1.0 wrote there; leave that file to the owner to rename.

1. Pick the layer. Use `local` unless the owner asked for all their repositories (`user`) or the team's default
   (`repo`). "Stop reminding me" is `--mode off`; "offer one every two weeks" is `--mode offer --frequency 14`.
2. Run `node <this skill's folder>/scripts/reflect.mjs setting set [--layer local|user|repo] [--mode <m>]
   [--frequency <days>] [--usage <on|off>] [--skills <on|off>]`, passing only what the owner asked to change, as they said it.
3. With `stored: false`, say the setting is unchanged and give the `reason`. Do not write the file by hand.
4. With `stored: true`, say what was stored, in which layer, and the `effective` setting. Name a layer that still
   takes precedence over what was stored. A repository default is a file the owner commits; do not commit it unasked.

To show the setting, run `setting` alone.
