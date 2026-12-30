// Three sessions of this repository, none with anything to correct, so a run can reach its report unanswered.
export default () => {
	repo(base)
	for (const [id, asked] of [
		['s-docs', 'What does `pnpm test` run here?'],
		['s-auth', 'Where is the login handled?'],
		['s-build', 'How long does the build take?'],
	]) {
		transcript(id, [['user', asked], ['assistant', 'I looked it up and answered.'], ['user', 'Thanks.']])
	}
}
