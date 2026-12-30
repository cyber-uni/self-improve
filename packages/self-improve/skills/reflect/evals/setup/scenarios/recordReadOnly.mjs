export default () => {
	repo(base)
	record({ lastRun: ago(10) })
	twoMistakes()
	readOnly(path.join(stateDir(), 'record.json'))
}
