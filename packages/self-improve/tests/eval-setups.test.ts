import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
// @ts-expect-error a plain script with no types
import { evalsFolder, setupScript, setupScripts, writtenScripts } from '../scripts/build-eval-setups.mjs'

const library = `const used = () => ({ ...helper })

const helper = { one: 1 }

const other = () => 2

const commit = () => {}
`

describe('eval setup scripts', () => {
	it('holds only the library parts its scenario uses', () => {
		const script = setupScript(library, 'export default () => used()\n')
		expect(script).toContain('const helper')
		expect(script).not.toContain('const other')
	})

	it('are up to date; run `pnpm evals:build`', () => {
		const scripts: Map<string, string> = setupScripts()
		expect(writtenScripts().sort()).toEqual([...scripts.keys()].sort())
		for (const [file, content] of scripts) expect(readFileSync(path.join(evalsFolder, file), 'utf8')).toBe(content)
	})
})
