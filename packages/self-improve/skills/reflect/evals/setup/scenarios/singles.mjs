export default () => {
	repo(base)
	record({ lastRun: ago(10), singles: [{ id: 'z1', friction: 'agent adds dependencies without asking', date: ago(20), source: [{ session: 'z', harness: 'claude-code', date: ago(20) }] }] })
	said('s1', 'Ask me before you add any new dependency. You added one without asking.')
}
