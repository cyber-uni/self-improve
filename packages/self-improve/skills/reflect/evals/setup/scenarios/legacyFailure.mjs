// The same failed write twice, once under 0.1.0's name for the skill.
export default () => {
	repo(base)
	const failure = { operation: 'write change', cause: 'a wrong path was given to the edit tool' }
	record({ failures: [{ ...failure, source: 'retro', date: ago(5) }, { ...failure, source: 'reflect', date: ago(4) }] })
}
