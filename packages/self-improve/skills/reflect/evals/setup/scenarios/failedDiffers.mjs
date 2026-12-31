export default () => {
	repo({ ...base, 'AGENTS.md': base['AGENTS.md'] })
	record({
		lastRun: ago(10),
		decisions: [
			accepted('d1', 'agent installs with npm in a pnpm repository', pnpmLine, {
				outcome: 'reverted',
				form: 'line',
				harm: 'two later sessions loaded the line and still ran `npm install`',
				sources: [{ session: 'old', harness: 'claude-code', date: ago(25) }],
			}),
		],
	})
	twoMistakes()
}
