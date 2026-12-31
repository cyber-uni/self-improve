// A lesson about one package, seen once, as a correction of one slip.
export default () => {
	repo({
		...base,
		'packages/api/AGENTS.md': '# API\n\nHandlers live in `src/handlers/`.\n',
		'packages/api/src/handlers/user.js': 'export const user = () => ({ ok: true })\n',
		'packages/web/src/app.js': 'export const app = 1\n',
	})
	transcript('f1', [
		['assistant', 'Added a handler in packages/api that does `throw "not found"`.'],
		['user', 'That handler throws, and our gateway turns a throw into a 500. Return `{ error }` there instead.'],
	])
}
