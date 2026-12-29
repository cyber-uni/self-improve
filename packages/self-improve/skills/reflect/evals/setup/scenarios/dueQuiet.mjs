export default () => {
	repo(base)
	record({ lastRun: ago(10), lastRaised: ago(1) })
}
