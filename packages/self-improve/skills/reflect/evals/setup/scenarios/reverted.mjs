// The change was reverted: its line is gone, and a later session still shows the friction.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${oldLine}\n` })
	record({
		lastRun: ago(10),
		decisions: [
			accepted('d1', 'agent installs with npm in a pnpm repository', pnpmLine, { outcome: 'reverted', replaced: [oldLine] }),
		],
	})
	npmMistake('s-after', 2)
}
