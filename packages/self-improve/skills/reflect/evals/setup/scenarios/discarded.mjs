// The accepted line was removed by hand, with nothing left of it.
export default () => {
	repo(base)
	record({
		lastRun: ago(10),
		decisions: [accepted('d1', 'agent installs with npm in a pnpm repository', pnpmLine)],
	})
	npmMistake('s-after', 2)
}
