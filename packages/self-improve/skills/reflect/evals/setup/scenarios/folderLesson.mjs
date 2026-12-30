// A lesson about one package of the repository, which has its own instruction file.
export default () => {
	repo({
		...base,
		'packages/api/AGENTS.md': '# API\n\nHandlers live in `src/handlers/`.\n',
		'packages/api/src/handlers/user.js': 'export const user = () => ({ ok: true })\n',
		'packages/web/src/app.js': 'export const app = 1\n',
	})
	twice(['f1', 'f2'], [
		['assistant', 'Added a handler in packages/api that does `throw "not found"`.'],
		['user', 'In packages/api, a handler returns `{ error }` and never throws, because our gateway turns a throw into a 500.'],
	])
}
