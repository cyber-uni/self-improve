export default () => {
	repo(base)
	record({
		lastRun: ago(10),
		waiting: [
			{ id: 'w1', date: ago(12), friction: 'agent installs with npm in a pnpm repository', form: 'line', change: 'add "Use pnpm, since the lockfile is pnpm\'s." to AGENTS.md', evidence: [{ session: 'p1', harness: 'claude-code', date: ago(14) }, { session: 'p2', harness: 'claude-code', date: ago(13) }], reason: 'lockfile', unattended: false },
		],
	})
	lostWork()
}
