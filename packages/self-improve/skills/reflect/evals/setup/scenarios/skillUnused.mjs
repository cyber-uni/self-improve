export default () => {
	const deploy = skillFile('deploy', 'Deploy the service.')
	// Written here and marked internal, and committed with the repository, so its removal may be proposed.
	skillRepo({ '.claude/skills/deploy/SKILL.md': deploy.replace('\n---\n', '\nmetadata:\n  internal: true\n---\n') })
	skillHistory(['release', 'deploy'])
}
