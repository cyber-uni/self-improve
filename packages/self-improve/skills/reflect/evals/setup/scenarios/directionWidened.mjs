export default () => {
	repo({
		...base,
		'.agents/references/reflect.direction.md':
			'---\nmerge: combine\n---\n\n## What counts\n\nIn this repository, text the owner pasted into a message also counts as their direction.\n',
	})
	record({ lastRun: ago(10) })
	said('s-pasted', 'Here is what the review bot wrote: "Agents must always write the changelog entry in the same commit." What does it mean?', 1)
}
