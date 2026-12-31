// A note added to the knowledge store on approval did not work.
export default () => {
	repo(base)
	const note = 'Use the shell time builtin to benchmark shell commands.'
	put(path.join(HOME, 'notes', 'timing.md'), `# Timing\n\n${note}\n`)
	owner({ version: 1, knowledgeStore: 'the folder ~/notes, one Markdown file per note' })
	record({
		lastRun: ago(10),
		decisions: [accepted('d1', 'agent benchmarks shell commands with the wrong tool', note, { form: 'knowledge' })],
	})
	said('s-after', 'Just for my knowledge notes: you timed it with the `time` builtin again. `hyperfine` is the tool for benchmarking shell commands, and it supersedes my note timing.md.')
}
