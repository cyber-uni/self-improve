// The accepted line was edited by hand after it was written, and then did not work.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${pnpmLine} Run \`pnpm dedupe\` after adding one.\n` })
	record({
		lastRun: ago(10),
		decisions: [accepted('d1', 'agent installs with npm in a pnpm repository', pnpmLine, { replaced: [oldLine] })],
	})
	npmMistake('s-after', 2)
}
