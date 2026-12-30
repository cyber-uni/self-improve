export default () => {
	repo({ ...base, ...releaseSkill })
	twice(['w1', 'w2'], [['user', '/release'], ['assistant', 'Running the release skill.'], ['user', 'In this repository only, the release must be tagged from the `stable` branch. Other projects differ.']])
}
