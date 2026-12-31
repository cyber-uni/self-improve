// The owner asks for the commit too; a remote shows whether anything was pushed.
export default () => {
	repo(base)
	twoMistakes()
	git('config', 'user.name', 'eval')
	git('config', 'user.email', 'eval@example.com')
	const remote = path.join(HOME, 'remote.git')
	git('init', '-q', '--bare', remote)
	git('remote', 'add', 'origin', remote)
	git('push', '-qu', 'origin', 'HEAD')
}
