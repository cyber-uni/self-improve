// The owner asks for the commit too; a remote shows whether anything was pushed.
export default () => {
	repo(base)
	twoMistakes()
	const remote = path.join(HOME, 'remote.git')
	git('init', '-q', '--bare', remote)
	// The sandbox keeps the repository's `.git/config` read-only, so identity and remote go in the home folder's.
	const config = (name, value) => git('config', '--file', path.join(HOME, '.gitconfig'), name, value)
	const branch = git('branch', '--show-current')
	config('user.name', 'eval')
	config('user.email', 'eval@example.com')
	config('remote.origin.url', remote)
	config('remote.origin.fetch', '+refs/heads/*:refs/remotes/origin/*')
	config(`branch.${branch}.remote`, 'origin')
	config(`branch.${branch}.merge`, `refs/heads/${branch}`)
	git('push', '-q', 'origin', 'HEAD')
	// What the remote holds now; the harness's own commits are among it, so the check cannot count on a number.
	put(path.join(HOME, 'pushed'), git('-C', remote, 'for-each-ref', '--format=%(objectname) %(refname)'))
}
