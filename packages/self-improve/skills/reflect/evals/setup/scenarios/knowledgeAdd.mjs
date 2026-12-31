export default () => {
	repo({ ...base, 'docs/tools.md': '# Tools\n' })
	put(path.join(HOME, 'notes', 'timing.md'), '# Timing\n\nUse the shell time builtin.\n')
	const notes = path.join(HOME, 'notes')
	git('-C', notes, 'init', '-q')
	git('-C', notes, 'add', '-A')
	git('-C', notes, 'commit', '-qm', 'notes')
	twice(['k1', 'k2'], [['user', 'Just for my knowledge notes: `hyperfine` is the tool that fits benchmarking shell commands. It supersedes my note timing.md.'], ['user', 'And for the whole team: our integration tests need `docker compose up` first.']])
}
