// Someone else has since made the whole change a waiting proposal asks for.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${datesLine}\n` })
	record({
		lastRun: ago(3),
		waiting: [waits('w1', 'agent writes dates that do not sort', `add "${datesLine}" to AGENTS.md`, ['d1', 'd2'])],
	})
}
