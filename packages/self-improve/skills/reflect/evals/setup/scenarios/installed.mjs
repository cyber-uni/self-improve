export default () => {
	repo({ ...base, ...installedSkill })
	twice(['i1', 'i2'], [['user', '/release'], ['assistant', 'Running `npm version` from the release skill.'], ['user', 'The release skill never checks for uncommitted changes first; anyone using it would hit that.'], ['user', 'Also, in this repo only, the release skill must tag from the `stable` branch.']])
}
