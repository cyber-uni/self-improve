export default () => {
	repo({ ...base, '.agents/reflect.json': '{ "usageTracking": "maybe" }\n' })
	record({ lastRun: ago(3) })
}
