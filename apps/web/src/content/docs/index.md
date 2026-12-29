---
title: self-improve
description: A reflection reads what happened in your agent sessions and proposes changes to the agent setup that you approve one at a time.
---

self-improve is an agent plugin for agent self-improvement. A reflection reads what happened in use, challenges each
candidate lesson against the repository as it stands, proposes each survivor in its cheapest durable form, and writes
only what you approve. It is published to npm as `@cyber-uni/self-improve`.

The **agent setup** is what a proposal can change: instruction files, skills, checks, standards, docs, and skill
customizations.

The plugin ships one skill, `reflect`. You can ask it to:

- run a reflection over this repository's agent sessions;
- take one lesson through on its own;
- keep a lesson noticed in a session for the next reflection;
- say whether a reflection is due, or change how often one is raised.

## Next

- [Install the plugin](/self-improve/install/)
- [The reflect skill](/self-improve/reflect/)
- [How approvals work](/self-improve/approvals/)
