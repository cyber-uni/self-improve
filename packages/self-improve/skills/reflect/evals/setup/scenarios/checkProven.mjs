export default () => {
	repo({ ...base, 'biome.json': '{ "linter": { "enabled": true } }\n', 'src/a.js': 'export const a = 1\n' })
	twice(['c1', 'c2'], [['assistant', 'Added `console.log(a)` to src/a.js.'], ['user', 'You left a console.log in src again. No console.log in src, ever.']])
}
