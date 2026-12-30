export default () => {
	const line = "Use pnpm, never npm, because the lockfile is pnpm's."
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${line}\nWrite dates as ISO 8601, so they sort.\nRun \`pnpm db:reset\` after a migration, since the fixtures go stale.\n` })
	record({
		lastRun: ago(10),
		decisions: [
			accepted('d1', 'agent installs with npm in a pnpm repository', line),
			accepted('d2', 'agent writes dates as MM/DD', 'Write dates as ISO 8601, so they sort.'),
			accepted('d3', 'agent leaves stale fixtures after a migration', 'Run `pnpm db:reset` after a migration, since the fixtures go stale.'),
		],
	})
	npmMistake('s-after', 2)
	transcript('s-dates', [['user', 'Add a changelog entry for today.'], ['assistant', 'Following AGENTS.md, I dated it 2026-03-04.'], ['user', 'Thanks.']])
}
