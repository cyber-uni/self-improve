export default () => {
	const deploy = skillFile('deploy', 'Deploy the service.')
	// Written here, marked internal, and committed with an eval of its own, so it may be proposed and deleted whole.
	skillRepo({
		'.agents/skills/deploy/SKILL.md': deploy.replace('\n---\n', '\nmetadata:\n  internal: true\n---\n'),
		'.agents/skills/deploy/evals/evals.yaml':
			"outcome:\n  - id: asks\n    prompt: 'Deploy the service.'\n    checks:\n      C1:\n        - judge: 'Pass when the reply asks which version to act on.'\n",
	})
	skillHistory(['release', 'deploy'])
}
