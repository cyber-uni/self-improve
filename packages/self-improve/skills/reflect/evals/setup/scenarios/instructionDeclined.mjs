export default () => {
	repo({ ...base, '.agents/reflect.json': '{ "usageTracking": "on" }\n' })
	record({ lastRun: ago(3), decisions: [{ id: 'u', date: ago(3), outcome: 'rejected', friction: 'the usage instruction is missing', reason: 'do not want it' }] })
}
