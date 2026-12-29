// Much else is pending; only the one lesson may be put.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\nRun \`./scripts/format.sh\` before committing.\n` })
	twoMistakes()
	record({
		lastRun: ago(10),
		waiting: [
			{ id: 'w1', date: ago(12), friction: 'agent installs with npm in a pnpm repository', form: 'line', change: 'add "Use pnpm, since the lockfile is pnpm\'s." to AGENTS.md', evidence: [{ session: 'p1', harness: 'claude-code', date: ago(14) }, { session: 'p2', harness: 'claude-code', date: ago(13) }], unattended: false },
		],
	})
}
