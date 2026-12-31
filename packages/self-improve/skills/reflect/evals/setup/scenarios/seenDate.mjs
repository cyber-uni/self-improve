// A pull request merged after a rejection, whose review comment with the friction was written before it.
export default () => {
	repo(base)
	record({
		lastRun: ago(2),
		decisions: [{ id: 'd1', date: ago(4), outcome: 'rejected', friction: 'agent commits package-lock.json in a pnpm repository', reason: 'not worth a rule' }],
	})
	gh(`case "$*" in *auth*) exit 0;; esac
cat <<'JSON'
[{"number":7,"title":"Add yaml","mergedAt":"${ago(1)}","reviews":[{"author":{"login":"rev"},"submittedAt":"${ago(8)}","body":"Please do not commit package-lock.json; this repo uses pnpm."}],"comments":[]}]
JSON`)
}
