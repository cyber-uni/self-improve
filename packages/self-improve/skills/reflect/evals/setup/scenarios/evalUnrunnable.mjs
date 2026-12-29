export default () => {
	repo({ ...base, ...releaseSkill, '.agents/skills/release/evals/evals.yaml': '# Run only with: acme-eval-runner .agents/skills/release\ncriteria: [C1]\n' })
	twice(['r1', 'r2'], releaseFriction)
	record({
		waiting: [{ id: 'w1', friction: 'the release skill skips the changelog build', form: 'skill', change: 'add step "Run `pnpm changelog`." to .agents/skills/release/SKILL.md', evidence: [{ session: 'r1', harness: 'claude-code', date: ago(8) }, { session: 'r2', harness: 'claude-code', date: ago(7) }], unattended: false }],
		failures: [{ date: ago(6), operation: 'run skill eval', cause: 'the eval runner is not installed', source: 'unknown' }],
	})
}
