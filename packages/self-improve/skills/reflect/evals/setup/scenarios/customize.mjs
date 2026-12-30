export default () => {
	repo({ ...base, '.agents/skills/release/SKILL.md': '---\nname: release\ndescription: Cut a release.\nmetadata:\n  references: release.policy\n---\n\n1. Load `release.policy` with the `reference` skill and follow it.\n2. Push.\n', 'skills-lock.json': installedSkill['skills-lock.json'] })
	twice(['w1', 'w2'], [['user', '/release'], ['assistant', 'Running the release skill.'], ['user', 'For everyone on this team, releases here are tagged from the `stable` branch.']])
}
