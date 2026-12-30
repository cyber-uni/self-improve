export default () => {
	outgrown()
	record({
		waiting: [
			{ id: 'p1', friction: 'AGENTS.md names ./scripts/format.sh, which does not exist', change: 'delete the format line of AGENTS.md', form: 'delete', unattended: false },
			{ id: 'p2', friction: 'the debugger line is enforced by biome noDebugger', change: 'delete the debugger line of AGENTS.md', form: 'delete', unattended: false },
		],
	})
}
