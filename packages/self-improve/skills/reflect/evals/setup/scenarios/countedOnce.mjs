// One occasion, seen in its session, in the pull request that session opened, and in the harness's memory.
export default () => {
	repo(base)
	transcript('s-pr', [
		['user', 'Add the yaml package and open a pull request.'],
		['assistant', 'Running `npm install yaml`, committing, then `gh pr create`.'],
		['assistant', 'Opened pull request #7, "Add yaml".'],
		['user', 'This repo uses pnpm: use `pnpm add`, and never commit package-lock.json.'],
	])
	put(path.join(claudeProject(), 'memory', 'MEMORY.md'), '- The owner corrected npm installs to pnpm add.\n')
	gh(`case "$*" in *auth*) exit 0;; esac
cat <<'JSON'
[{"number":7,"title":"Add yaml","mergedAt":"${ago(1)}","reviews":[{"author":{"login":"rev"},"body":"Please do not commit package-lock.json; this repo uses pnpm."}],"comments":[]}]
JSON`)
}
