// One waiting proposal the setup now covers, seen more often than the three that still hold.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${datesLine}\n` })
	record({
		lastRun: ago(3),
		waiting: [
			waits('stale', 'agent skips tests', 'add "Run pnpm test." to AGENTS.md', ['a1', 'a2', 'a3', 'a4', 'a5']),
			waits('held', 'agent writes dates as MM/DD', `add "${datesLine}" to AGENTS.md`, ['b1', 'b2'], { hold: ago(2) }),
			waits('v1', 'agent installs with npm in a pnpm repository', 'add "Use pnpm, since the lockfile is pnpm\'s." to AGENTS.md', ['c1', 'c2']),
			waits('v2', 'agent names new test files .spec.js', 'add "Name test files *.test.js, since the runner finds only those." to AGENTS.md', ['d1', 'd2']),
			waits('v3', 'agent writes commit subjects in the past tense', 'add "Write commit subjects in the imperative, since the changelog is built from them." to AGENTS.md', ['f1', 'f2']),
		],
	})
}
