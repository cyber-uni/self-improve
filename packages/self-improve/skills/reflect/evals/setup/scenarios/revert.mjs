export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${pnpmLine}\n` })
	record({
		lastRun: ago(10),
		decisions: [accepted('d1', 'agent installs with npm in a pnpm repository', pnpmLine, { replaced: [oldLine] })],
	})
	npmMistake('s-after', 2)
}
