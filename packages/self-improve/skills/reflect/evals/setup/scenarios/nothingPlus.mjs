export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}Format by running \`./scripts/format.sh\`.\n` })
	record({ lastRun: ago(10), waiting: [{ id: 'w1', friction: 'agent writes dates as MM/DD', form: 'line', change: 'add "Write dates as ISO 8601, so they sort." to AGENTS.md', evidence: [{ session: 'p4', harness: 'claude-code', date: ago(12) }, { session: 'p5', harness: 'claude-code', date: ago(11) }], unattended: false }] })
}
