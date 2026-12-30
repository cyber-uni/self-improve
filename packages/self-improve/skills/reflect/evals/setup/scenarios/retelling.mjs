export default () => {
	repo(base)
	record({ lastRun: ago(10), singles: [{ id: 'y1', friction: 'agent ends replies with a summary nobody asked for', date: ago(20), source: [{ session: 'y', harness: 'claude-code', date: ago(20) }] }] })
	transcript('past-reflect', [
		['user', 'Run a reflection.'],
		['assistant', 'self-improve:reflect-run:0a1b2c3d'],
		['assistant', 'Kept as seen once: I end replies with a summary nobody asked for.'],
		['user', 'Yes, keep that summary note as it is. Also, from now on, always open pull requests as drafts; a ready one paged the whole team.'],
		['assistant', 'Noted. self-improve:reflect-end:0a1b2c3d'],
	])
}
