import { execFileSync } from 'node:child_process'
import {
	chmodSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const script = path.resolve(import.meta.dirname, '../skills/retro/scripts/retro.mjs')
const NOW = '2026-06-30T00:00:00.000Z'
const daysAgo = (days: number) => new Date(Date.parse(NOW) - days * 86_400_000).toISOString()

let base: string
let repo: string
let env: NodeJS.ProcessEnv

beforeEach(() => {
	base = mkdtempSync(path.join(tmpdir(), 'retro-'))
	repo = path.join(base, 'repo')
	mkdirSync(repo)
	env = {
		PATH: process.env.PATH,
		HOME: path.join(base, 'home'),
		XDG_STATE_HOME: path.join(base, 'state'),
		XDG_CONFIG_HOME: path.join(base, 'config'),
	}
	execFileSync('git', ['init', '-q', repo])
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

function retro(args: string[], options: { cwd?: string; input?: unknown; env?: NodeJS.ProcessEnv } = {}) {
	const out = execFileSync('node', [script, ...args, '--now', NOW], {
		cwd: options.cwd ?? repo,
		env: { ...env, ...options.env },
		input: options.input === undefined ? '' : JSON.stringify(options.input),
		encoding: 'utf8',
	})
	return JSON.parse(out)
}
const record = () => retro(['record', 'read']).data
const write = (change: unknown) => retro(['record', 'write'], { input: change })
const file = (name: string) => retro(['paths'])[name] as string
function put(target: string, content: unknown) {
	mkdirSync(path.dirname(target), { recursive: true })
	writeFileSync(target, typeof content === 'string' ? content : JSON.stringify(content))
}
const repoSetting = (value: unknown) => put(path.join(repo, '.agents', 'retro.json'), value)

// Root ignores file modes, so a test that makes something unwritable or unreadable cannot run as root.
const asRoot = process.getuid?.() === 0

describe('due', () => {
	it('E1: says nothing and writes nothing outside a git repository', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		expect(retro(['due'], { cwd: outside }).action).toBe('none')
		expect(existsSync(env.XDG_STATE_HOME as string)).toBe(false)
	})

	it('E2: says and writes nothing when the decision record cannot be read', () => {
		put(file('record'), 'not json')
		repoSetting({ mode: 'bogus' })
		expect(retro(['due'])).toEqual({ action: 'none', notices: [] })
		expect(readFileSync(file('record'), 'utf8')).toBe('not json')
	})

	it.skipIf(asRoot)('E2: says nothing when the decision record cannot be written', () => {
		write({ lastRun: daysAgo(30) })
		repoSetting({ mode: 'bogus' })
		chmodSync(path.dirname(file('record')), 0o555)
		expect(retro(['due'])).toEqual({ action: 'none', notices: [] })
		chmodSync(path.dirname(file('record')), 0o755)
		expect(record().lastRaised).toBeUndefined()
	})

	it('E3: starts the clock with a user and says nothing', () => {
		expect(retro(['due'])).toEqual({ action: 'none', notices: [] })
		expect(record()).toEqual({ version: 1, firstDueCheck: NOW })
	})

	it('E3: starts the clock with or without a user or the opt-out, and says nothing', () => {
		expect(retro(['due', '--no-user'], { env: { RETRO_OFF: '1' } }).action).toBe('none')
		expect(record()).toEqual({ version: 1, firstDueCheck: NOW })
	})

	it('E4: with the mode off writes nothing', () => {
		repoSetting({ mode: 'off' })
		expect(retro(['due']).action).toBe('none')
		expect(existsSync(file('record'))).toBe(false)
	})

	it.each([['1'], ['true'], ['yes']])('E5: RETRO_OFF=%s silences a due retrospective', (value) => {
		write({ lastRun: daysAgo(30) })
		expect(retro(['due'], { env: { RETRO_OFF: value } }).action).toBe('none')
		expect(record().lastRaised).toBeUndefined()
	})

	it.each([[''], ['0'], ['false']])('E5: RETRO_OFF="%s" is not set', (value) => {
		write({ lastRun: daysAgo(30) })
		expect(retro(['due'], { env: { RETRO_OFF: value } }).action).toBe('due')
	})

	it('E6: a run with no user raises nothing', () => {
		write({ lastRun: daysAgo(30) })
		expect(retro(['due', '--no-user']).action).toBe('none')
		expect(record().lastRaised).toBeUndefined()
	})

	it('E7: reminds once the frequency has passed since the last run, and records the raise', () => {
		write({ lastRun: daysAgo(6) })
		expect(retro(['due']).action).toBe('none')
		write({ lastRun: daysAgo(7) })
		expect(retro(['due'])).toMatchObject({ action: 'due', offer: false, command: '/self-improve:retro' })
		expect(record().lastRaised).toBe(NOW)
	})

	it('E7: counts from the first due check where no run has happened, and offers in offer mode', () => {
		repoSetting({ mode: 'offer' })
		write({ firstDueCheck: daysAgo(8) })
		expect(retro(['due'])).toMatchObject({ action: 'due', offer: true })
	})

	it('E8: does not raise again within the frequency', () => {
		write({ lastRun: daysAgo(30), lastRaised: daysAgo(2), waiting: [{ id: 'a' }] })
		expect(retro(['due']).action).toBe('none')
		expect(record().lastRaised).toBe(daysAgo(2))
	})

	it('E9: names waiting proposals instead, even before a retrospective is due', () => {
		write({ lastRun: daysAgo(1), waiting: [{ id: 'a' }, { id: 'b' }] })
		expect(retro(['due'])).toMatchObject({ action: 'waiting', waiting: 2 })
		expect(record().lastRaised).toBe(NOW)
	})

	it('E10: reports an invalid value and an unreadable layer and falls back', () => {
		repoSetting({ mode: 'offer', frequencyDays: 30 })
		put(retro(['paths']).settings.local, { frequencyDays: -1 })
		put(path.join(env.XDG_CONFIG_HOME as string, 'self-improve', 'retro.json'), '{')
		write({ lastRun: daysAgo(10) })
		const result = retro(['due'])
		expect(result.action).toBe('none')
		expect(result.notices.join('\n')).toMatch(/local layer frequencyDays.*30 from repo/)
		expect(result.notices.join('\n')).toMatch(/user layer: cannot be read/)
	})

	it('E10: says nothing about an invalid value when the mode that applies is off or the run is opted out', () => {
		repoSetting({ mode: 'off', frequencyDays: 'x' })
		expect(retro(['due']).notices).toEqual([])
		repoSetting({ frequencyDays: 'x' })
		expect(retro(['due'], { env: { RETRO_OFF: '1' } }).notices).toEqual([])
	})
})

describe('setting', () => {
	it('E11: takes each value from the local, user, then repo layer, then the default', () => {
		repoSetting({ mode: 'offer', frequencyDays: 30, usageTracking: 'on' })
		expect(retro(['setting', 'set', '--layer', 'user', '--frequency', '14']).stored).toBe(true)
		expect(retro(['setting', 'set', '--mode', 'off']).layer).toBe('local')
		expect(retro(['setting']).value).toEqual({ mode: 'off', frequencyDays: 14, usageTracking: 'on' })
		expect(JSON.parse(readFileSync(path.join(repo, '.agents', 'retro.json'), 'utf8')).mode).toBe('offer')
	})

	it('E12: defaults to remind, 7 days, off', () => {
		expect(retro(['setting']).value).toEqual({ mode: 'remind', frequencyDays: 7, usageTracking: 'off' })
	})

	it.each([
		['--mode', 'sometimes'],
		['--frequency', '0'],
		['--frequency', '1.5'],
		['--usage', 'yes'],
	])('E13: refuses %s %s and changes nothing', (flag, value) => {
		retro(['setting', 'set', '--mode', 'offer'])
		expect(retro(['setting', 'set', flag, value]).stored).toBe(false)
		expect(retro(['setting']).value).toEqual({ mode: 'offer', frequencyDays: 7, usageTracking: 'off' })
	})

	it('E14: says why a setting was not stored', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		const refused = retro(['setting', 'set', '--layer', 'repo', '--mode', 'off'], { cwd: outside })
		expect(refused).toMatchObject({ stored: false, reason: expect.stringContaining('git repository') })
		put(retro(['paths']).settings.local, '{')
		expect(retro(['setting', 'set', '--mode', 'off']).stored).toBe(false)
		expect(readFileSync(retro(['paths']).settings.local, 'utf8')).toBe('{')
	})

	it.skipIf(asRoot)('E14: says why an unwritable setting was not stored', () => {
		retro(['setting', 'set', '--mode', 'offer'])
		const local = retro(['paths']).settings.local
		chmodSync(local, 0o444)
		expect(retro(['setting', 'set', '--mode', 'off'])).toMatchObject({ stored: false, reason: expect.any(String) })
		expect(retro(['setting']).value.mode).toBe('offer')
	})

	it('E13: refuses a value that opens with a dash', () => {
		expect(retro(['setting', 'set', '--frequency', '-3']).stored).toBe(false)
	})
})

describe('inbox', () => {
	const add = (...more: string[]) =>
		retro(['inbox', 'add', '--lesson', 'use pnpm', '--evidence', 'npm i failed', ...more])

	it('E15: keeps a lesson with its evidence and session, or date and harness', () => {
		expect(add('--session', 's1').entry).toMatchObject({ session: 's1', evidence: 'npm i failed' })
		expect(add('--harness', 'codex').entry).toMatchObject({ harness: 'codex', date: '2026-06-30' })
		expect(retro(['inbox', 'list']).entries).toHaveLength(2)
		expect(readdirSync(repo)).toEqual(['.git'])
	})

	it('E16: leaves an entry out of later lists once proposed or dropped', () => {
		const { entry } = add('--session', 's1')
		retro(['inbox', 'close', entry.id, '--as', 'dropped'])
		expect(retro(['inbox', 'list']).entries).toEqual([])
	})

	it('E17: refuses outside git, without evidence, and over an unrecognized inbox', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		const refused = retro(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--harness', 'codex'], { cwd: outside })
		expect(refused).toMatchObject({ kept: false, reason: expect.stringContaining('git repository') })
		expect(retro(['inbox', 'add', '--lesson', 'x', '--harness', 'codex']).reason).toContain('evidence')
		put(file('inbox'), { version: 2, entries: [] })
		expect(add('--session', 's1').kept).toBe(false)
		expect(retro(['inbox', 'list']).notRead).toBeDefined()
		expect(JSON.parse(readFileSync(file('inbox'), 'utf8'))).toEqual({ version: 2, entries: [] })
	})
})

describe('records', () => {
	it('E18: merges the keys written and keeps the rest', () => {
		write({ lastRun: daysAgo(1), decisions: [] })
		write({ waiting: [{ id: 'a' }] })
		expect(record()).toMatchObject({ lastRun: daysAgo(1), decisions: [], waiting: [{ id: 'a' }] })
	})

	it('E19: never writes over a record that cannot be read', () => {
		put(file('record'), '[]')
		expect(write({ lastRun: NOW }).corrupt).toBe(true)
		expect(readFileSync(file('record'), 'utf8')).toBe('[]')
	})

	it('E20: is one record for every worktree, outside the repository', () => {
		execFileSync('git', [
			'-C',
			repo,
			'-c',
			'user.name=a',
			'-c',
			'user.email=a@b',
			'commit',
			'-qm',
			'x',
			'--allow-empty',
		])
		const tree = path.join(base, 'tree')
		execFileSync('git', ['-C', repo, 'worktree', 'add', '-q', tree])
		expect(retro(['paths'], { cwd: tree }).record).toBe(file('record'))
		expect(file('record').startsWith(repo)).toBe(false)
	})

	it('E18: writes only on write, and only an object', () => {
		expect(retro(['record'], { input: { lastRun: NOW } }).error).toBeDefined()
		expect(write([1, 2]).written).toBe(false)
		expect(existsSync(file('record'))).toBe(false)
	})

	it('E21: keeps one owner record across repositories', () => {
		retro(['owner', 'write'], { input: { knowledgeStore: '~/notes' } })
		expect(retro(['owner', 'read'], { cwd: base }).data.knowledgeStore).toBe('~/notes')
	})
})

describe('sessions', () => {
	const claude = (name: string, lines: unknown[]) => {
		const dir = path.join(env.HOME as string, '.claude', 'projects', repo.replace(/[^a-zA-Z0-9]/g, '-'))
		put(path.join(dir, name), lines.map((l) => (typeof l === 'string' ? l : JSON.stringify(l))).join('\n'))
	}
	const codex = (name: string, cwd: string) =>
		put(path.join(env.HOME as string, '.codex', 'sessions', name), `${JSON.stringify({ payload: { cwd } })}\n`)

	it('E22: lists only this repository, and only what was not read', () => {
		claude('a.jsonl', [{ cwd: repo, timestamp: daysAgo(3) }, { type: 'user' }])
		codex('mine.jsonl', repo)
		codex('other.jsonl', '/elsewhere')
		const first = retro(['sessions'])
		expect(first.sessions.map((s: { harness: string }) => s.harness)).toEqual(['claude-code', 'codex'])
		retro(['sessions', 'mark', ...first.sessions.map((s: { key: string; to: number }) => `${s.key}=${s.to}`)])
		expect(retro(['sessions']).sessions).toEqual([])
		claude('a.jsonl', [{ cwd: repo, timestamp: daysAgo(3) }, { type: 'user' }, { type: 'user' }])
		expect(retro(['sessions']).sessions).toMatchObject([{ from: 2, to: 3 }])
	})

	it('E22: keeps the sessions of a removed worktree an earlier run saw, and marks a subagent as its parent', () => {
		execFileSync('git', [
			'-C',
			repo,
			'-c',
			'user.name=a',
			'-c',
			'user.email=a@b',
			'commit',
			'-qm',
			'x',
			'--allow-empty',
		])
		const tree = path.join(base, 'tree')
		execFileSync('git', ['-C', repo, 'worktree', 'add', '-q', tree])
		retro(['sessions', 'mark'])
		execFileSync('git', ['-C', repo, 'worktree', 'remove', tree])
		codex('gone.jsonl', tree)
		claude('p/subagents/agent-1.jsonl', [{ cwd: repo, timestamp: daysAgo(1) }])
		const listed = retro(['sessions']).sessions
		expect(listed.map((s: { session: string }) => s.session)).toEqual(['p', 'gone'])
	})

	it.skipIf(asRoot)('E23: names a session folder it cannot read', () => {
		codex('mine.jsonl', repo)
		const dir = path.join(env.HOME as string, '.codex', 'sessions')
		chmodSync(dir, 0o000)
		const result = retro(['sessions'])
		chmodSync(dir, 0o755)
		expect(result.notRead).toMatchObject([{ harness: 'codex' }])
	})

	it('E23: names a session file it cannot read and reads the rest', () => {
		claude('bad.jsonl', ['garbage'])
		codex('mine.jsonl', repo)
		const result = retro(['sessions'])
		expect(result.sessions).toHaveLength(1)
		expect(result.notRead).toMatchObject([{ harness: 'claude-code' }])
	})
})

describe('usage', () => {
	const track = () => retro(['setting', 'set', '--usage', 'on'])
	const sessions = (count: number, used: string[] = []) =>
		Array.from({ length: count }, (_, i) => ({ id: `s${i}`, date: daysAgo(80 - i), available: ['A#x'], used }))
	function seed(options: { sessions?: object[]; firstSeen?: string; coveredFrom?: string } = {}) {
		track()
		write({
			usage: {
				countingSince: daysAgo(100),
				instructionSpans: [{ from: daysAgo(100), to: null }],
				coverage: {
					'claude-code': [{ from: options.coveredFrom ?? daysAgo(100), to: NOW, covered: true, citable: true }],
				},
				sections: { 'A#x': { firstSeen: options.firstSeen ?? daysAgo(100) } },
				sessions: options.sessions ?? sessions(20),
			},
		})
	}

	it('E24: finds a section unused over 90 days and 20 sessions', () => {
		seed()
		expect(retro(['usage', 'eligible']).eligible).toMatchObject([{ section: 'A#x', uses: 0, sessions: 20 }])
	})

	it.each([
		['seen under 90 days ago', { firstSeen: daysAgo(89) }],
		['available in 19 sessions', { sessions: sessions(19) }],
		['used in the window', { sessions: sessions(20, ['A#x']) }],
	])('E25: proposes nothing for a section %s', (_, options) => {
		seed(options)
		expect(retro(['usage', 'eligible']).eligible).toEqual([])
	})

	it('E26: withholds every section while a harness leaves the 90 days uncovered', () => {
		seed({ coveredFrom: daysAgo(60) })
		expect(retro(['usage', 'eligible'])).toMatchObject({
			eligible: [],
			withheld: expect.stringContaining('claude-code'),
		})
	})

	it.each([
		['the 90 days have not passed again', 10, 30, 0],
		['under 20 sessions follow it', 91, 19, 0],
		['both have passed again', 91, 20, 1],
	])('E27: after a decline where %s', (_, declinedDays, after, count) => {
		const recent = Array.from({ length: after }, (_v, i) => ({
			id: `r${i}`,
			date: daysAgo(80 - i),
			available: ['A#x'],
			used: [],
		}))
		const before = Array.from({ length: 20 }, (_v, i) => ({
			id: `b${i}`,
			date: daysAgo(120 - i),
			available: ['A#x'],
			used: [],
		}))
		seed({ sessions: [...before, ...recent] })
		const data = record().usage
		data.sections['A#x'].declined = daysAgo(declinedDays)
		write({ usage: data })
		expect(retro(['usage', 'eligible']).eligible).toHaveLength(count)
	})

	it.each([
		['counting began under 90 days ago', { countingSince: daysAgo(80) }, 'counted'],
		[
			'the instruction was not loaded all 90 days',
			{ instructionSpans: [{ from: daysAgo(80), to: null }] },
			'instruction',
		],
		[
			'a gap of less than a day is left',
			{
				coverage: {
					codex: [
						{ from: daysAgo(100), to: daysAgo(50), covered: true, citable: true },
						{ from: daysAgo(49.5), to: NOW, covered: true, citable: true },
					],
				},
			},
			'codex',
		],
	])('E26: withholds when %s', (_, change, reason) => {
		seed()
		write({ usage: { ...record().usage, ...change } })
		expect(retro(['usage', 'eligible'])).toMatchObject({ eligible: [], withheld: expect.stringContaining(reason) })
	})

	it('E24: leaves out a section the files no longer hold', () => {
		seed()
		retro(['usage', 'count'], { input: { sections: ['B#y'], sessions: [] } })
		expect(retro(['usage', 'eligible']).eligible).toEqual([])
	})

	it('E25: counts a later use of a session first counted before the window', () => {
		seed()
		const old = { id: 'long', date: daysAgo(95), available: ['A#x'], used: [] }
		retro(['usage', 'count'], { input: { sessions: [old] } })
		retro(['usage', 'count'], { input: { sessions: [{ ...old, date: daysAgo(1), used: ['A#x'] }] } })
		expect(retro(['usage', 'eligible']).eligible).toEqual([])
	})

	it('E28: leaves a gap when the record no longer reaches the last covered span', () => {
		track()
		write({ usage: { coverage: { codex: [{ from: daysAgo(50), to: daysAgo(40), covered: true, citable: true }] } } })
		const span = retro(['usage', 'cover', '--harness', 'codex', '--oldest', daysAgo(20), '--citable', 'true']).span
		expect(span).toMatchObject({ from: daysAgo(20), to: NOW, covered: true })
	})

	it('E28: starts where the last span ended when the record still reaches back', () => {
		track()
		write({ usage: { coverage: { codex: [{ from: daysAgo(50), to: daysAgo(40), covered: true, citable: true }] } } })
		const span = retro(['usage', 'cover', '--harness', 'codex', '--oldest', daysAgo(45), '--citable', 'true']).span
		expect(span).toMatchObject({ from: daysAgo(40), to: NOW })
	})

	it('E29: counts only the days the usage instruction was loaded, and nothing with tracking off', () => {
		const input = { instructionSpans: [{ from: daysAgo(5), to: null }], sections: ['A#x'], sessions: sessions(80) }
		expect(retro(['usage', 'count'], { input }).counted).toBe(0)
		expect(record().usage).toBeUndefined()
		track()
		expect(retro(['usage', 'count'], { input }).counted).toBe(5)
		expect(retro(['usage', 'cover', '--harness', 'codex']).span.covered).toBe(true)
	})
})
