export default () => {
	repo(base)
	twoMistakes()
	owner({ version: 1, lessons: [] })
	readOnly(path.join(stateDir(), '..', 'owner.json'))
}
