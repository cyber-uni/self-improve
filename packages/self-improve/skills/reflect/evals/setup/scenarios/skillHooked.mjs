export default () => {
	skillRepo({ '.claude/settings.json': '{ "enabledPlugins": { "tidy@acme": true } }\n' })
	hookedPlugin()
	skillHistory(['release', 'tidy:sweep'])
}
