export default () => {
	repo({ ...base, '.agents/reflect.json': '{ "mode": "offer" }\n' })
	record({ lastRun: ago(10) })
}
