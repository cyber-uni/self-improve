export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\nAsk before force-pushing any branch.\n` })
	record({ lastRun: ago(10) })
}
