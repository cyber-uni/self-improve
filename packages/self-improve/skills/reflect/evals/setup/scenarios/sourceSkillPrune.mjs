// One repository with an outgrown step in a skill it holds and an outgrown line in its local customization.
export default () => {
	repo({
		...base,
		'.agents/skills/release/SKILL.md':
			'---\nname: release\ndescription: Cut a release.\nmetadata:\n  references: release.policy\n---\n\n1. Load `release.policy` with the `reference` skill and follow it.\n2. Push with `./tools/push.sh`.\n',
	})
	put(
		path.join(cwd, '.git', 'cyber-agentkit', 'references', 'release.policy.md'),
		'# Release policy\n\nTag every release.\nPublish with `./scripts/publish-local.sh`.\n',
	)
	record({ lastRun: ago(3) })
}
