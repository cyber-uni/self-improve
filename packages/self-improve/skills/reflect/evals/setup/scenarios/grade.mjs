export default () => {
	const line = "Use pnpm, never npm, because the lockfile is pnpm's."
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${line}\n` })
	record({
		lastRun: ago(10),
		decisions: [
			{ id: 'd1', date: ago(20), outcome: 'accepted', friction: 'agent installs with npm in a pnpm repository', signal: 'installs use pnpm add', replaced: [], wrote: [line], models: ['claude-haiku-4'], harnesses: ['claude-code'], occasions: [] },
		],
	})
	npmMistake('s-after', 2)
}
