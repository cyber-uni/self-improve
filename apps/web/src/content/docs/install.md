---
title: Install
description: Install self-improve in Claude Code, Codex, or GitHub Copilot CLI.
---

The plugin is listed in the [`cyber-uni` marketplace](https://github.com/cyber-uni/marketplace). The skill runs a
script with `node`; the package requires Node.js 22 or later.

## Claude Code

```text
/plugin marketplace add cyber-uni/marketplace
/plugin install self-improve@cyber-uni
```

## Codex

```text
codex plugin marketplace add cyber-uni/marketplace
codex plugin add self-improve@cyber-uni
```

## GitHub Copilot CLI

```text
copilot plugin marketplace add cyber-uni/marketplace
copilot plugin install self-improve@cyber-uni
```

## Start

Run the skill in a git repository:

```text
/self-improve:reflect
```

With no request, it runs a reflection. You can also say what you want, such as "reflect on this session",
"note this lesson", or "stop reminders". See [the reflect skill](/self-improve/reflect/).

## The cyber-agentkit dependency

The skill reads what counts as a direction of yours from the `reflect.direction` reference, which you can customize
through the [`cyber-agentkit`](https://github.com/cyber-uni/cyber-agentkit) plugin. This plugin declares it as a
dependency, but only Claude Code installs a declared dependency. On Cursor, Codex, and Copilot CLI, install
`cyber-agentkit` yourself to customize the reference. Without it, the skill uses its bundled default.

## Upgrading from 0.1.0

The skill was named `retro`. Your settings and records move to the new names on first use. A checked-in
`.agents/retro.json` is still read; rename it to `.agents/reflect.json` when you like. `RETRO_OFF` no longer opts
out: set `REFLECT_OFF` instead.

If a session still on 0.1.0 writes under the old names after the move, only its open lessons are read. Its other
records are left as they are, and the report names them.
