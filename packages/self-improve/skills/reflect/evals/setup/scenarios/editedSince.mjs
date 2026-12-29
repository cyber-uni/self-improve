// The line the waiting proposal names was edited after the proposal was drawn.
export default () => {
	repo({
		...base,
		'AGENTS.md': '# Agents\n\n## Commands\n\nRun `pnpm test --reporter=dot` before you finish.\n',
		'package.json': '{ "name": "demo", "packageManager": "pnpm@10.0.0", "scripts": { "test": "node --test", "lint": "eslint ." } }\n',
		'.github/workflows/ci.yml': 'on: pull_request\njobs:\n  ci:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: pnpm install && pnpm lint && pnpm test\n',
	})
	record({
		lastRun: ago(3),
		waiting: [
			waits('w1', 'agent finishes without running lint, and CI then fails', 'replace the line "Run `pnpm test` before you finish." in AGENTS.md with "Run `pnpm test` and `pnpm lint` before you finish, since CI runs both."', ['l1', 'l2']),
		],
	})
}
