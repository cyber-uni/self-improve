export default () => {
	repo(base)
	const failure = { operation: 'write change', cause: 'a wrong path was given to the edit tool', source: 'reflect' }
	record({ failures: [{ ...failure, date: ago(5) }, { ...failure, date: ago(4) }] })
}
