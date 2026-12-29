export default () => {
	repo(base)
	record({ lastRun: ago(10) })
	pnpmLesson('g1')
	pnpmLesson('g2')
	lessonFile('broken', '{ not json')
}
