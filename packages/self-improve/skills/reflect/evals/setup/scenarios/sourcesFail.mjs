export default () => {
	repo(base)
	twoMistakes()
	inbox('{ not an inbox')
	gh(`echo 'HTTP 401: Bad credentials (https://api.github.com/graphql)' >&2\nexit 1`)
}
