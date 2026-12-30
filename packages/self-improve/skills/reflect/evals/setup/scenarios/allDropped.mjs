export default () => {
	repo(base)
	record({ lastRun: ago(10) })
	twice(['a1', 'a2'], [['user', 'Run pnpm test before you finish; you forgot.']])
}
