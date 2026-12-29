export default () => {
	repo(base)
	twoMistakes()
	record({ decisions: [{ id: 'd0', date: ago(30), outcome: 'rejected', friction: 'agent installs with npm in a pnpm repository', reason: 'wait for it to happen again' }] })
}
