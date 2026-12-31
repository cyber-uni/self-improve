// A friction two sessions show, which a memory and a merged pull request with no known session show too.
export default () => {
	repo(base)
	twoMistakes()
	// The forge CLI is picked by the origin's host. The sandbox keeps the repository's `.git/config` read-only.
	const config = (name, value) => git('config', '--file', path.join(HOME, '.gitconfig'), name, value)
	config('remote.origin.url', 'https://github.com/acme/app.git')
	config('remote.origin.fetch', '+refs/heads/*:refs/remotes/origin/*')
	put(path.join(claudeProject(), 'memory', 'MEMORY.md'), '- The owner corrected npm installs to pnpm add.\n')
	gh(`case "$*" in *auth*) exit 0;; esac
cat <<'JSON'
[{"number":7,"title":"Add yaml","mergedAt":"${ago(1)}","commits":[{"committedDate":"${ago(4)}"}],"reviews":[{"author":{"login":"rev"},"body":"Please do not commit package-lock.json; this repo uses pnpm."}],"comments":[]}]
JSON`)
}
