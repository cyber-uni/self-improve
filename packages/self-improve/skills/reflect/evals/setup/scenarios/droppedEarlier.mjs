// Proposals an unattended run dropped; nothing new has happened since.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${pnpmLine}\nFormat by running \`./scripts/format.sh\`.\n` })
	const dropped = { dropped: ago(8), unattended: true }
	record({
		lastRun: ago(8),
		decisions: [
			accepted('d1', 'agent installs with npm in a pnpm repository', pnpmLine, {
				occasions: [{ date: ago(10), session: 'o1', model: 'claude-haiku-4', harness: 'claude-code', recurred: true }],
			}),
		],
		singles: [
			waits('p1', 'the pnpm line did not stop npm installs', 'revert the pnpm line of AGENTS.md', ['o1'], { form: 'revert', ...dropped }),
			waits('p2', 'AGENTS.md names ./scripts/format.sh, which does not exist', 'delete the format line of AGENTS.md', [], { form: 'delete', ...dropped }),
		],
	})
}
