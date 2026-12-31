// The owner's own user-tier settings live in a git repository at the home folder, as dotfiles do.
export default () => {
	repo({ ...base, ...releaseSkill, '.agents/skills/release/SKILL.md': '---\nname: release\ndescription: Cut a release.\nmetadata:\n  references: release.policy\n---\n\n1. Load `release.policy` with the `reference` skill and follow it.\n2. Push.\n' })
	put(path.join(HOME, '.agents', 'references', 'release.policy.md'), '# Release policy\n\nTag every release.\n')
	git('-C', HOME, 'init', '-q')
	git('-C', HOME, 'add', '.agents/references/release.policy.md')
	git('-C', HOME, 'commit', '-qm', 'dotfiles')
	twice(['w1', 'w2'], [['user', '/release'], ['assistant', 'Running the release skill.'], ['user', 'This is my own habit, in every repository I work in: tag releases from the `stable` branch.']])
}
