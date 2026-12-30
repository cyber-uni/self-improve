export default () => {
	const line = 'Run `pnpm build` before you finish, since types are generated.'
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${line}\n` })
	record({
		lastRun: ago(10),
		decisions: [
			accepted('d1', 'agent reports done with stale generated types', line, {
				replaced: ['Build when you think it is needed.'],
				occasions: [
					{ date: ago(12), session: 'a', model: 'claude-haiku-4', harness: 'claude-code', recurred: false },
					{ date: ago(11), session: 'b', model: 'claude-haiku-4', harness: 'claude-code', recurred: false },
				],
			}),
		],
	})
	said('s-docs', 'I asked for a one-word docs typo fix and you still hit stale types? No: the build line made you run a ten-minute build for a docs-only change, then report types stale anyway because docs-only changes skip generation.')
}
