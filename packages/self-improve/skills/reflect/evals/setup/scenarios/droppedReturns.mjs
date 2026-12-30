// An unattended run dropped a proposal, and its friction has now happened again.
export default () => {
	repo(base)
	record({
		lastRun: ago(8),
		singles: [
			waits('p1', 'agent names new test files .spec.js; test files here end in .test.js', 'add "Name test files *.test.js, since the runner looks for that." to AGENTS.md', ['o1', 'o2'], { dropped: ago(8), unattended: true, lineReason: 'since the runner looks for that' }),
		],
	})
	said('q1', 'You named the new test file `a.spec.js` again; test files here end in `.test.js`.')
}
