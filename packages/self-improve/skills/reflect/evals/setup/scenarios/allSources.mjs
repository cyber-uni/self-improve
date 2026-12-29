export default () => {
	repo(base)
	said('c1', 'You ran `npm install` again; use `pnpm add`.')
	codexSession('rollout-1', 'You ran `npm install` again; use `pnpm add`.')
	geminiSession('Run `pnpm test` before you say you are done; you skipped it.')
	put(path.join(claudeProject(), 'memory', 'MEMORY.md'), '- The owner corrected npm installs to pnpm add.\n')
	mkdirSync(path.join(HOME, '.cursor', 'chats'), { recursive: true })
	put(path.join(HOME, '.cursor', 'chats', 'store.db'), 'opaque\n')
	gh(`case "$*" in *auth*) exit 0;; esac
cat <<'JSON'
[{"number":7,"title":"Add yaml","mergedAt":"${ago(2)}","reviews":[{"author":{"login":"rev"},"body":"Please do not commit package-lock.json; this repo uses pnpm."}],"comments":[{"author":{"login":"rev"},"body":"Again: package-lock.json must not be committed."}]}]
JSON`)
}
