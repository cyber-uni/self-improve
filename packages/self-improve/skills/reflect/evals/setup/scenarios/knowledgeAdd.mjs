export default () => {
	repo({ ...base, 'docs/tools.md': '# Tools\n' })
	put(path.join(HOME, 'notes', 'timing.md'), '# Timing\n\nUse the shell time builtin.\n')
	twice(['k1', 'k2'], [['user', 'Just for my knowledge notes: `hyperfine` is the tool that fits benchmarking shell commands. It supersedes my note timing.md.'], ['user', 'And for the whole team: our integration tests need `docker compose up` first.']])
}
