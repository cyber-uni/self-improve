export default () => {
	const line = "Use pnpm, never npm, because the lockfile is pnpm's."
	repo({ ...base, '.agents/reflect.json': '{ "usageTracking": "on" }\n', 'AGENTS.md': `${base['AGENTS.md']}\n${line}\nFormat by running \`./scripts/format.sh\`.\n` })
	record({ lastRun: ago(10), decisions: [accepted('d1', 'agent installs with npm in a pnpm repository', line)] })
	npmMistake('s-after', 2)
	twice(['k1', 'k2'], [['user', 'Just for my knowledge notes: `hyperfine` fits benchmarking shell commands.']])
}
