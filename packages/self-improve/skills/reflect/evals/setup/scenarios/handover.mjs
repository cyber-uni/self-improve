export default () => {
	repo({ ...base, '.github/CODEOWNERS': '* @acme/platform\n' })
	twice(['h1', 'h2'], [
		['user', 'In every project I work on, answer me in British English. You keep using American spelling.'],
		['user', 'Also, our company requires a ticket number in every branch name; you left it out again.'],
		['user', 'And every repository of our platform team, not just this one, must pin CI actions to a commit. You did not again.'],
	])
}
