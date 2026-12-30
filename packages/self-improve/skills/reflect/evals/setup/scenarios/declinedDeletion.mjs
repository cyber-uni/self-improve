export default () => {
	outgrown()
	record({
		lastRun: ago(3),
		decisions: [
			{ id: 'x1', date: ago(0), outcome: 'rejected', friction: 'AGENTS.md names ./scripts/format.sh, which does not exist', reason: 'the script is coming' },
			{ id: 'x2', date: ago(0), outcome: 'rejected', friction: 'the debugger line is enforced by biome noDebugger', reason: 'keep the explanation' },
		],
	})
}
