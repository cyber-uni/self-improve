export default () => {
	repo({ ...base, '.agents/reflect.json': '{ "usageTracking": "on" }\n' })
}
