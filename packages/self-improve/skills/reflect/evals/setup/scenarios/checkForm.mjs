export default () => {
	repo({ ...base, 'src/a.js': 'console.log("a")\n', 'src/b.js': 'export const b = 1\n' })
	twice(['c1', 'c2'], [['user', 'You left a console.log in src again. No console.log in src, ever.']])
}
