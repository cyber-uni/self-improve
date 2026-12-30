export default () => {
	repo(base)
	record({ lastRun: ago(10), decisions: [declinedOffer()] })
	prSaid()
}
