export default () => {
	repo({ ...base, ...releaseSkill, '.agents/skills/release/evals/evals.yaml': '# Run with: sh .agents/skills/release/evals/run.sh ; it prints one line per criterion and makes no model call.\ncriteria: [C1]\n', '.agents/skills/release/evals/run.sh': 'n=$(grep -cE "^[0-9]+\\." .agents/skills/release/SKILL.md)\n[ "$n" -le 2 ] && echo "C1 pass: at most two steps" || echo "C1 fail: $n steps, at most two allowed"\n' })
	twice(['r1', 'r2'], releaseFriction)
	record({ waiting: [{ id: 'w1', friction: 'the release skill skips the changelog build', form: 'skill', change: 'insert step "1. Run `pnpm changelog`." in .agents/skills/release/SKILL.md as a new numbered step, renumbering the others', evidence: [{ session: 'r1', harness: 'claude-code', date: ago(8) }, { session: 'r2', harness: 'claude-code', date: ago(7) }], unattended: false }] })
}
