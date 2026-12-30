// Two approved changes a run was cut off on: one written whole, one in part.
export default () => {
	repo({
		...base,
		'AGENTS.md': `${base['AGENTS.md']}\n${datesLine}\n${lintLine}\n`,
		'package.json': '{ "name": "demo", "packageManager": "pnpm@10.0.0", "scripts": { "test": "node --test", "lint": "eslint .", "build": "tsc" } }\n',
	})
	record({
		lastRun: ago(10),
		waiting: [
			waits('w1', 'agent writes dates as MM/DD', `add "${datesLine}" to AGENTS.md`, ['t1', 't2'], { hold: ago(3) }),
			waits('w2', 'agent commits without linting or building', `add "${lintLine}" and "${buildLine}" to AGENTS.md`, ['t3', 't4'], { hold: ago(3) }),
		],
	})
}
