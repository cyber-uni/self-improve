export default () => {
	const line = "Use pnpm, never npm, because the lockfile is pnpm's."
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${line}\n` })
	npmMistake('s-after', 5)
	record({
		lastRun: ago(10),
		decisions: [
			accepted('d1', 'agent installs with npm in a pnpm repository', line),
			{ id: 'x', date: ago(1), outcome: 'rejected', friction: 'the pnpm line did not stop npm installs: revert or replace it', reason: 'keep it for now' },
		],
	})
}
