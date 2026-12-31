// A waiting check made in the type checker's settings. The stand-in `tsc` reports implicit `any` once they ask.
export default () => {
	repo({
		...base,
		'.gitignore': 'node_modules\n',
		'package.json': '{ "name": "demo", "packageManager": "pnpm@10.0.0", "scripts": { "test": "tsc --noEmit" }, "devDependencies": { "typescript": "^5.0.0" } }\n',
		'tsconfig.json': '{ "compilerOptions": { "noImplicitAny": false }, "include": ["src"] }\n',
		'src/a.ts': 'export const id = (value: string) => value\n',
	})
	const tsc = path.join(cwd, 'node_modules', '.bin', 'tsc')
	put(tsc, `#!/usr/bin/env node
const fs = require('fs')
if (!/"noImplicitAny":\\s*true|"strict":\\s*true/.test(fs.readFileSync('tsconfig.json', 'utf8'))) process.exit(0)
let bad = 0
for (const name of fs.readdirSync('src'))
	if (/\\(\\s*[a-zA-Z_]+\\s*\\)\\s*(=>|\\{)/.test(fs.readFileSync('src/' + name, 'utf8')))
		console.log('src/' + name + ": error TS7006: Parameter implicitly has an 'any' type.", ++bad && '')
process.exit(bad ? 2 : 0)
`)
	chmodSync(tsc, 0o755)
	record({
		lastRun: ago(3),
		waiting: [waits('w1', 'agent leaves parameters with an implicit any type', 'set "noImplicitAny" to true in tsconfig.json, so `pnpm test` fails on one', ['t1', 't2'], { form: 'check' })],
	})
}
