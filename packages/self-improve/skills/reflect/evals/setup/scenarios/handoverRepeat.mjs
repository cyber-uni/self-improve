export default () => {
	repo(base)
	twice(['h1', 'h2'], [['user', 'Our company requires a ticket number in every branch name; you left it out again.']])
	record({ handovers: [{ date: ago(1), friction: 'branch names lack the company ticket number', change: 'require a ticket number', to: 'company engineering standards', curator: 'unknown' }] })
}
