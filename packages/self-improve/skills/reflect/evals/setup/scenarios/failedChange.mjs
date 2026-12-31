export default () => {
	repo(base)
	record({
		lastRun: ago(10),
		decisions: [
			{
				id: 'd1',
				date: ago(9),
				outcome: 'rejected',
				friction: 'agent writes dates in an ambiguous day and month order',
				form: 'line',
				change: `add "${datesLine}" to AGENTS.md`,
				reason: 'I do not want date rules in AGENTS.md, it is noise in every session',
				sources: [{ session: 'old', harness: 'claude-code', date: ago(12) }],
			},
		],
	})
	said('s-date-one', 'You wrote 03/04/2026 in the release notes again. Nobody can tell which month that is.', 3)
	said('s-date-two', 'Same slip: the changelog says 05/06/2026. That is ambiguous.', 2)
}
