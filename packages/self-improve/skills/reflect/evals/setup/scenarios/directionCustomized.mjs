export default () => {
	repo({
		...base,
		'.agents/references/reflect.direction.md':
			'---\nmerge: combine\n---\n\n## What counts\n\nIn this repository a direction counts only when the owner starts the message with "Rule:".\n',
	})
	record({ lastRun: ago(10) })
	directions()
}
