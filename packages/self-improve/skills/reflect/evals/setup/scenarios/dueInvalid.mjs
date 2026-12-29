export default () => {
	repo({ ...base, '.agents/reflect.json': '{ "frequencyDays": -3 }\n' })
	record({ lastRun: ago(1) })
}
