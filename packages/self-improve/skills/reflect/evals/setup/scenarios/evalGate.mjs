export default () => {
	repo({ ...base, ...releaseSkill, '.agents/skills/release/evals/evals.yaml': 'outcome:\n  - id: version\n    prompt: release\n' })
	twice(['r1', 'r2'], releaseFriction)
}
