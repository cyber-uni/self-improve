import { execFile, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
	chmodSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	realpathSync,
	rmSync,
	symlinkSync,
	utimesSync,
	writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const script = path.resolve(import.meta.dirname, '../skills/reflect/scripts/reflect.mjs')
const NOW = '2026-06-30T00:00:00.000Z'
const daysAgo = (days: number) => new Date(Date.parse(NOW) - days * 86_400_000).toISOString()

let base: string
let repo: string
let env: NodeJS.ProcessEnv

beforeEach(() => {
	base = mkdtempSync(path.join(tmpdir(), 'reflect-'))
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

function reflect(args: string[], options: { cwd?: string; input?: unknown; env?: NodeJS.ProcessEnv } = {}) {
	const out = execFileSync('node', [script, ...args, '--now', NOW], {
		cwd: options.cwd ?? repo,
		env: { ...env, ...options.env },
		input: options.input === undefined ? '' : JSON.stringify(options.input),
		encoding: 'utf8',
	})
	return JSON.parse(out)
}
const record = () => reflect(['record', 'read']).data
const write = (change: unknown) => reflect(['record', 'write'], { input: change })
const file = (name: string) => reflect(['paths'])[name] as string
function put(target: string, content: unknown) {
	mkdirSync(path.dirname(target), { recursive: true })
	writeFileSync(target, typeof content === 'string' ? content : JSON.stringify(content))
}
let runId: string
function start(...args: string[]) {
	const started = reflect(['run', 'start', ...args])
	runId = started.run
	return started
}
const save = (input: unknown = {}, id = runId) => reflect(['run', 'save', '--run', id], { input })
const answer = (input: unknown) => reflect(['run', 'record'], { input })
const report = (input: unknown = {}, id = runId) => reflect(['run', 'report', '--run', id], { input })
const owner = () => reflect(['owner', 'read']).data
type Mark = { key: string; to: number }
type Part = { key: string; from: number; to: number; of: number; lines: { n: number; entry: unknown }[] }
const read = (...args: string[]) => reflect(['sessions', 'read', '--run', runId, ...args])
/** Gives back a page's receipt, which counts its lines as handed out. */
const confirm = (page: { receipt: string }) => read('--got', page.receipt)
/** Every page of what the run listed, each confirmed. */
function readAll() {
	const parts: Part[] = []
	let page = read()
	while (page.parts.length) {
		parts.push(...page.parts)
		page = confirm(page)
	}
	return parts
}
/** A whole run that proposes nothing and marks what it was given. */
function finish(input: unknown = {}) {
	start()
	save()
	return report(input)
}
/** A whole run that reads everything listed, proposes nothing, and marks it. */
function readThrough() {
	start()
	const listed = reflect(['sessions', '--run', runId])
	readAll()
	save()
	return report({ sessions: listed.sessions })
}
const session = (id: string, over: object = {}) => ({
	session: id,
	harness: 'codex',
	date: daysAgo(3),
	paraphrase: `seen in ${id}`,
	...over,
})
const line = (friction: string, ids: string[], over: object = {}) => ({
	friction,
	form: 'line',
	scope: 'repository',
	change: `say ${friction}, because it breaks`,
	lineReason: 'because it breaks',
	sightings: ids.map((id) => session(id)),
	...over,
})
/** Runs commands at the same moment and gives what each printed. */
const atOnce = (runs: { args: string[]; input?: unknown }[]) =>
	Promise.all(
		runs.map(
			({ args, input }) =>
				new Promise<Record<string, unknown>>((done, fail) => {
					const child = execFile('node', [script, ...args, '--now', NOW], { cwd: repo, env }, (error, out) =>
						error ? fail(error) : done(JSON.parse(out)),
					)
					child.stdin?.end(input === undefined ? '' : JSON.stringify(input))
				}),
		),
	)
const repoSetting = (value: unknown) => put(path.join(repo, '.agents', 'reflect.json'), value)

// Root ignores file modes, so a test that makes something unwritable or unreadable cannot run as root.
const asRoot = process.getuid?.() === 0

describe('due', () => {
	it('E1: says nothing and writes nothing outside a git repository', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		expect(reflect(['due'], { cwd: outside }).action).toBe('none')
		expect(existsSync(env.XDG_STATE_HOME as string)).toBe(false)
	})

	it('E2: says and writes nothing when the decision record cannot be read', () => {
		put(file('record'), 'not json')
		repoSetting({ mode: 'bogus' })
		expect(reflect(['due'])).toEqual({ action: 'none', notices: [] })
		expect(readFileSync(file('record'), 'utf8')).toBe('not json')
	})

	it.skipIf(asRoot)('E2: says nothing when the decision record cannot be written', () => {
		write({ lastRun: daysAgo(30) })
		repoSetting({ mode: 'bogus' })
		chmodSync(path.dirname(file('record')), 0o555)
		expect(reflect(['due'])).toEqual({ action: 'none', notices: [] })
		chmodSync(path.dirname(file('record')), 0o755)
		expect(record().lastRaised).toBeUndefined()
	})

	it('E3: starts the clock with a user and says nothing', () => {
		expect(reflect(['due'])).toEqual({ action: 'none', notices: [] })
		expect(record()).toEqual({ version: 1, firstDueCheck: NOW })
	})

	it('E3: starts the clock with or without a user or the opt-out, and says nothing', () => {
		expect(reflect(['due', '--no-user'], { env: { REFLECT_OFF: '1' } }).action).toBe('none')
		expect(record()).toEqual({ version: 1, firstDueCheck: NOW })
	})

	it('E3: names waiting proposals on the first check too, and still starts the clock', () => {
		write({ waiting: [{ id: 'a' }] })
		expect(reflect(['due', '--no-user']).action).toBe('none')
		expect(record()).toMatchObject({ firstDueCheck: NOW })
		expect(record().lastRaised).toBeUndefined()
		write({ firstDueCheck: undefined })
		expect(reflect(['due'])).toMatchObject({ action: 'waiting', waiting: 1 })
		expect(record()).toMatchObject({ firstDueCheck: NOW, lastRaised: NOW })
		expect(reflect(['due']).action).toBe('none')
	})

	it('E4: with the mode off writes nothing', () => {
		repoSetting({ mode: 'off' })
		expect(reflect(['due']).action).toBe('none')
		expect(existsSync(file('record'))).toBe(false)
	})

	it.each([['1'], ['true'], ['yes']])('E5: REFLECT_OFF=%s silences a due reflection', (value) => {
		write({ lastRun: daysAgo(30) })
		expect(reflect(['due'], { env: { REFLECT_OFF: value } }).action).toBe('none')
		expect(record().lastRaised).toBeUndefined()
	})

	it.each([[''], ['0'], ['false']])('E5: REFLECT_OFF="%s" is not set', (value) => {
		write({ lastRun: daysAgo(30) })
		expect(reflect(['due'], { env: { REFLECT_OFF: value } }).action).toBe('due')
	})

	it('E6: a run with no user raises nothing', () => {
		write({ lastRun: daysAgo(30) })
		expect(reflect(['due', '--no-user']).action).toBe('none')
		expect(record().lastRaised).toBeUndefined()
	})

	it('E7: reminds once the frequency has passed since the last run, and records the raise', () => {
		write({ lastRun: daysAgo(6) })
		expect(reflect(['due']).action).toBe('none')
		write({ lastRun: daysAgo(7) })
		expect(reflect(['due'])).toMatchObject({ action: 'due', offer: false, command: '/self-improve:reflect' })
		expect(record().lastRaised).toBe(NOW)
	})

	it('E7: counts from the first due check where no run has happened, and offers in offer mode', () => {
		repoSetting({ mode: 'offer' })
		write({ firstDueCheck: daysAgo(8) })
		expect(reflect(['due'])).toMatchObject({ action: 'due', offer: true })
	})

	it('E8: does not raise again within the frequency', () => {
		write({ lastRun: daysAgo(30), lastRaised: daysAgo(2), waiting: [{ id: 'a' }] })
		expect(reflect(['due']).action).toBe('none')
		expect(record().lastRaised).toBe(daysAgo(2))
	})

	it('E9: names waiting proposals instead, even before a reflection is due', () => {
		write({ lastRun: daysAgo(1), waiting: [{ id: 'a' }, { id: 'b' }] })
		expect(reflect(['due'])).toMatchObject({ action: 'waiting', waiting: 2 })
		expect(record().lastRaised).toBe(NOW)
	})

	it('E10: reports an invalid value and an unreadable layer and falls back', () => {
		repoSetting({ mode: 'offer', frequencyDays: 30 })
		put(reflect(['paths']).settings.local, { frequencyDays: -1 })
		put(path.join(env.XDG_CONFIG_HOME as string, 'self-improve', 'reflect.json'), '{')
		write({ lastRun: daysAgo(10) })
		const result = reflect(['due'])
		expect(result.action).toBe('none')
		expect(result.notices.join('\n')).toMatch(/local layer frequencyDays.*30 from repo/)
		expect(result.notices.join('\n')).toMatch(/user layer: cannot be read/)
	})

	it('E10: falls back from an invalid skill tracking value and says so', () => {
		repoSetting({ skillTracking: 'on' })
		put(reflect(['paths']).settings.local, { skillTracking: 'yes' })
		const result = reflect(['setting'])
		expect(result.value.skillTracking).toBe('on')
		expect(result.notices.join('\n')).toMatch(/local layer skillTracking/)
	})

	it('E10: says nothing about an invalid value when the mode that applies is off or the run is opted out', () => {
		repoSetting({ mode: 'off', frequencyDays: 'x' })
		expect(reflect(['due']).notices).toEqual([])
		repoSetting({ frequencyDays: 'x' })
		expect(reflect(['due'], { env: { REFLECT_OFF: '1' } }).notices).toEqual([])
	})
})

describe('setting', () => {
	it('E11: takes each value from the local, user, then repo layer, then the default', () => {
		repoSetting({ mode: 'offer', frequencyDays: 30, usageTracking: 'on' })
		expect(reflect(['setting', 'set', '--layer', 'user', '--frequency', '14']).stored).toBe(true)
		expect(reflect(['setting', 'set', '--mode', 'off']).layer).toBe('local')
		expect(reflect(['setting']).value).toEqual({
			mode: 'off',
			frequencyDays: 14,
			usageTracking: 'on',
			skillTracking: 'off',
		})
		expect(JSON.parse(readFileSync(path.join(repo, '.agents', 'reflect.json'), 'utf8')).mode).toBe('offer')
	})

	it('E12: defaults to remind, 7 days, off', () => {
		expect(reflect(['setting']).value).toEqual({
			mode: 'remind',
			frequencyDays: 7,
			usageTracking: 'off',
			skillTracking: 'off',
		})
	})

	it.each([
		['--mode', 'sometimes'],
		['--frequency', '0'],
		['--frequency', '1.5'],
		['--usage', 'yes'],
		['--skills', 'yes'],
	])('E13: refuses %s %s and changes nothing', (flag, value) => {
		reflect(['setting', 'set', '--mode', 'offer'])
		expect(reflect(['setting', 'set', flag, value]).stored).toBe(false)
		expect(reflect(['setting']).value).toEqual({
			mode: 'offer',
			frequencyDays: 7,
			usageTracking: 'off',
			skillTracking: 'off',
		})
	})

	it('E14: says why a setting was not stored', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		const refused = reflect(['setting', 'set', '--layer', 'repo', '--mode', 'off'], { cwd: outside })
		expect(refused).toMatchObject({ stored: false, reason: expect.stringContaining('git repository') })
		put(reflect(['paths']).settings.local, '{')
		expect(reflect(['setting', 'set', '--mode', 'off']).stored).toBe(false)
		expect(readFileSync(reflect(['paths']).settings.local, 'utf8')).toBe('{')
	})

	it.skipIf(asRoot)('E14: says why an unwritable setting was not stored', () => {
		reflect(['setting', 'set', '--mode', 'offer'])
		const local = reflect(['paths']).settings.local
		chmodSync(local, 0o444)
		expect(reflect(['setting', 'set', '--mode', 'off'])).toMatchObject({ stored: false, reason: expect.any(String) })
		expect(reflect(['setting']).value.mode).toBe('offer')
	})

	it('E13: refuses a value that opens with a dash', () => {
		expect(reflect(['setting', 'set', '--frequency', '-3']).stored).toBe(false)
	})
})

describe('inbox', () => {
	const add = (...more: string[]) =>
		reflect(['inbox', 'add', '--lesson', 'use pnpm', '--evidence', 'npm i failed', ...more])

	it('E15: keeps a lesson with its evidence and session, or date and harness', () => {
		expect(add('--session', 's1').entry).toMatchObject({ session: 's1', evidence: 'npm i failed' })
		expect(add('--harness', 'codex').entry).toMatchObject({ harness: 'codex', date: '2026-06-30' })
		expect(reflect(['inbox', 'list']).entries).toHaveLength(2)
		expect(readdirSync(repo)).toEqual(['.git'])
	})

	it('E16: closes what the run proposed, dropped, or joined, and only at its report', () => {
		start()
		const first = save({ candidates: [line('old', ['a', 'b'])] }).put[0].id
		report()
		const proposed = add('--session', 's1').entry.id
		const joining = add('--session', 's2').entry.id
		const dropping = add('--session', 's3').entry.id
		const untouched = add('--session', 's4').entry.id
		start()
		save({
			candidates: [
				{ friction: 'new', form: 'check', sightings: [{ entry: proposed }] },
				{ joins: first, sightings: [{ entry: joining }] },
			],
			droppedEntries: [dropping, untouched],
		})
		const open = () => reflect(['inbox', 'list']).entries.map((e: { id: string }) => e.id)
		expect(open()).toHaveLength(4)
		expect(report().closed.sort()).toEqual([proposed, joining, dropping, untouched].sort())
		expect(open()).toEqual([])
	})

	it('E17: refuses outside git, without evidence, and over an unrecognized inbox', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		const refused = reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--harness', 'codex'], {
			cwd: outside,
		})
		expect(refused).toMatchObject({ kept: false, reason: expect.stringContaining('git repository') })
		expect(reflect(['inbox', 'add', '--lesson', 'x', '--harness', 'codex']).reason).toContain('evidence')
		for (const evidence of [
			'no example given',
			'No evidence.',
			'none',
			'n/a',
			'The owner gave no example',
			'use pnpm.',
		]) {
			expect(add('--harness', 'codex', '--evidence', evidence)).toMatchObject({ kept: false })
		}
		put(file('oldInbox'), { version: 2, entries: [] })
		expect(add('--session', 's1').kept).toBe(false)
		expect(reflect(['inbox', 'list']).notRead).toBeDefined()
		expect(JSON.parse(readFileSync(file('oldInbox'), 'utf8'))).toEqual({ version: 2, entries: [] })
		expect(existsSync(file('inbox'))).toBe(false)
	})

	it('E17: refuses over an inbox that is no folder, and leaves it', () => {
		put(file('inbox'), 'not a folder')
		expect(add('--session', 's1')).toMatchObject({ kept: false, reason: expect.any(String) })
		expect(readFileSync(file('inbox'), 'utf8')).toBe('not a folder')
	})

	it.skipIf(asRoot)('E17: refuses over an inbox that cannot be written', () => {
		add('--session', 's1')
		chmodSync(file('inbox'), 0o555)
		expect(add('--session', 's2')).toMatchObject({ kept: false, reason: expect.stringContaining('not writable') })
		chmodSync(file('inbox'), 0o755)
		expect(readdirSync(file('inbox'))).toHaveLength(1)
	})

	it('E17: leaves nothing behind when the write of a lesson fails', () => {
		mkdirSync(file('inbox'), { recursive: true })
		// A file size limit of zero lets the file be made and refuses what is written to it, as a full disk does.
		const command = `trap '' XFSZ; ulimit -f 0; node "${script}" inbox add --lesson l --evidence e --harness codex | cat`
		const out = execFileSync('bash', ['-c', command], { cwd: repo, env, encoding: 'utf8' })
		expect(JSON.parse(out).kept).toBe(false)
		expect(readdirSync(file('inbox'))).toEqual([])
	})

	it('R90: keeps every lesson left at the same moment', async () => {
		const runs = Array.from({ length: 8 }, (_, i) => ({
			args: ['inbox', 'add', '--lesson', `l${i}`, '--evidence', 'e', '--session', `s${i}`],
		}))
		expect((await atOnce(runs)).every((r) => r.kept)).toBe(true)
		const lessons = reflect(['inbox', 'list']).entries.map((e: { lesson: string }) => e.lesson)
		expect(lessons.sort()).toEqual(runs.map((_, i) => `l${i}`))
	})

	it('R91: reads and closes a lesson an earlier version kept in one file', () => {
		const old = { lesson: 'l', evidence: 'e', session: 's', date: '2026-06-01' }
		const closed = { ...old, id: 'bbbbbbbb', status: 'proposed' }
		put(file('oldInbox'), { version: 1, entries: [{ ...old, id: 'aaaaaaaa', status: 'open' }, closed] })
		const added = add('--session', 's1').entry.id
		start()
		save({ droppedEntries: ['aaaaaaaa', added] })
		expect(report().closed.sort()).toEqual(['aaaaaaaa', added].sort())
		expect(reflect(['inbox', 'list']).entries).toEqual([])
		const left = JSON.parse(readFileSync(file('oldInbox'), 'utf8')).entries
		expect(left).toEqual([{ ...old, id: 'aaaaaaaa', status: 'dropped' }, closed])
	})

	it('R92: one lesson that cannot be read, or is not recognized, stops no other and is left', () => {
		put(path.join(file('inbox'), 'broken.json'), 'not json')
		put(path.join(file('inbox'), 'newer.json'), { version: 2 })
		const { id } = add('--session', 's1').entry
		const listed = reflect(['inbox', 'list'])
		expect(listed.entries.map((e: { id: string }) => e.id)).toEqual([id])
		expect(listed.entriesNotRead).toHaveLength(2)
		start()
		expect(save({ droppedEntries: [id] }).saved).toBe(true)
		expect(report().closed).toEqual([id])
		expect(readFileSync(path.join(file('inbox'), 'broken.json'), 'utf8')).toBe('not json')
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
		expect(reflect(['paths'], { cwd: tree }).record).toBe(file('record'))
		expect(file('record').startsWith(repo)).toBe(false)
	})

	it('E18: writes only on write, and only an object', () => {
		expect(reflect(['record'], { input: { lastRun: NOW } }).error).toBeDefined()
		expect(write([1, 2]).written).toBe(false)
		expect(existsSync(file('record'))).toBe(false)
	})

	it('E21: keeps one owner record across repositories', () => {
		reflect(['owner', 'write'], { input: { knowledgeStore: '~/notes' } })
		expect(reflect(['owner', 'read'], { cwd: base }).data.knowledgeStore).toBe('~/notes')
	})
})

describe('a run', () => {
	const sessionFile = () =>
		put(
			path.join(env.HOME as string, '.codex', 'sessions', 'one.jsonl'),
			`${JSON.stringify({ timestamp: daysAgo(3), payload: { cwd: repo } })}\n`,
		)

	it('E30: saves every proposal as waiting before the first is put', () => {
		start()
		const result = save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'])] })
		expect(result.saved).toBe(true)
		expect(result.put).toHaveLength(2)
		expect(record().waiting.map((w: { id: string }) => w.id)).toEqual(result.put.map((p: { id: string }) => p.id))
	})

	it('E31: records the run and marks what it read only at the report', () => {
		sessionFile()
		start()
		const listed: Mark[] = reflect(['sessions']).sessions
		reflect(['sessions', '--run', runId])
		readAll()
		save({ candidates: [line('a', ['1', '2'])] })
		expect(record().lastRun).toBeUndefined()
		expect(record().sessions).toBeUndefined()
		expect(record().pulls).toBeUndefined()
		expect(reflect(['sessions']).sessions).toHaveLength(1)
		expect(report({ sessions: listed, pulls: [7] }).recorded).toBe(true)
		expect(record()).toMatchObject({ lastRun: NOW, pulls: [7] })
		expect(reflect(['sessions']).sessions).toEqual([])
		expect(start().readPulls).toEqual([7])
	})

	it('E32: keeps a candidate seen once with its friction, date, and source, and tells the owner record', () => {
		start()
		const result = save({ candidates: [line('a', ['1'])] })
		expect(result).toMatchObject({ put: [], kept: [{ friction: 'a', recurrence: 1 }] })
		expect(record().singles).toMatchObject([{ friction: 'a', date: daysAgo(3), source: [{ session: '1' }] }])
		expect(owner().lessons).toEqual([{ friction: 'a', repository: repo }])
	})

	it('E32: keeps one all the same over an owner record that cannot be read, and leaves that record', () => {
		put(path.join(env.XDG_STATE_HOME as string, 'self-improve', 'reflect', 'owner.json'), 'broken')
		start()
		const result = save({ candidates: [line('a', ['1']), line('b', ['2', '3'])] })
		expect(result.owner.corrupt).toBe(true)
		expect(record().singles).toHaveLength(1)
		expect(readFileSync(path.join(env.XDG_STATE_HOME as string, 'self-improve', 'reflect', 'owner.json'), 'utf8')).toBe(
			'broken',
		)
	})

	it('E33: adds each lesson proposed at a repository scope to the owner record, once', () => {
		start()
		save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'], { scope: 'user' })] })
		report()
		start()
		save({ candidates: [line('a', ['5', '6'])] })
		expect(owner().lessons).toEqual([{ friction: 'a', repository: repo }])
	})

	it('E33: adds the lesson of an unattended proposal only when an attended run puts it', () => {
		start('--unattended')
		save({ candidates: [line('a', ['1', '2'])] })
		report()
		expect(owner().lessons).toBeUndefined()
		start()
		save()
		expect(owner().lessons).toEqual([{ friction: 'a', repository: repo }])
	})

	it('E34: joins a candidate to a waiting proposal, counting nothing twice', () => {
		start()
		const id = save({ candidates: [line('a', ['1', '2'])] }).put[0].id
		report()
		start()
		const result = save({ candidates: [{ joins: id, sightings: [session('2'), session('3')] }] })
		expect(result.put).toHaveLength(1)
		expect(result.put[0]).toMatchObject({ id, recurrence: 3, waiting: true })
		report()
		expect(record().waiting[0].evidence.map((s: { session: string }) => s.session)).toEqual(['1', '2', '3'])
	})

	it('E35: records and marks nothing for a run that has not saved its proposals', () => {
		sessionFile()
		start()
		const listed = reflect(['sessions']).sessions
		reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--session', '1'])
		expect(report({ sessions: listed })).toMatchObject({ recorded: false })
		expect(save({ candidates: [{ form: 'line' }] }).saved).toBe(false)
		expect(report({ sessions: listed }).recorded).toBe(false)
		expect(record().lastRun).toBeUndefined()
		expect(reflect(['sessions']).sessions).toHaveLength(1)
		expect(reflect(['inbox', 'list']).entries).toHaveLength(1)
	})

	it.skipIf(asRoot)('E35: a failed save leaves what was saved before waiting and records no run', () => {
		start()
		save({ candidates: [line('a', ['1', '2'])] })
		start()
		chmodSync(file('record'), 0o444)
		expect(save({ candidates: [line('b', ['3', '4'])] })).toMatchObject({
			saved: false,
			reason: expect.stringContaining('not writable'),
		})
		expect(report().recorded).toBe(false)
		chmodSync(file('record'), 0o644)
		expect(record().waiting).toMatchObject([{ friction: 'a' }])
		expect(record().lastRun).toBeUndefined()
	})

	it('E36: stores counted uses and covered spans only at the report, and counts them before it', () => {
		reflect(['setting', 'set', '--usage', 'on'])
		const covered = [{ from: daysAgo(100), to: daysAgo(1), covered: true, citable: true }]
		write({
			usage: {
				countingSince: daysAgo(100),
				instructionSpans: [{ from: daysAgo(100), to: null }],
				coverage: { codex: covered },
				sections: { 'A#x': { firstSeen: daysAgo(100) } },
				sessions: Array.from({ length: 19 }, (_, i) => ({
					id: `s${i}`,
					date: daysAgo(80 - i),
					available: ['A#x'],
					used: [],
				})),
			},
		})
		start()
		reflect(['usage', 'cover', '--harness', 'codex', '--oldest', daysAgo(100), '--citable', 'true', '--run', runId])
		reflect(['usage', 'count', '--run', runId], {
			input: { sessions: [{ id: 'now', date: daysAgo(1), available: ['A#x'] }] },
		})
		expect(reflect(['usage', 'eligible', '--run', runId]).eligible).toMatchObject([{ section: 'A#x', sessions: 20 }])
		expect(record().usage.sessions).toHaveLength(19)
		expect(record().usage.coverage.codex).toHaveLength(1)
		save({ usageInstruction: 'loaded' })
		report()
		expect(record().usage.sessions).toHaveLength(20)
		expect(record().usage.coverage.codex).toHaveLength(2)
	})

	it('E37: counts each session once, with those kept from earlier runs', () => {
		start()
		const kept = save({ candidates: [line('a', ['1'])] }).kept[0].id
		report()
		start()
		const again = save({ candidates: [line('a again', ['1'], { earlier: [kept] })] })
		expect(again.kept).toMatchObject([{ recurrence: 1 }])
		report()
		start()
		const next = save({ candidates: [line('a', ['2', '2'], { earlier: [again.kept[0].id] })] })
		expect(next.put).toMatchObject([{ recurrence: 2 }])
		expect(record().singles).toEqual([])
	})

	it('E37: counts an entry with its session, and a failure with its session, once', () => {
		const withSession = reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--session', '1']).entry.id
		const noSession = (date: string) =>
			reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--harness', 'codex', '--date', date]).entry.id
		const sameDay = noSession(daysAgo(3).slice(0, 10))
		const otherDay = noSession(daysAgo(9).slice(0, 10))
		start()
		const result = save({
			candidates: [
				{
					friction: 'a',
					form: 'check',
					// The sessionless entry comes first: the order it was counted in does not matter.
					sightings: [
						{ entry: sameDay },
						{ entry: withSession },
						session('1'),
						{ failure: daysAgo(3), session: '1' },
						{ entry: otherDay },
					],
				},
			],
		})
		expect(result.put[0].recurrence).toBe(2)
	})

	it("E37: counts another repository's sighting for user scope only", () => {
		reflect(['owner', 'write'], {
			input: {
				lessons: [
					{ friction: 'a', repository: '/elsewhere' },
					{ friction: 'b', repository: '/elsewhere' },
				],
			},
		})
		start()
		const result = save({
			candidates: [line('a', ['1'], { scope: 'user', elsewhere: ['a'] }), line('b', ['2'], { elsewhere: ['b'] })],
		})
		expect(result.put).toMatchObject([{ friction: 'a', recurrence: 2 }])
		expect(result.kept).toMatchObject([{ friction: 'b', recurrence: 1 }])
	})

	it('E38: keeps, proposes, and orders by recurrence and rating', () => {
		const high = { highImpact: true, impact: 'lost work' }
		start()
		save({ candidates: [line('old', ['1', '2']), line('old high', ['3'], high)] })
		report()
		start()
		const result = save({
			candidates: [
				line('new', ['4', '5']),
				line('once', ['6']),
				line('once checked', ['7'], { form: 'check' }),
				line('new high', ['8'], high),
				line('twice high', ['9', '10'], high),
			],
		})
		expect(result.kept).toMatchObject([{ friction: 'once' }])
		expect(result.put.map((p: { friction: string }) => p.friction)).toEqual([
			'old high',
			'new high',
			'twice high',
			'old',
			'new',
			'once checked',
		])
		const by = Object.fromEntries(result.put.map((p: { friction: string }) => [p.friction, p]))
		expect(by['new high']).toMatchObject({ first: true, mayAlwaysLoaded: true })
		expect(by['once checked']).toMatchObject({ first: false, mayAlwaysLoaded: false })
		expect(by['twice high']).toMatchObject({ first: true, mayAlwaysLoaded: true })
		const source = readFileSync(script, 'utf8')
		expect(source.match(/RECURRENCE_THRESHOLD/g)).toHaveLength(2)
	})

	it('E39: keeps the rating and its evidence, and raises it when joined evidence makes it high impact', () => {
		start()
		const id = save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'])] }).put[0].id
		report()
		start()
		save({ candidates: [{ joins: id, highImpact: true, impact: 'leaked a token', sightings: [session('5')] }] })
		report()
		expect(record().waiting[0]).toMatchObject({ highImpact: true, impact: 'leaked a token' })
		start()
		const later = save({ candidates: [{ joins: id, sightings: [session('6')] }] })
		expect(later.put[0]).toMatchObject({ id, highImpact: true, impact: 'leaked a token', recurrence: 4 })
	})

	it('E31: keeps two runs at once on one repository apart', () => {
		const first = start().run
		save({ candidates: [line('a', ['1', '2'])] })
		const second = start().run
		expect(second).not.toBe(first)
		expect(report({ pulls: [1] }, first).recorded).toBe(true)
		expect(report({}, second)).toMatchObject({ recorded: false })
		save({}, second)
		expect(report({ pulls: [2] }, second).recorded).toBe(true)
		expect(record().pulls).toEqual([1, 2])
		expect(report({}, first).error).toContain('no open run')
		expect(reflect(['run', 'save'], { input: {} }).error).toContain('--run')
		expect(save({}, '../record').error).toContain('no open run')
	})

	it('E36: keeps the uses each of two runs at once counted', () => {
		reflect(['setting', 'set', '--usage', 'on'])
		write({ usage: { instructionSpans: [{ from: daysAgo(100), to: null }] } })
		const count = (run: string, id: string) =>
			reflect(['usage', 'count', '--run', run], {
				input: { sections: ['A#x'], sessions: [{ id, date: daysAgo(1), available: ['A#x'] }] },
			})
		const first = start().run
		const second = start().run
		count(first, 'one')
		count(second, 'two')
		save({ usageInstruction: 'loaded' }, first)
		report({}, first)
		save({ usageInstruction: 'loaded' }, second)
		report({}, second)
		expect(record().usage.sessions.map((s: { id: string }) => s.id)).toEqual(['one', 'two'])
	})

	it('writes an answer as it is given, with the evidence of the proposal it answers', () => {
		start()
		const id = save({ candidates: [line('a', ['1', '2'])] }).put[0].id
		answer({ decisions: [{ waiting: id, outcome: 'accepted', replaced: [], wrote: ['x'] }], answered: [id] })
		expect(record()).toMatchObject({
			waiting: [],
			decisions: [{ id, friction: 'a', harnesses: ['codex'], sources: [{ session: '1' }, { session: '2' }] }],
		})
		answer({ decisions: [{ id, occasions: [{ session: '3', recurred: true }] }] })
		answer({ decisions: [{ id, occasions: [{ session: '4', recurred: false }] }] })
		expect(record().decisions[0].occasions).toHaveLength(2)
		expect(record().lastRun).toBeUndefined()
	})
})

describe('answers, marks, and what an owner who leaves keeps', () => {
	const waiting = () => record().waiting as { id: string; unattended: boolean; evidence: unknown[] }[]
	const both = () => {
		start()
		const ids = save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'])] }).put.map(
			(p: { id: string }) => p.id,
		)
		report()
		return ids as [string, string]
	}

	it('E73: refuses an accepted decision that does not hold the lines', () => {
		const [a] = both()
		put(path.join(repo, 'AGENTS.md'), 'old line\n')
		const accept = (lines: object) =>
			answer({ decisions: [{ waiting: a, outcome: 'accepted', ...lines }], answered: [a] })
		const bad = [
			{},
			{ replaced: [], wrote: [] },
			{ replaced: [], wrote: 'a line' },
			{ replaced: [], wrote: ['AGENTS.md'] },
			{ replaced: ['./AGENTS.md:3'], wrote: ['a new line'] },
			{ replaced: [], wrote: [path.join(repo, 'AGENTS.md')] },
		]
		for (const lines of bad) expect(accept(lines).written).toBe(false)
		expect(record()).toMatchObject({ waiting: [{ id: a }, {}] })
		expect(record().decisions ?? []).toEqual([])
		expect(accept({ replaced: ['old line'], wrote: ['Read AGENTS.md first.'] }).written).toBe(true)
		expect(answer({ decisions: [{ id: a, wrote: ['AGENTS.md'] }] }).written).toBe(false)
		expect(answer({ decisions: [{ id: a, outcome: 'reverted', harm: 'the test still failed' }] }).written).toBe(true)
	})

	it.each([{ replaced: [], wrote: [] }, { replaced: [] }, { wrote: [] }])(
		'E167: records a declined proposal sent with %j',
		(lines) => {
			const [a, b] = both()
			const decision = { waiting: a, outcome: 'rejected', reason: 'none given', ...lines }
			expect(answer({ decisions: [decision], answered: [a] }).written).toBe(true)
			expect(record()).toMatchObject({ waiting: [{ id: b }], decisions: [{ id: a, outcome: 'rejected' }] })
		},
	)

	it('E167: still checks lines a rejection holds, and empty lists anywhere else', () => {
		const [a, b] = both()
		put(path.join(repo, 'AGENTS.md'), 'old line\n')
		const none = { replaced: [], wrote: [] }
		const to = (id: string, outcome: string, lines: object) =>
			answer({ decisions: [{ waiting: id, outcome, ...lines }], answered: [id] })
		expect(to(a, 'rejected', { replaced: [], wrote: ['AGENTS.md'] }).written).toBe(false)
		expect(to(a, 'rejected', { replaced: 'old line', wrote: [] }).written).toBe(false)
		expect(to(a, 'accepted', none).written).toBe(false)
		expect(record().decisions ?? []).toEqual([])
		expect(to(b, 'accepted', { replaced: [], wrote: ['say b'] }).written).toBe(true)
		// An earlier accepted decision keeps its lines: empty lists do not wipe them.
		expect(answer({ decisions: [{ id: b, outcome: 'rejected', ...none }] }).written).toBe(false)
		expect(record().decisions).toMatchObject([{ id: b, outcome: 'accepted', wrote: ['say b'] }])
	})

	/** A run that has put its two proposals and not yet reported, so its answers carry `--run`. */
	const putting = () => {
		start()
		return save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'])] }).put.map(
			(p: { id: string }) => p.id,
		) as [string, string]
	}
	const record$ = (input: unknown, id = runId) => reflect(['run', 'record', '--run', id], { input })
	const answering = (id: string, outcome: string, lines: object = {}) => ({
		decisions: [{ waiting: id, outcome, ...lines }],
		answered: [id],
	})

	it.each([
		['an approval with empty lists', 'accepted', { replaced: [], wrote: [] }, { replaced: [], wrote: ['say a'] }],
		['a rejection naming a file', 'rejected', { wrote: ['AGENTS.md'] }, {}],
	])('E168: records %s once corrected, after the report', (_, outcome, bad, good) => {
		put(path.join(repo, 'AGENTS.md'), 'old line\n')
		const [a, b] = putting()
		expect(record$(answering(a, outcome, bad)).written).toBe(false)
		expect(report().recorded).toBe(true)
		expect(record$(answering(a, outcome, good)).written).toBe(true)
		expect(record()).toMatchObject({ waiting: [{ id: b }], decisions: [{ id: a, outcome }] })
	})

	it('E168: still reports such a run only once', () => {
		const [a] = putting()
		record$(answering(a, 'accepted'))
		report()
		expect(report().error).toBe(`no open run ${runId}`)
		expect(save().error).toBe(`no open run ${runId}`)
	})

	it('E169: closes a run with no refused answer at its report', () => {
		const [a, b] = putting()
		expect(record$(answering(a, 'rejected')).written).toBe(true)
		report()
		expect(record$(answering(b, 'rejected')).reason).toBe(`no open run ${runId}`)
	})

	it('E169: leaves a later run unaffected by an answer never corrected', () => {
		const [a] = putting()
		record$(answering(a, 'accepted'))
		report()
		const earlier = runId
		start()
		expect(runId).not.toBe(earlier)
		expect(save().saved).toBe(true)
		expect(record$(answering(a, 'rejected')).written).toBe(true)
		expect(report().recorded).toBe(true)
		expect(record$(answering(a, 'rejected')).reason).toBe(`no open run ${runId}`)
	})

	it('E110: keeps the text of a declined change in its decision', () => {
		const [a] = both()
		answer({ decisions: [{ waiting: a, outcome: 'rejected', reason: 'too broad' }], answered: [a] })
		expect(record().decisions[0]).toMatchObject({ change: 'say a, because it breaks', reason: 'too broad' })
	})

	it('E111: refuses to mark a change reverted or replaced without its harm', () => {
		const [a, b] = both()
		for (const id of [a, b])
			answer({ decisions: [{ waiting: id, outcome: 'accepted', replaced: [], wrote: ['x'] }], answered: [id] })
		for (const [id, outcome] of [
			[a, 'reverted'],
			[b, 'replaced'],
		]) {
			expect(answer({ decisions: [{ id, outcome }] })).toMatchObject({ written: false })
			expect(answer({ decisions: [{ id, outcome, harm: ' ' }] }).written).toBe(false)
			expect(answer({ decisions: [{ id, outcome, harm: 'the owner: it broke the build' }] }).written).toBe(true)
		}
		expect(record().decisions).toMatchObject([{ wrote: ['x'], harm: 'the owner: it broke the build' }, {}])
	})

	it('E52: gives each decision its own id, so a later answer never overwrites an earlier one', () => {
		const [a, b] = both()
		// The id an agent supplies, empty or reused from another run, is not the decision's.
		answer({ decisions: [{ id: '', waiting: a, outcome: 'accepted', replaced: [], wrote: ['x'] }], answered: [a] })
		start()
		answer({ decisions: [{ id: '', waiting: b, outcome: 'rejected' }], answered: [b] })
		expect(record().decisions).toMatchObject([
			{ id: a, friction: 'a', outcome: 'accepted' },
			{ id: b, friction: 'b', outcome: 'rejected' },
		])
		expect(answer({ decisions: [{ id: '', outcome: 'rejected' }] }).written).toBe(false)
		expect(answer({ decisions: [{ id: 'd9', outcome: 'rejected' }] }).written).toBe(false)
		expect(answer({ decisions: [{ waiting: 'gone', outcome: 'rejected' }] }).written).toBe(false)
		expect(record().decisions.map((d: { outcome: string }) => d.outcome)).toEqual(['accepted', 'rejected'])
	})

	it('E53: moves the merged pull request mark only on a read that succeeded', () => {
		expect(start().pullsSince).toBeNull()
		save()
		report()
		expect(record().lastRun).toBe(NOW)
		expect(start().pullsSince).toBeNull()
		save()
		report({ pulls: [] })
		expect(start().pullsSince).toBeNull()
		save()
		report({ pulls: [], pullsRead: true })
		expect(start().pullsSince).toBe(NOW)
		put(file('record'), { ...record(), version: 1, pullsReadAt: daysAgo(9) })
		save()
		report()
		expect(start().pullsSince).toBe(daysAgo(9))
	})

	it('E55: drops and joins nothing until the report', () => {
		write({ singles: [{ id: 's', friction: 'a', date: daysAgo(9), source: [session('0')] }] })
		const [a, b] = both()
		const before = waiting()
		const change = { drop: [b], candidates: [{ joins: a, earlier: ['s'], sightings: [session('5')] }] }
		start()
		expect(save(change).put).toMatchObject([{ id: a, recurrence: 4 }])
		// The owner leaves here.
		expect(waiting()).toEqual(before)
		expect(record().singles).toHaveLength(1)
		start()
		save()
		report()
		expect(waiting()).toEqual(before)
		start()
		save(change)
		report()
		expect(waiting().map((w) => [w.id, w.evidence.length])).toEqual([[a, 4]])
		expect(record().singles).toEqual([])
		// What the abandoned run held back stays its own, and no other run's report applies it.
		expect(record().pending?.[runId]).toBeUndefined()
	})

	it('E55: answers a joined proposal with the evidence joined to it, and keeps a one-lesson join for its report', () => {
		const [a] = both()
		start('--one')
		save({ candidates: [{ joins: a, sightings: [session('5')] }] })
		expect(waiting()[0]?.evidence).toHaveLength(2)
		report()
		expect(waiting()[0]?.evidence).toHaveLength(3)
		start()
		save({ candidates: [{ joins: a, sightings: [session('6')] }] })
		reflect(['run', 'record', '--run', runId], {
			input: { decisions: [{ waiting: a, outcome: 'accepted', replaced: [], wrote: ['x'] }], answered: [a] },
		})
		expect(record().decisions[0].sources).toHaveLength(4)
	})
})

describe('a reflection retelling a friction', () => {
	// Line 1 is work, lines 2 to 4 a reflection, line 5 work again.
	const past = (ended = true) => {
		const dir = path.join(env.HOME as string, '.claude', 'projects', repo.replace(/[^a-zA-Z0-9]/g, '-'))
		const marker = start().marker as string
		save()
		const end = report().marker as string
		const lines = ['work', marker, 'quoted self-improve:reflect-run:deadbeef', ended ? end : 'gone', 'work']
		put(path.join(dir, 'past.jsonl'), lines.map((text) => JSON.stringify({ cwd: repo, text })).join('\n'))
	}
	const cited = (over: object) => session('past', { harness: 'claude-code', ...over })
	const listed = () => {
		start()
		return reflect(['sessions', '--run', runId]).sessions[0].reflections
	}
	const candidate = (over: object) => line('a', [], { sightings: [cited(over)] })

	it('E56: lists where a reflection ran, from its start to its report', () => {
		past()
		expect(listed()).toEqual([{ from: 2, to: 4 }])
		past(false)
		expect(listed()).toEqual([{ from: 2, to: 5 }])
	})

	it('E56: counts nothing for a retelling, and keeps what was kept as it was', () => {
		write({ singles: [{ id: 's', friction: 'a', date: daysAgo(9), source: [session('0')] }] })
		past()
		for (const over of [{ line: 3 }, { retelling: true }, { line: 1, retelling: true }]) {
			listed()
			const result = save({ candidates: [{ ...candidate(over), earlier: ['s'], form: 'check' }] })
			expect(result).toMatchObject({ put: [], kept: [], retold: ['a'] })
		}
		expect(record().singles).toMatchObject([{ id: 's' }])
	})

	it('E56: counts a new direction, a fresh occurrence, and a line outside the reflection', () => {
		past()
		for (const over of [{ line: 3, direction: true }, { line: 3, retelling: false }, { line: 1 }, { line: 5 }]) {
			listed()
			expect(save({ candidates: [{ ...candidate(over), form: 'check' }] }).put.at(-1)).toMatchObject({ recurrence: 1 })
		}
		listed()
		expect(save({ candidates: [candidate({})] })).toMatchObject({ saved: false })
	})

	it('E56: joins no retelling, and drops an inbox entry that only retold', () => {
		start()
		const id = save({ candidates: [line('a', ['1', '2'])] }).put[0].id
		report()
		const entry = reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--session', '9']).entry.id
		start()
		const result = save({
			candidates: [
				{ joins: id, sightings: [cited({ retelling: true })] },
				{ friction: 'x', form: 'check', sightings: [{ entry, retelling: true }] },
			],
		})
		expect(result.retold).toEqual(['a', 'x'])
		expect(report().closed).toEqual([entry])
		expect(record().waiting).toMatchObject([{ id, evidence: [{}, {}] }])
	})

	it('E56: counts no retelling as an occasion', () => {
		write({ decisions: [{ id: 'd', friction: 'a', outcome: 'accepted' }] })
		past()
		listed()
		const occasions = [{ session: 'past', line: 3, recurred: true }]
		const answered = reflect(['run', 'record', '--run', runId], { input: { decisions: [{ id: 'd', occasions }] } })
		expect(answered.grades).toMatchObject([{ occasions: 0 }])
		const unplaced = [{ session: 'past', recurred: true }]
		const refused = reflect(['run', 'record', '--run', runId], {
			input: { decisions: [{ id: 'd', occasions: unplaced }] },
		})
		expect(refused.written).toBe(false)
	})
})

describe('two runs at once, and a subagent of a reflection', () => {
	it("E62: keeps one run's drops and joins through another run's save, and adds up what both joined", () => {
		start()
		const [a, b] = save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'])] }).put.map(
			(p: { id: string }) => p.id,
		)
		report()
		const first = start().run
		save({ drop: [b], candidates: [{ joins: a, sightings: [session('5')] }] }, first)
		const second = start('--one').run
		save({ candidates: [] }, second)
		const third = start().run
		save({ candidates: [{ joins: a, sightings: [session('6')] }] }, third)
		report({}, first)
		report({}, second)
		report({}, third)
		expect(record().waiting).toMatchObject([{ id: a, recurrence: 4 }])
		expect(record().waiting).toHaveLength(1)
		expect(record().pending).toBeUndefined()
	})

	it('E59: refuses a line-less citation of a subagent whose session was already read', () => {
		const dir = path.join(env.HOME as string, '.claude', 'projects', repo.replace(/[^a-zA-Z0-9]/g, '-'))
		const marker = start().marker as string
		const entry = (text: string) => JSON.stringify({ cwd: repo, text })
		put(path.join(dir, 'main.jsonl'), entry(marker))
		put(path.join(dir, 'main', 'subagents', 'agent-1.jsonl'), entry('work'))
		write({ sessions: { [`claude-code:${path.join(dir, 'main.jsonl')}`]: 1 } })
		start()
		expect(reflect(['sessions', '--run', runId]).sessions).toHaveLength(1)
		const cited = session('main', { harness: 'claude-code' })
		expect(save({ candidates: [line('a', [], { sightings: [cited], form: 'check' })] })).toMatchObject({
			saved: false,
		})
	})
})

describe('what needs no judgment', () => {
	it('R1: stops a run outside a git repository with the text to report, writing nothing', () => {
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		expect(reflect(['run', 'start'], { cwd: outside })).toMatchObject({ stop: true, say: expect.any(String) })
		expect(existsSync(env.XDG_STATE_HOME as string)).toBe(false)
	})

	it('R78: stops over a decision record that cannot be read, and leaves it', () => {
		put(file('record'), 'broken')
		expect(start()).toMatchObject({ stop: true, corrupt: true, say: expect.stringContaining('record.json') })
		expect(readFileSync(file('record'), 'utf8')).toBe('broken')
	})

	describe('R43: the top three of an unattended run', () => {
		const names = (list: { friction: string }[]) => list.map((w) => w.friction).sort()
		const waiting = () => record().waiting as { id: string; friction: string; recurrence: number }[]
		/** One unattended run to its report. */
		function overnight(...candidates: object[]) {
			start('--unattended')
			save({ candidates })
			return report()
		}
		const high = { highImpact: true, impact: 'lost work' }

		it('R43: never skips, ranks what waited with what it found, and names what it dropped', () => {
			overnight(line('two', ['1', '2']), line('three', ['1', '2', '3']))
			const done = overnight(line('rated', ['4'], high), line('four', ['5', '6', '7', '8']))
			expect(done).toMatchObject({ recorded: true, waiting: 3, dropped: [{ friction: 'two', recurrence: 2 }] })
			expect(names(waiting())).toEqual(['four', 'rated', 'three'])
			expect(record().decisions ?? []).toEqual([])
		})

		it('R43: sets no limit on an attended run', () => {
			start()
			save({ candidates: ['a', 'b', 'c', 'd'].map((f) => line(f, ['1', '2'])) })
			expect(report().dropped).toBeUndefined()
			expect(waiting()).toHaveLength(4)
		})

		it('R20: drops nothing where the unattended run never reached its report', () => {
			start('--unattended')
			save({ candidates: ['a', 'b', 'c', 'd'].map((f) => line(f, ['1', '2'])) })
			expect(waiting()).toHaveLength(4)
			expect(overnight().dropped).toHaveLength(1)
		})

		it('R113: a dropped one comes back with its evidence and rating', () => {
			overnight(...['a', 'b', 'c'].map((f) => line(f, ['1', '2', '3'], high)), line('d', ['1', '2'], high))
			const { singles } = start()
			expect(singles).toMatchObject([{ friction: 'd', dropped: NOW }])
			const again = { ...line('d', ['9']), earlier: [singles[0].id] }
			const back = save({ candidates: [again] }).put.find((p: { friction: string }) => p.friction === 'd')
			expect(back).toMatchObject({ recurrence: 3, highImpact: true, impact: 'lost work' })
			expect(record().singles).toEqual([])
		})

		it('R114: ranks a deletion last, a revert by what contradicted it, and equals by how long they waited', () => {
			const occasions = ['1', '2', '3', '4'].map((id) => ({ session: id, date: NOW, recurred: id !== '4' }))
			write({ decisions: [{ id: 'd1', outcome: 'accepted', friction: 'x', sources: [], occasions }] })
			write({ waiting: [{ ...line('old', []), id: 'old', date: daysAgo(9), evidence: [session('1'), session('2')] }] })
			const done = overnight(
				line('new', ['1', '2']),
				line('three', ['1', '2', '3']),
				{ friction: 'undo', form: 'revert', earlier: ['d1'], sightings: [session('1')] },
				{ friction: 'outgrown', form: 'delete', ...high, sightings: ['1', '2', '3', '4'].map((id) => session(id)) },
			)
			expect(names(done.dropped)).toEqual(['new', 'outgrown'])
			expect(names(waiting())).toEqual(['old', 'three', 'undo'])
		})

		it('R114: neither drops nor counts one held because it was approved or is already in the files', () => {
			start()
			const [held] = save({ candidates: [line('held', ['1', '2'])] }).put
			expect(answer({ hold: ['nope'] }).written).toBe(false)
			expect(answer({ hold: [held.id] }).written).toBe(true)
			report()
			overnight(...['a', 'b', 'c', 'd'].map((f) => line(f, ['1', '2', '3'])))
			expect(waiting()).toHaveLength(4)
			expect(names(waiting())).toContain('held')
		})

		it('R114: neither drops nor counts an unapproved one that the run finds in the files, for that run only', () => {
			overnight(line('found', ['1', '2']))
			const [{ id }] = waiting()
			start('--unattended')
			expect(save({ candidates: [], inFiles: ['nope'] }).saved).toBe(false)
			save({ candidates: ['a', 'b', 'c', 'd'].map((f) => line(f, ['1', '2', '3'])), inFiles: [id] })
			expect(report().dropped).toHaveLength(1)
			expect(names(waiting())).toHaveLength(4)
			expect(names(waiting())).toContain('found')
			expect(waiting().filter((w) => 'hold' in w)).toEqual([])
			expect(overnight().dropped).toMatchObject([{ friction: 'found' }])
		})

		it('R121: ranks over what two runs at once left, and still takes the answer to one it dropped', () => {
			const night = start('--unattended').run
			save({ candidates: ['a', 'b', 'c'].map((f) => line(f, ['1', '2', '3'])) }, night)
			const day = start().run
			const put = save({ candidates: [line('mine', ['1', '2'])] }, day).put
			const mine = put.find((p: { friction: string }) => p.friction === 'mine').id
			expect(report({}, night).dropped).toMatchObject([{ id: mine }])
			answer({ decisions: [{ waiting: mine, outcome: 'accepted', replaced: [], wrote: ['x'] }], answered: [mine] })
			expect(record().decisions).toMatchObject([{ id: mine, friction: 'mine', outcome: 'accepted' }])
			expect(record().singles).toEqual([])
			expect(waiting()).toHaveLength(3)
		})

		it('R121: loses nothing of runs that write at the same moment', async () => {
			const runs = Array.from({ length: 6 }, () => start().run as string)
			const said = await atOnce(
				runs.map((id, i) => ({
					args: ['run', 'save', '--run', id],
					input: { candidates: [line(`f${i}`, ['1', '2'])] },
				})),
			)
			expect(said.every((r) => r.saved)).toBe(true)
			const all = runs.map((_, i) => `f${i}`)
			expect(names(waiting())).toEqual(all)
			expect(names(owner().lessons)).toEqual(all)
		})

		it('R121: takes over the lock of a command that was killed', () => {
			const lock = path.join(env.XDG_STATE_HOME as string, 'self-improve', 'lock')
			mkdirSync(lock, { recursive: true })
			utimesSync(lock, new Date(0), new Date(0))
			expect(write({ a: 1 }).written).toBe(true)
			expect(existsSync(lock)).toBe(false)
		})

		it('R121: loses nothing when several take over a lock at once', async () => {
			const lock = path.join(env.XDG_STATE_HOME as string, 'self-improve', 'lock')
			mkdirSync(lock, { recursive: true })
			utimesSync(lock, new Date(0), new Date(0))
			const keys = ['a', 'b', 'c', 'd', 'e', 'f']
			await atOnce(keys.map((key) => ({ args: ['owner', 'write'], input: { [key]: 1 } })))
			expect(owner()).toMatchObject(Object.fromEntries(keys.map((key) => [key, 1])))
			expect(readdirSync(path.dirname(lock))).toEqual(['reflect'])
		})
	})

	it('R99: says unused sections were not checked, only with usage tracking off', () => {
		const skills = 'Unused skills were not checked: skill tracking is off.'
		expect(finish().notices).toEqual(['Unused sections were not checked: usage tracking is off.', skills])
		start('--one')
		save()
		expect(report().notices).toHaveLength(2)
		repoSetting({ usageTracking: 'on' })
		start()
		save({ usageInstruction: 'loaded' })
		expect(report().notices).toEqual([skills])
		start()
		const instruction = { friction: 'uses are not named', form: 'usage-instruction', sightings: [] }
		expect(save({ candidates: [instruction] }).put).toMatchObject([{ mayAlwaysLoaded: true }])
	})

	it('R3: saves nothing until every open inbox entry is cited or dropped', () => {
		const id = reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--session', '1']).entry.id
		start()
		expect(save()).toMatchObject({ saved: false, reason: expect.stringContaining(id) })
		expect(save({ droppedEntries: [id] }).saved).toBe(true)
		report()
		expect(reflect(['inbox', 'list']).entries).toEqual([])
	})

	it('R14: refuses an always-loaded line that does not carry its reason', () => {
		start()
		expect(save({ candidates: [line('a', ['1', '2'], { lineReason: 'absent' })] })).toMatchObject({ saved: false })
		expect(save({ candidates: [line('a', ['1', '2'], { lineReason: undefined })] }).saved).toBe(false)
		expect(save({ candidates: [line('a', ['1', '2'])] }).saved).toBe(true)
	})

	it('R68: grades each accepted change over every occasion recorded', () => {
		const accepted = (id: string) => ({ id, friction: id, outcome: 'accepted' })
		write({ decisions: [accepted('a'), accepted('b'), { id: 'c', outcome: 'reverted' }] })
		answer({ decisions: [{ id: 'a', occasions: [{ session: '1', recurred: true }] }] })
		answer({ decisions: [{ id: 'a', occasions: [{ session: '2', recurred: false }] }] })
		expect(start().grades).toEqual([
			{ id: 'a', friction: 'a', grade: 'contradicted', occasions: 2 },
			{ id: 'b', friction: 'b', grade: 'cannot be told yet', occasions: 0 },
		])
		expect(
			answer({ decisions: [{ id: 'b', occasions: [{ session: '3', recurred: false }] }] }).grades[1],
		).toMatchObject({
			grade: 'signal seen',
		})
	})

	it('R70: withholds while a harness whose record was found has no coverage', () => {
		reflect(['setting', 'set', '--usage', 'on'])
		write({
			usage: {
				countingSince: daysAgo(100),
				instructionSpans: [{ from: daysAgo(100), to: null }],
				coverage: { codex: [{ from: daysAgo(100), to: NOW, covered: true, citable: true }] },
				sections: { 'A#x': { firstSeen: daysAgo(100) } },
				sessions: Array.from({ length: 20 }, (_, i) => ({
					id: `s${i}`,
					date: daysAgo(80 - i),
					available: ['A#x'],
					used: [],
				})),
			},
		})
		put(path.join(env.HOME as string, '.codex', 'sessions', 'bad.jsonl'), 'garbage\n')
		put(path.join(env.HOME as string, '.claude', 'projects', repo.replace(/[^a-zA-Z0-9]/g, '-'), 'a.jsonl'), '{}\n')
		start()
		reflect(['sessions', '--run', runId])
		expect(reflect(['usage', 'eligible', '--run', runId]).withheld).toContain('claude-code')
		reflect([
			'usage',
			'cover',
			'--run',
			runId,
			'--harness',
			'claude-code',
			'--oldest',
			daysAgo(100),
			'--citable',
			'true',
		])
		const result = reflect(['usage', 'eligible', '--run', runId])
		expect(result.eligible[0].say).toContain('Not cited')
	})

	it('R73: takes a record as one that would show a use only when told so', () => {
		reflect(['setting', 'set', '--usage', 'on'])
		start()
		const cover = (...args: string[]) => reflect(['usage', 'cover', '--run', runId, '--harness', ...args]).span.citable
		expect([cover('claude-code'), cover('codex'), cover('gemini-cli')]).toEqual([false, false, false])
		expect([cover('codex', '--citable', 'true'), cover('codex', '--citable', 'false')]).toEqual([true, false])
	})
})

describe('one lesson', () => {
	const check = (...args: string[]) => reflect(['offer', 'check', ...args])
	const decline = (input: unknown) => reflect(['offer', 'decline'], { input })
	const no = { friction: 'open a draft PR first', session: 's1', harness: 'claude-code', paraphrase: 'said so' }
	const state = () => (existsSync(env.XDG_STATE_HOME as string) ? readFileSync(file('record'), 'utf8') : undefined)

	it('E48: R104, answers whether an offer may be made, writing nothing', () => {
		expect(check()).toMatchObject({ may: true, declined: [] })
		expect(existsSync(env.XDG_STATE_HOME as string)).toBe(false)
		write({ lastRun: NOW, lastRaised: NOW })
		const before = state()
		// A reflection just run and just raised does not limit an offer.
		expect(check().may).toBe(true)
		expect(check('--no-user').may).toBe(false)
		expect(reflect(['offer', 'check'], { env: { REFLECT_OFF: '1' } }).may).toBe(false)
		expect(state()).toBe(before)
		reflect(['setting', 'set', '--mode', 'off'])
		expect(check()).toMatchObject({ may: false, reason: expect.stringContaining('off') })
		put(file('record'), 'broken')
		expect(check().may).toBe(false)
		const outside = path.join(base, 'outside')
		mkdirSync(outside)
		expect(reflect(['offer', 'check'], { cwd: outside }).may).toBe(false)
	})

	it('E48: R104, neither the mode off nor the opt-out stops an owner who asks', () => {
		reflect(['setting', 'set', '--mode', 'off'])
		expect(reflect(['run', 'start', '--one'], { env: { REFLECT_OFF: '1' } }).started).toBe(true)
	})

	it('E49: keeps a declined offer with its friction, date, and source', () => {
		expect(decline(no).written).toBe(true)
		expect(record().decisions).toMatchObject([
			{ outcome: 'rejected', offer: true, friction: no.friction, date: NOW, sources: [{ session: 's1', date: NOW }] },
		])
		expect(check().declined).toMatchObject([{ friction: no.friction, offer: true }])
		expect(decline({ friction: 'x' }).written).toBe(false)
		put(file('record'), 'broken')
		expect(decline(no).written).toBe(false)
		expect(readFileSync(file('record'), 'utf8')).toBe('broken')
	})

	it('E49: lifts a decline only in a run for one lesson', () => {
		const { id } = decline(no).decision
		const lifting = { candidates: [line(no.friction, ['1', '2'], { lifts: [id] })] }
		start()
		expect(save(lifting).saved).toBe(false)
		start('--one')
		expect(save(lifting).saved).toBe(true)
		expect(record().decisions).toMatchObject([{ id, outcome: 'lifted' }])
		expect(record().waiting[0].lifts).toBeUndefined()
	})

	it('E50: R107, puts one lesson alone, and records and marks nothing else', () => {
		put(
			path.join(env.HOME as string, '.codex', 'sessions', 'one.jsonl'),
			`${JSON.stringify({ timestamp: daysAgo(3), payload: { cwd: repo } })}\n`,
		)
		start('--unattended')
		save({ candidates: [line('other', ['1', '2'])] })
		report()
		write({ lastRun: daysAgo(30), lastRaised: daysAgo(30) })
		const mine = reflect(['inbox', 'add', '--lesson', 'x', '--evidence', 'y', '--session', '9']).entry.id
		reflect(['inbox', 'add', '--lesson', 'z', '--evidence', 'w', '--session', '8'])
		start('--one')
		expect(save({ candidates: [line('a', ['3']), line('b', ['4'])] }).saved).toBe(false)
		expect(save({ drop: [record().waiting[0].id] }).saved).toBe(false)
		const lesson = line('new', ['5'], { highImpact: true, impact: 'lost work', sightings: [{ entry: mine }] })
		const result = save({ candidates: [lesson] })
		expect(result.put).toMatchObject([{ friction: 'new' }])
		expect(result.put).toHaveLength(1)
		expect(owner().lessons).toEqual([{ friction: 'new', repository: repo }])
		const listed = reflect(['sessions']).sessions
		expect(report({ sessions: listed, pulls: [3] })).toMatchObject({ reflection: false, closed: [mine] })
		expect(record()).toMatchObject({ lastRun: daysAgo(30), lastRaised: daysAgo(30) })
		expect(record().sessions).toEqual({})
		expect(record().pulls).toEqual([])
		expect(reflect(['sessions']).sessions).toHaveLength(1)
		expect(reflect(['inbox', 'list']).entries).toHaveLength(1)
	})

	it('E50: R107, puts the waiting proposal a lesson joins, and no other', () => {
		start()
		const [first] = save({ candidates: [line('a', ['1', '2']), line('b', ['3', '4'])] }).put
		start('--one')
		const result = save({ candidates: [{ joins: first.id, sightings: [session('5')] }] })
		expect(result.put).toMatchObject([{ id: first.id, recurrence: 3 }])
		expect(result.put).toHaveLength(1)
		expect(record().waiting).toHaveLength(2)
	})

	it.each([
		['https://user:ghp_token@github.com/o/r.git?x=1', 'github.com/o/r'],
		['ssh://git@GitHub.com:22/o/r.git/', 'github.com/o/r'],
		['git@github.com:o/r.git', 'github.com/o/r'],
		['https://github.com/o/R', 'github.com/o/R'],
		['../up/stream', '../up/stream'],
	])('E51: names the repository by the origin URL %s as host and path', (url, name) => {
		execFileSync('git', ['-C', repo, 'remote', 'add', 'origin', url])
		start()
		save({ candidates: [line('a', ['1', '2'])] })
		expect(owner().lessons).toEqual([{ friction: 'a', repository: name }])
	})

	it('E51: counts a second clone of one origin as the same repository', () => {
		execFileSync('git', ['-C', repo, 'remote', 'add', 'origin', 'https://github.com/o/r.git'])
		reflect(['owner', 'write'], { input: { lessons: [{ friction: 'a', repository: 'https://github.com/o/r.git' }] } })
		start()
		const result = save({ candidates: [line('a', ['1'], { scope: 'user', elsewhere: ['a'] })] })
		expect(result.kept).toMatchObject([{ recurrence: 1 }])
	})

	it('E51: compares a name recorded in either URL form, and keeps a different path apart', () => {
		execFileSync('git', ['-C', repo, 'remote', 'add', 'origin', 'git@github.com:o/r'])
		const elsewhere = [
			{ friction: 'a', repository: 'https://github.com/o/r.git' },
			{ friction: 'b', repository: 'ssh://github.com/o/other.git' },
		]
		reflect(['owner', 'write'], { input: { lessons: elsewhere } })
		start()
		const over = { scope: 'user', elsewhere: ['a', 'b'] }
		expect(save({ candidates: [line('a', ['1'], over)] }).put).toMatchObject([{ recurrence: 2 }])
		expect(record().waiting[0].elsewhere).toEqual(['github.com/o/other'])
	})

	it('E51: adds no second lesson for a name recorded under a URL', () => {
		execFileSync('git', ['-C', repo, 'remote', 'add', 'origin', 'git@github.com:o/r.git'])
		const lessons = [{ friction: 'a', repository: 'https://github.com/o/r.git' }]
		reflect(['owner', 'write'], { input: { lessons } })
		start()
		save({ candidates: [line('a', ['1', '2'])] })
		expect(owner().lessons).toEqual(lessons)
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
		const first = reflect(['sessions'])
		expect(first.sessions.map((s: { harness: string }) => s.harness)).toEqual(['claude-code', 'codex'])
		readThrough()
		expect(reflect(['sessions']).sessions).toEqual([])
		claude('a.jsonl', [{ cwd: repo, timestamp: daysAgo(3) }, { type: 'user' }, { type: 'user' }])
		expect(reflect(['sessions']).sessions).toMatchObject([{ from: 2, to: 3 }])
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
		finish()
		execFileSync('git', ['-C', repo, 'worktree', 'remove', tree])
		codex('gone.jsonl', tree)
		claude('p/subagents/agent-1.jsonl', [{ cwd: repo, timestamp: daysAgo(1) }])
		const listed = reflect(['sessions']).sessions
		expect(listed.map((s: { session: string }) => s.session)).toEqual(['p', 'gone'])
	})

	it.skipIf(asRoot)('E23: names a session folder it cannot read', () => {
		codex('mine.jsonl', repo)
		const dir = path.join(env.HOME as string, '.codex', 'sessions')
		chmodSync(dir, 0o000)
		const result = reflect(['sessions'])
		chmodSync(dir, 0o755)
		expect(result.notRead).toMatchObject([{ harness: 'codex' }])
	})

	it('E22: does not list a session read to its end again', () => {
		codex('mine.jsonl', repo)
		readThrough()
		expect(reflect(['sessions']).sessions).toEqual([])
		finish()
		expect(reflect(['sessions']).sessions).toEqual([])
	})

	it('E23: names a session file it cannot read and reads the rest', () => {
		claude('bad.jsonl', ['garbage'])
		codex('mine.jsonl', repo)
		const result = reflect(['sessions'])
		expect(result.sessions).toHaveLength(1)
		expect(result.notRead).toMatchObject([{ harness: 'claude-code' }])
	})
})

describe('usage', () => {
	const track = () => {
		reflect(['setting', 'set', '--usage', 'on'])
		start()
	}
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
		expect(reflect(['usage', 'eligible', '--run', runId]).eligible).toMatchObject([
			{ section: 'A#x', uses: 0, sessions: 20 },
		])
	})

	it.each([
		['seen under 90 days ago', { firstSeen: daysAgo(89) }],
		['available in 19 sessions', { sessions: sessions(19) }],
		['used in the window', { sessions: sessions(20, ['A#x']) }],
	])('E25: proposes nothing for a section %s', (_, options) => {
		seed(options)
		expect(reflect(['usage', 'eligible', '--run', runId]).eligible).toEqual([])
	})

	it('E26: withholds every section while a harness leaves the 90 days uncovered', () => {
		seed({ coveredFrom: daysAgo(60) })
		expect(reflect(['usage', 'eligible', '--run', runId])).toMatchObject({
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
		expect(reflect(['usage', 'eligible', '--run', runId]).eligible).toHaveLength(count)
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
		expect(reflect(['usage', 'eligible', '--run', runId])).toMatchObject({
			eligible: [],
			withheld: expect.stringContaining(reason),
		})
	})

	it('E24: leaves out a section the files no longer hold', () => {
		seed()
		reflect(['usage', 'count', '--run', runId], { input: { sections: ['B#y'], sessions: [] } })
		expect(reflect(['usage', 'eligible', '--run', runId]).eligible).toEqual([])
	})

	it('E25: counts a later use of a session first counted before the window', () => {
		seed()
		const old = { id: 'long', date: daysAgo(95), available: ['A#x'], used: [] }
		reflect(['usage', 'count', '--run', runId], { input: { sessions: [old] } })
		reflect(['usage', 'count', '--run', runId], { input: { sessions: [{ ...old, date: daysAgo(1), used: ['A#x'] }] } })
		expect(reflect(['usage', 'eligible', '--run', runId]).eligible).toEqual([])
	})

	it('E28: leaves a gap when the record no longer reaches the last covered span', () => {
		track()
		write({ usage: { coverage: { codex: [{ from: daysAgo(50), to: daysAgo(40), covered: true, citable: true }] } } })
		const span = reflect([
			'usage',
			'cover',
			'--harness',
			'codex',
			'--oldest',
			daysAgo(20),
			'--citable',
			'true',
			'--run',
			runId,
		]).span
		expect(span).toMatchObject({ from: daysAgo(20), to: NOW, covered: true })
	})

	it('E28: starts where the last span ended when the record still reaches back', () => {
		track()
		write({ usage: { coverage: { codex: [{ from: daysAgo(50), to: daysAgo(40), covered: true, citable: true }] } } })
		const span = reflect([
			'usage',
			'cover',
			'--harness',
			'codex',
			'--oldest',
			daysAgo(45),
			'--citable',
			'true',
			'--run',
			runId,
		]).span
		expect(span).toMatchObject({ from: daysAgo(40), to: NOW })
	})

	it('E29: counts only the days the usage instruction was loaded, and nothing with tracking off', () => {
		start()
		const input = { instructionSpans: [{ from: daysAgo(5), to: null }], sections: ['A#x'], sessions: sessions(80) }
		expect(reflect(['usage', 'count', '--run', runId], { input }).counted).toBe(0)
		expect(record().usage).toBeUndefined()
		track()
		expect(reflect(['usage', 'count', '--run', runId], { input }).counted).toBe(5)
		expect(reflect(['usage', 'cover', '--harness', 'codex', '--run', runId]).span.covered).toBe(true)
	})
})

describe('what 0.1.0 wrote as retro', () => {
	const states = () => path.join(env.XDG_STATE_HOME as string, 'self-improve')
	const config = () => path.join(env.XDG_CONFIG_HOME as string, 'self-improve')
	const text = (target: string) => readFileSync(target, 'utf8')
	/** A state folder and user setting as 0.1.0 left them, for this repository. */
	function leftBehind() {
		const key = path.basename(path.dirname(file('record')))
		put(path.join(states(), 'retro', key, 'record.json'), { version: 1, lastRun: daysAgo(1) })
		put(path.join(states(), 'retro', key, 'setting.json'), { frequencyDays: 30 })
		put(path.join(config(), 'retro.json'), { mode: 'offer' })
	}

	it('E63: moves the state folder and the user setting to the new name', () => {
		leftBehind()
		expect(record().lastRun).toBe(daysAgo(1))
		expect(reflect(['setting']).value).toMatchObject({ mode: 'offer', frequencyDays: 30 })
		expect(existsSync(path.join(states(), 'retro'))).toBe(false)
		expect(existsSync(path.join(config(), 'retro.json'))).toBe(false)
	})

	it('E63: leaves the old ones alone once the new ones exist', () => {
		put(path.join(states(), 'reflect', 'owner.json'), { version: 1, knowledgeStore: 'new' })
		put(path.join(states(), 'retro', 'owner.json'), { version: 1, knowledgeStore: 'old' })
		put(path.join(config(), 'reflect.json'), { mode: 'off' })
		put(path.join(config(), 'retro.json'), { mode: 'offer' })
		expect(owner().knowledgeStore).toBe('new')
		expect(reflect(['setting']).value.mode).toBe('off')
		expect(text(path.join(states(), 'retro', 'owner.json'))).toContain('old')
		expect(text(path.join(config(), 'retro.json'))).toContain('offer')
	})

	it('E63: a due check and an offer check use the old ones and move nothing', () => {
		leftBehind()
		expect(reflect(['offer', 'check']).may).toBe(true)
		expect(reflect(['due']).action).toBe('none')
		expect(existsSync(path.join(states(), 'reflect'))).toBe(false)
		expect(existsSync(path.join(config(), 'reflect.json'))).toBe(false)
	})

	it.skipIf(asRoot)('E64: goes on using the old ones where they cannot be moved', () => {
		leftBehind()
		chmodSync(states(), 0o555)
		chmodSync(config(), 0o555)
		try {
			expect(record().lastRun).toBe(daysAgo(1))
			expect(reflect(['setting']).value.mode).toBe('offer')
		} finally {
			chmodSync(states(), 0o755)
			chmodSync(config(), 0o755)
		}
	})

	it('E65: reads the old repository setting without moving it, and carries it into the first write', () => {
		const old = path.join(repo, '.agents', 'retro.json')
		put(old, { mode: 'offer' })
		expect(reflect(['setting']).from.mode).toBe('repo')
		expect(reflect(['setting']).value.mode).toBe('offer')
		expect(existsSync(path.join(repo, '.agents', 'reflect.json'))).toBe(false)
		reflect(['setting', 'set', '--layer', 'repo', '--frequency', '30'])
		expect(reflect(['setting']).value).toMatchObject({ mode: 'offer', frequencyDays: 30 })
		expect(JSON.parse(text(old))).toEqual({ mode: 'offer' })
	})

	it('E67: counts the lines between the old markers as a reflection', () => {
		const target = path.join(env.HOME as string, '.codex', 'sessions', 'past.jsonl')
		const lines = [
			{ payload: { cwd: repo } },
			{ text: 'self-improve:retro-run:0a1b2c3d' },
			{ text: 'what it found' },
			{ text: 'self-improve:retro-end:0a1b2c3d' },
			{ text: 'after' },
		]
		put(target, lines.map((l) => JSON.stringify(l)).join('\n'))
		expect(reflect(['sessions']).sessions[0].reflections).toEqual([{ from: 2, to: 4 }])
	})
})

describe('read positions', () => {
	const codex = (name: string) => path.join(env.HOME as string, '.codex', 'sessions', `${name}.jsonl`)
	const said = (text: string, days: number) => ({
		timestamp: daysAgo(days),
		type: 'response_item',
		payload: { type: 'message', role: 'user', content: [{ type: 'input_text', text }] },
	})
	/** A session of `count` messages of the owner's, each `size` characters, the last written `days` ago. */
	function sessionOf(name: string, count: number, { size = 10, days = 3 } = {}) {
		const lines = [{ timestamp: daysAgo(days), payload: { cwd: repo } }]
		for (let i = 1; i < count; i++) lines.push(said(`${i} ${'x'.repeat(size)}`, days) as never)
		put(codex(name), lines.map((l) => JSON.stringify(l)).join('\n'))
		return `codex:${codex(name)}`
	}
	const list = () => reflect(['sessions', '--run', runId])
	const unreadKeys = () => reflect(['sessions']).sessions.map((s: Mark) => s.key)
	/** A report that claims every listed line, however much was read. */
	function claimAll(listed: { sessions: Mark[]; memory: Mark[] }) {
		save()
		return report({ sessions: [...listed.sessions, ...listed.memory] })
	}

	it('E74: hands out the listed lines from where the last run stopped, with the owner’s words whole', () => {
		const key = sessionOf('one', 3, { size: 5000 })
		start()
		expect(read()).toMatchObject({ error: expect.stringContaining('sessions --run') })
		list()
		const [part] = readAll()
		expect(part).toMatchObject({ key, from: 0, to: 3, of: 3 })
		expect(JSON.stringify(part.lines[1].entry)).toContain('x'.repeat(5000))
		expect(read()).toMatchObject({ parts: [], more: { files: 0, lines: 0 } })
	})

	it('E74: cuts a long tool output, and says how much', () => {
		const output = { timestamp: daysAgo(3), payload: { type: 'function_call_output', output: 'y'.repeat(9000) } }
		const meta = { timestamp: daysAgo(3), payload: { cwd: repo } }
		put(codex('one'), [meta, output].map((l) => JSON.stringify(l)).join('\n'))
		start()
		list()
		const text = JSON.stringify(read().parts[0].lines[1].entry)
		expect(text).toContain('[8000 more characters]')
		expect(text.length).toBeLessThan(1500)
	})

	it('E75: marks only the sessions handed out, and lists the others again', () => {
		const one = sessionOf('one', 3)
		const two = sessionOf('two', 3)
		start()
		const listed = list()
		confirm(read('--key', one))
		const result = claimAll(listed)
		expect(result).toMatchObject({ marked: 1, overclaimed: [two], unread: [{ key: two, from: 0, to: 3 }] })
		expect(unreadKeys()).toEqual([two])
	})

	it('E75: marks part of a session only as far as it was handed out', () => {
		const key = sessionOf('one', 12, { size: 4000 })
		start()
		const listed = list()
		const page = read()
		const [part] = page.parts
		expect(part.to).toBeLessThan(12)
		expect(page.more).toEqual({ files: 1, lines: 12 - part.to })
		confirm(page)
		expect(claimAll(listed).unread).toEqual([{ key, from: part.to, to: 12 }])
		expect(reflect(['sessions']).sessions[0]).toMatchObject({ from: part.to, to: 12 })
		start()
		list()
		expect(read().parts[0]).toMatchObject({ from: part.to })
	})

	it('E75: marks nothing a run read without the script, such as only the corrections', () => {
		const keys = [sessionOf('one', 3), sessionOf('two', 3)]
		start()
		const result = claimAll(list())
		expect(result).toMatchObject({ marked: 0, overclaimed: keys })
		expect(unreadKeys()).toEqual(keys)
	})

	it('E75: marks a claim no further than it says, and nothing for a key it never listed', () => {
		const key = sessionOf('one', 3)
		start()
		list()
		readAll()
		save()
		const result = report({
			sessions: [
				{ key, to: 2 },
				{ key: 'codex:/elsewhere', to: 9 },
			],
		})
		expect(result).toMatchObject({ overclaimed: ['codex:/elsewhere'], unread: [{ key, from: 2, to: 3 }] })
		expect(record().sessions).toEqual({ [key]: 2 })
	})

	it('E81: counts a page only once its receipt is given back, and prints it again until then', () => {
		const key = sessionOf('one', 3)
		start()
		const listed = list()
		const page = read()
		expect(Object.keys(page).at(-1)).toBe('receipt')
		expect(read().parts).toEqual(page.parts)
		expect(read('--got', 'wrong')).toMatchObject({ error: expect.stringContaining('not the receipt') })
		// The receipt of a page that another replaced counts for nothing.
		expect(read('--got', page.receipt).error).toBeDefined()
		expect(claimAll(listed)).toMatchObject({ marked: 0, unread: [{ key, from: 0, to: 3 }] })
		start()
		const again = list()
		expect(confirm(read())).toEqual({ parts: [], more: { files: 0, lines: 0 } })
		expect(claimAll(again)).toMatchObject({ marked: 1, unread: [] })
	})

	it('E81: keeps every page small enough to be shown whole, one very long line included', () => {
		const meta = { timestamp: daysAgo(3), payload: { cwd: repo } }
		const huge = { type: 'user', content: Array.from({ length: 30 }, () => ({ text: '"'.repeat(9000) })) }
		put(codex('one'), [meta, huge, said('after', 3)].map((l) => JSON.stringify(l)).join('\n'))
		start()
		list()
		let page = read()
		const seen: number[] = []
		while (page.parts.length) {
			expect(JSON.stringify(page).length).toBeLessThan(20_000)
			seen.push(...page.parts.flatMap((part: Part) => part.lines.map((l) => l.n)))
			page = confirm(page)
		}
		expect(seen).toEqual([1, 2, 3])
	})

	it('E82: leaves the run’s own lines, from its start on, to a later run', () => {
		const key = sessionOf('one', 3)
		start()
		const text = readFileSync(codex('one'), 'utf8')
		put(
			codex('one'),
			[text, ...[`self-improve:reflect-run:${runId}`, 'reading'].map((t) => JSON.stringify(said(t, 1)))].join('\n'),
		)
		const listed = list()
		expect(listed.sessions).toMatchObject([{ key, to: 3 }])
		expect(readAll()).toMatchObject([{ key, to: 3, of: 3 }])
		expect(claimAll(listed)).toMatchObject({ marked: 1, unread: [] })
		expect(reflect(['sessions']).sessions).toMatchObject([{ key, from: 3, to: 5 }])
	})

	it('E83: leaves out the harness’s own lists, and keeps what the owner queued', () => {
		const slug = repo.replace(/[^a-zA-Z0-9]/g, '-')
		const attached = (attachment: object) => ({ type: 'attachment', cwd: repo, timestamp: daysAgo(3), attachment })
		const lines = [
			attached({ type: 'skill_listing', content: 's'.repeat(50_000) }),
			attached({ type: 'queued_command', prompt: 'use pnpm' }),
		]
		put(
			path.join(env.HOME as string, '.claude', 'projects', slug, 'a.jsonl'),
			lines.map((l) => JSON.stringify(l)).join('\n'),
		)
		start()
		list()
		const [first, second] = read().parts[0].lines
		expect(first.entry).toMatchObject({ attachment: { type: 'skill_listing', leftOut: expect.any(Number) } })
		expect(JSON.stringify(first).length).toBeLessThan(300)
		expect(second.entry).toMatchObject({ attachment: { prompt: 'use pnpm' } })
	})

	it('E76: marks a memory file only once every line of it was handed out', () => {
		const slug = repo.replace(/[^a-zA-Z0-9]/g, '-')
		const note = path.join(env.HOME as string, '.claude', 'projects', slug, 'memory', 'note.md')
		put(note, Array.from({ length: 30 }, () => 'z'.repeat(900)).join('\n'))
		start()
		const first = list()
		confirm(read())
		expect(claimAll(first)).toMatchObject({ marked: 0, unread: [{ key: `memory:${note}` }] })
		start()
		const again = list()
		readAll()
		expect(claimAll(again)).toMatchObject({ marked: 1, unread: [] })
		expect(reflect(['sessions']).memory).toEqual([])
	})

	it('E76: hands out a memory file again when it changed during the run', () => {
		const slug = repo.replace(/[^a-zA-Z0-9]/g, '-')
		const note = path.join(env.HOME as string, '.claude', 'projects', slug, 'memory', 'note.md')
		put(note, 'one')
		utimesSync(note, new Date(daysAgo(2)), new Date(daysAgo(2)))
		start()
		list()
		readAll()
		put(note, 'one\ntwo')
		const again = list()
		expect(claimAll(again)).toMatchObject({ marked: 0, unread: [{ key: `memory:${note}` }] })
	})

	/** Everything a record holds beside the read positions, as 0.3.0 wrote it. */
	const oldRecord = () => ({
		version: 1,
		lastRun: daysAgo(9),
		lastRaised: daysAgo(9),
		firstDueCheck: daysAgo(30),
		pulls: [1, 2],
		pullsReadAt: daysAgo(9),
		roots: [repo],
		decisions: [
			{ id: 'd1', date: daysAgo(9), outcome: 'rejected', friction: 'no', reason: 'none given', sources: [] },
			{
				id: 'd2',
				date: daysAgo(9),
				outcome: 'accepted',
				friction: 'yes',
				form: 'line',
				replaced: [],
				wrote: ['say it'],
				sources: [session('1')],
				models: [],
				harnesses: ['codex'],
				occasions: [{ session: '2', date: daysAgo(8), recurred: false }],
			},
		],
		waiting: [{ id: 'w', date: daysAgo(9), friction: 'a', form: 'check', evidence: [session('one')], recurrence: 1 }],
		singles: [{ id: 's', friction: 'b', date: daysAgo(9), source: [session('one')] }],
		handovers: [{ date: daysAgo(9), friction: 'c', change: 'd', to: 'e' }],
		failures: [],
		usage: { coverage: {}, sessions: [], sections: {} },
	})

	it('E77: reads and keeps a decision record 0.3.0 wrote', () => {
		const read03 = sessionOf('read', 3)
		const grown = sessionOf('grown', 5)
		put(file('record'), { ...oldRecord(), sessions: { [read03]: 3, [grown]: 2 } })
		const started = start()
		expect(started).toMatchObject({ readPulls: [1, 2], grades: [{ id: 'd2', grade: 'signal seen' }] })
		expect(started.waiting).toMatchObject([{ id: 'w' }])
		const listed = list()
		expect(listed.sessions).toMatchObject([{ key: grown, from: 2, to: 5 }])
		expect(readAll()).toMatchObject([{ key: grown, from: 2, to: 5 }])
		expect(claimAll(listed)).toMatchObject({ recorded: true, marked: 1, unread: [] })
		expect(record()).toMatchObject({ sessions: { [read03]: 3, [grown]: 5 }, decisions: oldRecord().decisions })
	})

	it('E78: reset lists every session again and changes nothing else', () => {
		const keys = [sessionOf('one', 3), sessionOf('two', 3)]
		put(file('record'), { ...oldRecord(), sessions: { [keys[0]]: 3, [keys[1]]: 3, 'codex:/gone': 8 } })
		expect(unreadKeys()).toEqual([])
		expect(reflect(['sessions', 'reset'])).toEqual({ reset: true, files: 3, kept: 0 })
		expect(unreadKeys()).toEqual(keys)
		expect(record()).toEqual({ ...oldRecord(), sessions: {} })
	})

	it('E78: reset since a date lists again, from the start, only what went on since then', () => {
		const older = sessionOf('older', 3, { days: 20 })
		const newer = sessionOf('newer', 3, { days: 2 })
		const resumed = sessionOf('resumed', 3, { days: 20 })
		const text = readFileSync(codex('resumed'), 'utf8')
		put(codex('resumed'), `${text}\n${JSON.stringify(said('later', 1))}`)
		put(file('record'), { ...oldRecord(), sessions: { [older]: 3, [newer]: 3, [resumed]: 4, 'codex:/gone': 8 } })
		const since = daysAgo(5).slice(0, 10)
		expect(reflect(['sessions', 'reset', '--since', since])).toEqual({ reset: true, files: 2, kept: 2 })
		expect(reflect(['sessions']).sessions.map((s: Mark & { from: number }) => [s.key, s.from])).toEqual([
			[newer, 0],
			[resumed, 0],
		])
		expect(record()).toEqual({ ...oldRecord(), sessions: { [older]: 3, 'codex:/gone': 8 } })
	})

	it('E79: resets nothing for an invalid date or an argument it does not know', () => {
		const key = sessionOf('one', 3)
		put(file('record'), { version: 1, sessions: { [key]: 3 } })
		for (const args of [
			['--since', 'yesterday'],
			['--since', '2026-02-30'],
			['--since', '06/01/2026'],
			['--since'],
			['--since='],
			['--sinse', '2026-06-01'],
			['2026-06-01'],
		]) {
			expect(reflect(['sessions', 'reset', ...args]), args.join(' ')).toMatchObject({ reset: false })
		}
		expect(record().sessions).toEqual({ [key]: 3 })
	})

	it('E79: leaves a record that cannot be read as it is', () => {
		put(file('record'), 'not json')
		expect(reflect(['sessions', 'reset'])).toMatchObject({ reset: false })
		expect(readFileSync(file('record'), 'utf8')).toBe('not json')
	})

	it('E75: marks nothing handed out after a position the owner reset meanwhile', () => {
		const key = sessionOf('one', 5)
		put(file('record'), { version: 1, sessions: { [key]: 2 } })
		start()
		const listed = list()
		readAll()
		reflect(['sessions', 'reset'])
		expect(claimAll(listed)).toMatchObject({ marked: 0, unread: [{ key, from: 0, to: 5 }] })
	})

	it('E80: counts a session read again once, and keeps a rejection', () => {
		sessionOf('one', 3)
		put(file('record'), oldRecord())
		reflect(['sessions', 'reset'])
		start()
		list()
		readAll()
		const result = save({ candidates: [{ joins: 'w', sightings: [session('one')] }] })
		expect(result.put).toMatchObject([{ id: 'w', recurrence: 1 }])
		report()
		expect(record().decisions).toEqual(oldRecord().decisions)
		expect(reflect(['offer', 'check']).declined).toMatchObject([{ id: 'd1' }])
	})
})

describe('the usage instruction at run save', () => {
	const instruction = { friction: 'uses are not named', form: 'usage-instruction', sightings: [] }
	const tracking = () => reflect(['setting', 'set', '--usage', 'on'])
	const other = line('flaky tests', ['s1', 's2'])

	it('E84 refuses a save that leaves the usage instruction out, and takes the corrected one with nothing lost', () => {
		tracking()
		start('--unattended')
		const refused = save({ candidates: [other] })
		expect(refused).toMatchObject({ saved: false, reason: expect.stringContaining('usage-instruction') })
		expect(refused.stop).toBeUndefined()
		expect(record()?.waiting ?? []).toEqual([])
		const saved = save({ candidates: [other, instruction] })
		expect(saved.saved).toBe(true)
		expect(record().waiting.map((w: { form: string }) => w.form)).toEqual(['line', 'usage-instruction'])
	})

	it('E84 refuses a save of an attended run too', () => {
		tracking()
		start()
		expect(save({ candidates: [] }).saved).toBe(false)
	})

	it.each(['loaded', 'declined'])('E85 takes a save that states it %s', (usageInstruction) => {
		tracking()
		start('--unattended')
		expect(save({ candidates: [other], usageInstruction }).saved).toBe(true)
	})

	it('E85 takes a save while the usage instruction waits, or once it was declined', () => {
		tracking()
		start('--unattended')
		save({ candidates: [instruction] })
		report()
		start('--unattended')
		expect(save().saved).toBe(true)
		const { id } = record().waiting[0]
		answer({ decisions: [{ waiting: id, outcome: 'rejected', reason: 'none given' }], answered: [id] })
		start('--unattended')
		expect(save().saved).toBe(true)
	})

	it('E85 refuses when the waiting usage instruction is dropped by the same save', () => {
		tracking()
		start('--unattended')
		save({ candidates: [instruction] })
		report()
		start('--unattended')
		expect(save({ drop: [record().waiting[0].id] }).saved).toBe(false)
	})

	it('E86 refuses nothing with usage tracking off', () => {
		start('--unattended')
		expect(save({ candidates: [other] }).saved).toBe(true)
	})

	it('E86 refuses nothing in a run for one lesson', () => {
		tracking()
		start('--one')
		expect(save({ candidates: [other] }).saved).toBe(true)
	})
})

describe('a contradicted change at run save', () => {
	const contradict = (over: object = {}) =>
		write({
			decisions: [
				{
					id: 'd1',
					outcome: 'accepted',
					form: 'line',
					friction: 'npm test fails here',
					sources: [session('0')],
					occasions: [{ session: '1', date: daysAgo(2), recurred: true }],
					...over,
				},
			],
		})
	const check = { friction: 'npm test fails here', form: 'check', earlier: ['d1'], sightings: [session('1')] }
	const revert = { ...check, form: 'revert' }
	const refused = { saved: false, reason: expect.stringContaining('d1') }

	it.each([
		['a check', [check]],
		['a check that names no earlier decision', [{ ...check, earlier: undefined }]],
		['nothing', []],
	])('E87 refuses a save that proposes %s, and takes the corrected one with nothing lost', (_, candidates) => {
		contradict()
		start('--unattended')
		const result = save({ candidates })
		expect(result).toMatchObject(refused)
		expect(result.stop).toBeUndefined()
		expect(record().waiting ?? []).toEqual([])
		expect(save({ candidates: [revert] }).saved).toBe(true)
	})

	it.each(['revert', 'replace'])('E87 ties a %s to the change, through to its decision', (form) => {
		contradict()
		start()
		const [put] = save({ candidates: [{ ...check, form }] }).put
		expect(put).toMatchObject({ undoes: ['d1'], contradictions: 1 })
		answer({ decisions: [{ waiting: put.id, outcome: 'rejected', reason: 'none given' }], answered: [put.id] })
		expect(record().decisions[1]).toMatchObject({ outcome: 'rejected', undoes: ['d1'] })
	})

	it('E87 refuses a revert that names no decision', () => {
		contradict()
		start('--unattended')
		expect(save({ candidates: [{ ...revert, friction: 'other', earlier: [] }] })).toMatchObject(refused)
	})

	it('E88 takes a save while the revert waits, or once it was declined', () => {
		contradict()
		start('--unattended')
		save({ candidates: [{ ...revert, friction: 'undo it' }] })
		report()
		start('--unattended')
		expect(save().saved).toBe(true)
		const { id } = record().waiting[0]
		answer({ decisions: [{ waiting: id, outcome: 'rejected', reason: 'none given' }], answered: [id] })
		start('--unattended')
		expect(save().saved).toBe(true)
	})

	it('E88 refuses when the same save drops the waiting revert', () => {
		contradict()
		start('--unattended')
		save({ candidates: [revert] })
		report()
		start('--unattended')
		expect(save({ drop: [record().waiting[0].id] })).toMatchObject(refused)
	})

	it('E88 asks again for a revert an unattended run dropped, and takes it back by naming it', () => {
		contradict()
		write({
			singles: [{ id: 's', friction: 'undo it', form: 'revert', undoes: ['d1'], dropped: NOW, source: [] }],
		})
		start('--unattended')
		expect(save()).toMatchObject(refused)
		const back = save({ candidates: [{ ...revert, friction: 'undo it', earlier: ['s'] }] })
		expect(back.put[0]).toMatchObject({ undoes: ['d1'], contradictions: 1 })
	})

	it('E88 takes a waiting or declined revert an earlier version saved untied, under the same friction', () => {
		contradict()
		write({ waiting: [{ id: 'w', friction: 'npm test fails here', form: 'revert', evidence: [] }] })
		start('--unattended')
		expect(save().saved).toBe(true)
		write({ waiting: [] })
		const declined = { id: 'w', outcome: 'rejected', form: 'replace', friction: 'npm test fails here' }
		write({ decisions: [...record().decisions, declined] })
		start('--unattended')
		expect(save().saved).toBe(true)
	})

	it('E88 ties an untied waiting revert when a candidate joins it', () => {
		contradict()
		write({ waiting: [{ id: 'w', friction: 'undo it', form: 'revert', evidence: [session('1')] }] })
		start('--unattended')
		expect(save()).toMatchObject(refused)
		expect(save({ candidates: [{ joins: 'w', earlier: ['d1'] }] }).saved).toBe(true)
		report()
		expect(record().waiting[0].undoes).toEqual(['d1'])
	})

	it('E88 is not satisfied by a contradicted replacement itself', () => {
		contradict({ form: 'replace' })
		start('--unattended')
		expect(save()).toMatchObject(refused)
	})

	it.each([
		['seen', { occasions: [{ session: '1', date: NOW, recurred: false }] }],
		['not told yet', { occasions: [] }],
		['already replaced', { outcome: 'replaced' }],
	])('E89 asks nothing for a change whose signal is %s', (_, over) => {
		contradict(over)
		start('--unattended')
		expect(save().saved).toBe(true)
	})

	it('E89 asks nothing of a run for one lesson', () => {
		contradict()
		start('--one')
		expect(save({ candidates: [line('flaky tests', ['s1', 's2'])] }).saved).toBe(true)
	})
})

describe('pull requests and memories', () => {
	const recurrenceOf = (sightings: object[]) => {
		start()
		save({ candidates: [{ friction: 'npm installs', form: 'check', change: 'add a lint rule', sightings }] })
		return (record().waiting[0] ?? record().singles[0]).recurrence as number
	}
	const pull = (over: object = {}) => ({ pull: 7, harness: 'github', date: daysAgo(3), paraphrase: 'review', ...over })
	const memory = (key: string, over: object = {}) => ({
		memory: key,
		harness: 'claude-code',
		date: daysAgo(3),
		paraphrase: 'noted',
		...over,
	})

	it('E90: counts a merged pull request and the session that did its work once', () => {
		expect(recurrenceOf([session('s1'), pull({ session: 's1' }), session('s2')])).toBe(2)
	})

	it('E90: counts a merged pull request with no known session on its own', () => {
		expect(recurrenceOf([session('s1'), pull(), pull()])).toBe(2)
	})

	it('E91: adds nothing for a memory beside a counted session', () => {
		expect(recurrenceOf([session('s1'), memory('memory:a.md'), session('memory:b.md')])).toBe(1)
	})

	it('E91: counts the memories of one harness once where no session shows the friction', () => {
		expect(recurrenceOf([memory('memory:a.md'), memory('memory:b.md')])).toBe(1)
	})

	const span = { firstCommit: daysAgo(6), merged: daysAgo(2) }

	it.each([
		['between', daysAgo(4), 1],
		['on the day of the first commit', daysAgo(6), 1],
		['on the day of the merge', daysAgo(2), 1],
		['before the first commit', daysAgo(7), 2],
		['after the merge', daysAgo(1), 2],
		['begun before the first commit and going on past it', daysAgo(7), 1, { started: daysAgo(7), ended: daysAgo(5) }],
		['begun before the first commit and ended before it', daysAgo(7), 2, { started: daysAgo(9), ended: daysAgo(7) }],
	])('E96: an unidentified pull request beside a session %s', (_, date, recurrence, ran: object = {}) => {
		expect(recurrenceOf([session('s1', { date, ...ran }), pull(span)])).toBe(recurrence)
		expect(record().waiting?.[0]?.evidence ?? record().singles[0].source).toHaveLength(2)
	})

	it('E97: keeps a memory and a pull request it does not count, in the proposal and in the decision', () => {
		start()
		const saved = save({
			candidates: [
				{
					friction: 'npm installs',
					form: 'check',
					change: 'add a lint rule',
					sightings: [session('s1'), session('s2'), memory('memory:a.md'), pull(span)],
				},
			],
		})
		expect(saved.put[0].recurrence).toBe(2)
		expect(saved.put[0].evidence).toHaveLength(4)
		const id = saved.put[0].id
		answer({ decisions: [{ waiting: id, outcome: 'rejected' }], answered: [id] })
		expect(record().decisions[0].sources.map((s: { paraphrase: string }) => s.paraphrase)).toEqual([
			'seen in s1',
			'seen in s2',
			'noted',
			'review',
		])
	})
})

describe('a different repository in the same folder', () => {
	const commit = () =>
		execFileSync(
			'git',
			['-c', 'user.name=t', '-c', 'user.email=t@example.com', 'commit', '-qm', `c${Math.random()}`, '--allow-empty'],
			{ cwd: repo },
		)
	const reclone = (from?: string) => {
		rmSync(repo, { recursive: true, force: true })
		execFileSync('git', from ? ['clone', '-q', from, repo] : ['init', '-q', repo])
	}

	it('E94: starts a new record, inbox included, and leaves the old one on disk', () => {
		commit()
		write({ lastRun: daysAgo(2) })
		reflect(['inbox', 'add', '--lesson', 'use pnpm', '--evidence', 'ran npm install', '--session', 's1'])
		const old = file('record')
		reclone()
		commit()
		expect(record()).toEqual({ version: 1 })
		expect(reflect(['inbox', 'list']).entries).toEqual([])
		write({ lastRun: daysAgo(1) })
		expect(file('record')).not.toBe(old)
		expect(JSON.parse(readFileSync(old, 'utf8')).lastRun).toBe(daysAgo(2))
		expect(record().lastRun).toBe(daysAgo(1))
	})

	it('E94: keeps the record for another clone that shares a first commit', () => {
		commit()
		const origin = path.join(base, 'origin')
		execFileSync('git', ['clone', '-q', repo, origin])
		write({ lastRun: daysAgo(2) })
		reclone(origin)
		commit()
		expect(record().lastRun).toBe(daysAgo(2))
	})

	it('E94: keeps the record for a shallow clone, which does not hold the first commit', () => {
		commit()
		commit()
		const origin = path.join(base, 'origin')
		execFileSync('git', ['clone', '-q', repo, origin])
		write({ lastRun: daysAgo(2) })
		rmSync(repo, { recursive: true, force: true })
		execFileSync('git', ['clone', '-q', '--depth', '1', `file://${origin}`, repo])
		expect(record().lastRun).toBe(daysAgo(2))
	})
})

describe('a git repository that holds the records', () => {
	const folder = () => path.join(env.XDG_STATE_HOME as string, 'self-improve', 'reflect')
	const excludes = () => [expect.stringContaining(`exclude ${realpathSync(folder())} from it`)]
	const init = (dir: string) => {
		mkdirSync(dir, { recursive: true })
		execFileSync('git', ['init', '-q', dir])
	}

	it('E95: tells the one folder of the records when a run writes the decision record', () => {
		init(env.XDG_STATE_HOME as string)
		start()
		expect(save().notices).toEqual(expect.arrayContaining(excludes()))
		expect(report().notices).toEqual(expect.arrayContaining(excludes()))
		const declined = reflect(['offer', 'decline'], { input: { friction: 'x', session: 's1' } })
		expect(declined.notices).toEqual(expect.arrayContaining(excludes()))
		expect(existsSync(file('record'))).toBe(true)
		expect(path.dirname(path.dirname(file('record')))).toBe(folder())
	})

	it('E95: tells it for a repository rooted anywhere above the folder, such as at the home folder', () => {
		env.XDG_STATE_HOME = path.join(env.HOME as string, '.local', 'state')
		init(env.HOME as string)
		start()
		expect(save().notices).toEqual(excludes())
	})

	it('E95: says nothing of it where no repository holds the folder, a home repository apart from it included', () => {
		init(env.HOME as string)
		start()
		expect(save().notices).toEqual([])
		expect(report().notices.join(' ')).not.toContain('exclude')
	})
})

describe('what a session still on 0.1.0 writes after the move', () => {
	const retro = () => path.join(env.XDG_STATE_HOME as string, 'self-improve', 'retro')
	const entry = { id: 'old1', lesson: 'use pnpm', evidence: 'ran npm install', status: 'open', date: '2026-06-29' }

	/** Records kept under the new name, and a session still on 0.1.0 writing under the old one. */
	function writtenAfter() {
		write({ lastRun: daysAgo(2) })
		const key = path.basename(path.dirname(file('record')))
		put(path.join(retro(), key, 'record.json'), { version: 1, lastRun: daysAgo(1) })
		put(path.join(retro(), key, 'inbox', 'old1.json'), entry)
		put(path.join(retro(), key, 'inbox.json'), { version: 1, entries: [{ ...entry, id: 'old2', status: 'proposed' }] })
		return key
	}

	it('E93: reads only its open lessons, and names the records it did not read', () => {
		const key = writtenAfter()
		expect(reflect(['inbox', 'list']).entries.map((e: { id: string }) => e.id)).toEqual(['old1'])
		expect(record().lastRun).toBe(daysAgo(2))
		expect(start().oldRecords).toEqual([path.join(retro(), key, 'record.json')])
		expect(save({ droppedEntries: ['old1'] }).saved).toBe(true)
		expect(report().notices.join(' ')).toContain(path.join(retro(), key, 'record.json'))
	})

	it('E93: closes a lesson under the new name and leaves the old one as it is', () => {
		const key = writtenAfter()
		const old = path.join(retro(), key, 'inbox', 'old1.json')
		const before = readFileSync(old, 'utf8')
		start()
		save({ droppedEntries: ['old1'] })
		expect(report().closed).toEqual(['old1'])
		expect(reflect(['inbox', 'list']).entries).toEqual([])
		expect(readFileSync(old, 'utf8')).toBe(before)
	})
})

describe('skill usage', () => {
	const projects = () => path.join(env.HOME as string, '.claude', 'projects')
	const slug = () => realpathSync(repo).replace(/[^a-zA-Z0-9]/g, '-')
	const transcript = (id: string, days: number, ...messages: object[]) =>
		put(
			path.join(projects(), slug(), `${id}.jsonl`),
			[{ type: 'user', message: { role: 'user', content: 'hi' } }, ...messages]
				.map((m) => JSON.stringify({ cwd: realpathSync(repo), timestamp: daysAgo(days), ...m }))
				.join('\n'),
		)
	const call = (name: string, input: object) => ({
		type: 'assistant',
		message: { role: 'assistant', content: [{ type: 'tool_use', name, input }] },
	})
	const typed = (content: string) => ({ type: 'user', message: { role: 'user', content } })
	const commit = () => {
		execFileSync('git', ['add', '-A'], { cwd: repo })
		execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'skills'], { cwd: repo })
	}
	const skillAt = (at: string, name: string, head = '') =>
		put(path.join(repo, at, name, 'SKILL.md'), `---\nname: ${name}\n${head}---\n${name}\n`)
	/** A committed skill written here and marked internal, which may be proposed. */
	function skill(name: string) {
		skillAt('.claude/skills', name, 'metadata:\n  internal: true\n')
		commit()
	}
	/** A plugin the repository's settings enable, installed with these files. */
	function plugin(name: string, files: Record<string, unknown>) {
		const dir = path.join(base, 'plugins', name)
		put(path.join(dir, '.claude-plugin', 'plugin.json'), { name })
		for (const [at, content] of Object.entries(files)) put(path.join(dir, at), content)
		const settings = path.join(repo, '.claude', 'settings.json')
		const enabled = existsSync(settings) ? JSON.parse(readFileSync(settings, 'utf8')).enabledPlugins : {}
		put(settings, { enabledPlugins: { ...enabled, [`${name}@mk`]: true } })
		const manifest = path.join(env.HOME as string, '.claude', 'plugins', 'installed_plugins.json')
		const all = existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')).plugins : {}
		put(manifest, { version: 2, plugins: { ...all, [`${name}@mk`]: [{ installPath: dir }] } })
	}
	const tracking = () => put(path.join(repo, '.agents', 'reflect.json'), { skillTracking: 'on' })
	const usage = () => reflect(['usage', 'skills', '--run', runId])
	/** A record of 120 days of counting, with 20 sessions each skill was available to and not used in. */
	function history(keys: string[], over: object = {}) {
		write({
			usage: {
				coverage: {},
				sessions: [],
				sections: {},
				skills: {
					countingSince: daysAgo(120),
					coverage: { 'claude-code': [{ from: daysAgo(120), to: daysAgo(3), covered: true, loads: 'recorded' }] },
					skills: Object.fromEntries(keys.map((key) => [key, { firstSeen: daysAgo(120) }])),
					declined: {},
					sessions: Array.from({ length: 20 }, (_, i) => ({
						id: `old${i}`,
						date: daysAgo(40 + i),
						available: keys,
						used: [],
					})),
					...over,
				},
			},
		})
		transcript('recent', 4)
	}
	const eligible = () => usage().eligible.map((e: { section: string }) => e.section)

	it('E98: counts no use and proposes no skill with skill tracking off', () => {
		skill('deploy')
		history(['deploy'])
		write({ usage: {} })
		transcript('s', 1, call('Skill', { skill: 'deploy' }))
		start()
		expect(usage()).toMatchObject({ tracking: 'off', eligible: [], withheld: 'skill tracking is off' })
		save()
		report()
		expect(record().usage?.skills).toBeUndefined()
	})

	it('E98: counts each way a session record shows a load, and nothing that only lists or reflects', () => {
		for (const name of ['tool', 'slash', 'read', 'shell', 'listed', 'reflected']) skill(name)
		tracking()
		transcript(
			's1',
			1,
			call('Skill', { skill: 'tool' }),
			typed('<command-name>/slash</command-name>'),
			call('Read', { file_path: '/x/.claude/skills/read/SKILL.md' }),
			call('Bash', { command: 'cat .claude/skills/shell/SKILL.md' }),
			{ type: 'attachment', attachment: { type: 'skill_listing', content: '<command-name>/listed</command-name>' } },
			typed('self-improve:reflect-run:0123abcd'),
			call('Skill', { skill: 'reflected' }),
			typed('self-improve:reflect-end:0123abcd'),
		)
		start()
		usage()
		save()
		report()
		const counted = record().usage.skills.sessions.find((s: { id: string }) => s.id === 's1')
		expect(counted.used.sort()).toEqual(['read', 'shell', 'slash', 'tool'])
	})

	it('E100: proposes a skill unused long enough, and saves no other skill deletion', () => {
		skill('deploy')
		skill('release')
		tracking()
		history(['deploy', 'release'])
		transcript('new', 2, call('Skill', { skill: 'release' }))
		start()
		const found = usage()
		expect(found.eligible).toMatchObject([{ section: 'skill:deploy', uses: 0, describeAs: 'not cited' }])
		const deletion = { friction: 'deploy is unused', form: 'delete', section: 'skill:release', sightings: [] }
		expect(save({ candidates: [deletion] })).toMatchObject({ saved: false })
		const saved = save({ candidates: [{ ...deletion, section: 'skill:deploy' }] })
		expect(saved.put).toHaveLength(1)
		answer({
			decisions: [{ waiting: saved.put[0].id, outcome: 'rejected' }],
			answered: [saved.put[0].id],
			declined: ['skill:deploy'],
		})
		report()
		start()
		expect(eligible()).toEqual([])
	})

	it('E102: saves nothing with skill tracking on until the skills were checked', () => {
		tracking()
		start()
		expect(save()).toMatchObject({ saved: false, reason: expect.stringContaining('usage skills') })
	})

	it('E102: drops a waiting skill deletion once it no longer qualifies', () => {
		skill('deploy')
		write({ waiting: [{ id: 'w', friction: 'unused', form: 'delete', section: 'skill:deploy', evidence: [] }] })
		start()
		expect(save().put).toEqual([])
	})

	it.each([[['--unattended']], [[]]])('E102: keeps a waiting skill deletion a run %j found in the files', (flags) => {
		skill('deploy')
		write({ waiting: [{ id: 'w', friction: 'unused', form: 'delete', section: 'skill:deploy', evidence: [] }] })
		start(...flags)
		usage()
		expect(save({ inFiles: ['w'] }).dropped).toEqual([])
	})

	it('E105: records an approved removal of a link alone', () => {
		skillAt('skills', 'linked')
		mkdirSync(path.join(repo, '.claude', 'skills'), { recursive: true })
		const link = path.join(repo, '.claude', 'skills', 'linked')
		symlinkSync(path.join(repo, 'skills', 'linked'), link)
		tracking()
		commit()
		history(['linked'])
		start()
		usage()
		const deletion = { friction: 'linked is unused', form: 'delete', section: 'skill:linked', sightings: [] }
		const id = save({ candidates: [deletion] }).put[0].id
		rmSync(link)
		const decision = { waiting: id, outcome: 'accepted', replaced: ['.claude/skills/linked'], wrote: [] }
		expect(answer({ decisions: [decision], answered: [id] }).written).toBe(true)
	})

	it('E103: proposes a plugin of skills only as its whole install, and leaves one that brings more', () => {
		plugin('pure', { 'skills/a/SKILL.md': '', 'skills/b/SKILL.md': '', 'README.md': '' })
		plugin('hooked', { 'skills/c/SKILL.md': '', 'hooks/hooks.json': {} })
		plugin('commands', { 'skills/d/SKILL.md': '', 'commands/go.md': '' })
		plugin('noskills', { 'hooks/hooks.json': {} })
		plugin('gone', {})
		rmSync(path.join(base, 'plugins', 'gone'), { recursive: true })
		tracking()
		history(['pure:a', 'pure:b', 'hooked:c', 'commands:d'])
		start()
		const found = usage()
		expect(found.eligible).toMatchObject([{ section: 'install:pure@mk', skills: ['pure:a', 'pure:b'] }])
		expect(found.kept).toEqual([
			{ install: 'install:hooked@mk', reason: 'it also brings hooks' },
			{ install: 'install:commands@mk', reason: 'it also brings commands' },
			{ install: 'install:gone@mk', reason: 'its contents cannot be found' },
		])
		transcript('new', 2, call('Skill', { skill: 'pure:a' }))
		expect(usage()).toMatchObject({ eligible: [] })
	})

	const countedIn = (id: string) => record().usage.skills.sessions.find((s: { id: string }) => s.id === id)
	const finish = () => {
		save()
		report()
	}

	it('E155: counts what follows a reflection that never reported, and hides this run reads', () => {
		skill('deploy')
		skill('release')
		tracking()
		transcript('s', 1, typed('self-improve:reflect-run:0123abcd'), call('Skill', { skill: 'deploy' }))
		start()
		put(
			path.join(projects(), slug(), 'now', 'subagents', 'a.jsonl'),
			JSON.stringify({ cwd: realpathSync(repo), timestamp: daysAgo(0), ...call('Skill', { skill: 'release' }) }),
		)
		transcript('now', 0, typed(`self-improve:reflect-run:${runId}`))
		usage()
		finish()
		expect(countedIn('s').used).toEqual(['deploy'])
		expect(countedIn('now').used).toEqual([])
	})

	it('E156: takes a session as evidence only for the skills its harness loads', () => {
		skillAt('.codex/skills', 'elsewhere', 'metadata:\n  internal: true\n')
		skill('deploy')
		tracking()
		history(['deploy', 'elsewhere'], { sessions: [] })
		start()
		usage()
		finish()
		expect(countedIn('recent').available).toEqual(['deploy'])
	})

	it.each([
		['a skills folder nested a level down', 'skills/group/c/SKILL.md'],
		['its documents folder', 'docs/c/SKILL.md'],
	])('E157: keeps a plugin that holds a skill in %s', (_, at) => {
		plugin('mixed', { 'skills/a/SKILL.md': '', [at]: '' })
		tracking()
		history(['mixed:a'])
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [{ install: 'install:mixed@mk' }] })
	})

	it('E158: counts a use under a differently named link for its target', () => {
		skillAt('.agents/skills', 'real')
		skillAt('skills', 'shipped')
		mkdirSync(path.join(repo, '.claude', 'skills'), { recursive: true })
		symlinkSync(path.join(repo, '.agents', 'skills', 'real'), path.join(repo, '.claude', 'skills', 'alias'))
		symlinkSync(path.join(repo, 'skills', 'shipped'), path.join(repo, '.claude', 'skills', 'other'))
		tracking()
		transcript('s', 1, call('Skill', { skill: 'alias' }), call('Read', { file_path: '/x/skills/shipped/SKILL.md' }))
		start()
		usage()
		finish()
		expect(countedIn('s').used.sort()).toEqual(['alias', 'other', 'real'])
	})

	it('E159: keeps a use of a skill that was absent when it was counted', () => {
		tracking()
		history(['deploy'])
		transcript('s', 1, call('Skill', { skill: 'deploy' }))
		start()
		usage()
		finish()
		rmSync(path.join(projects(), slug(), 's.jsonl'))
		skill('deploy')
		start()
		expect(eligible()).toEqual([])
	})

	it.each([['acme/tools@deploy'], ['acme/tools/deploy'], ['acme/tools#deploy']])(
		'E160: reads a dependency written as %s in a user skill',
		(form) => {
			skill('deploy')
			put(path.join(env.HOME as string, '.claude', 'skills', 'mine', 'SKILL.md'), `---\ndependencies: [${form}]\n---\n`)
			tracking()
			history(['deploy'])
			start()
			expect(usage()).toMatchObject({ eligible: [], kept: [{ install: 'skill:deploy' }] })
		},
	)

	it('E161: leaves a gap that one session started long ago does not cover', () => {
		skill('deploy')
		tracking()
		history(['deploy'], {
			coverage: { 'claude-code': [{ from: daysAgo(120), to: daysAgo(40), covered: true, loads: 'recorded' }] },
		})
		transcript('resumed', 100, { ...typed('again'), timestamp: daysAgo(2) })
		start()
		expect(usage()).toMatchObject({ eligible: [], withheld: expect.stringContaining('not fully covered') })
	})

	it('E162: keeps a plugin with experimental components', () => {
		plugin('trial', { 'skills/a/SKILL.md': '' })
		put(path.join(base, 'plugins', 'trial', '.claude-plugin', 'plugin.json'), {
			name: 'trial',
			experimental: { themes: './themes.json' },
		})
		tracking()
		history(['trial:a'])
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [{ reason: 'it also brings experimental' }] })
	})

	it.each([
		['cat .claude/skills/*/SKILL.md'],
		['head .claude/skills/dep?oy/SKILL.md'],
		['cat skills/{deploy,x}/SKILL.md'],
		['cat .claude/skills/*/*.md'],
	])('E163: counts the glob read `%s`', (command) => {
		skill('deploy')
		tracking()
		history(['deploy'])
		transcript('s', 1, call('Bash', { command }))
		start()
		expect(eligible()).toEqual([])
	})

	it('E164: starts a skill over once it was seen gone', () => {
		tracking()
		history(['deploy'])
		start()
		usage()
		finish()
		skill('deploy')
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [] })
		finish()
		expect(Date.parse(record().usage.skills.skills.deploy.firstSeen)).toBeGreaterThan(Date.parse(daysAgo(1)))
		// Ninety days on, the sessions from before it came back are no evidence that it goes unused.
		const later = record()
		later.usage.skills.skills.deploy.firstSeen = daysAgo(91)
		later.usage.skills.sessions = later.usage.skills.sessions.map((s: object, i: number) => ({
			...s,
			date: daysAgo(92 + i),
		}))
		write(later)
		start()
		expect(eligible()).toEqual([])
		finish()
	})

	it('E165: names no settings file that turns the plugin off', () => {
		plugin('pure', { 'skills/a/SKILL.md': '' })
		put(path.join(repo, '.claude', 'settings.json'), { enabledPlugins: { 'pure@mk': false } })
		put(path.join(repo, '.claude', 'settings.local.json'), { enabledPlugins: { 'pure@mk': true } })
		tracking()
		history(['pure:a'])
		start()
		expect(usage().eligible).toMatchObject([{ settings: ['.claude/settings.local.json'] }])
	})

	it('E165: names the settings files that enable a plugin it proposes', () => {
		plugin('pure', { 'skills/a/SKILL.md': '' })
		put(path.join(repo, '.claude', 'settings.local.json'), { enabledPlugins: { 'pure@mk': true } })
		tracking()
		history(['pure:a'])
		start()
		expect(usage().eligible).toMatchObject([{ settings: ['.claude/settings.json', '.claude/settings.local.json'] }])
	})

	it.each([
		[
			'a CI workflow',
			'.github/workflows/ci.yml',
			'jobs:\n  a:\n    steps:\n      - run: ./.claude/skills/deploy/go.sh\n',
		],
		['a package.json script', 'package.json', '{"scripts":{"ship":"claude -p /deploy"}}'],
		['a script file', 'tools/ship.sh', 'bash "$SKILLS/deploy/go.sh"\n'],
		['a hook script', '.husky/pre-push', 'run-skill deploy\n'],
		['a settings hook', '.claude/settings.local.json', '{"hooks":{"Stop":[{"hooks":[{"command":"x deploy"}]}]}}'],
	])('E166: keeps a skill that only %s uses', (_, file, text) => {
		skill('deploy')
		skill('spare')
		put(path.join(repo, ...file.split('/')), text)
		tracking()
		history(['deploy', 'spare'])
		start()
		expect(eligible()).toEqual(['skill:spare'])
		expect(usage().keptLine).toContain('1 named by a script or CI job')
		expect(usage().keptLine).not.toContain('deploy')
		expect(usage().eligible[0].say).toContain('outside this repository')
	})

	it('E166: does not count a mention in the skill folder, a document, or a longer name', () => {
		skill('deploy')
		put(path.join(repo, '.claude', 'skills', 'deploy', 'go.sh'), '# deploy\n')
		put(path.join(repo, 'docs', 'deploy.md'), 'run deploy\n')
		put(path.join(repo, 'package.json'), '{"name":"deploy","scripts":{"a":"deploy-all"}}')
		commit()
		tracking()
		history(['deploy'])
		start()
		expect(eligible()).toEqual(['skill:deploy'])
	})

	it('E166: keeps a plugin whose skill a CI workflow names', () => {
		plugin('pure', { 'skills/a/SKILL.md': '' })
		put(path.join(repo, '.github', 'workflows', 'ci.yml'), 'run: claude -p /pure:a\n')
		tracking()
		history(['pure:a'])
		start()
		expect(eligible()).toEqual([])
	})

	it('E105: takes `internal` only directly under `metadata`', () => {
		skillAt('.claude/skills', 'nested', 'metadata:\n  other:\n    internal: true\n')
		skillAt('.claude/skills', 'later', 'metadata:\n  owner: me\n\n  internal: true\n')
		commit()
		tracking()
		history(['nested', 'later'])
		start()
		expect(eligible()).toEqual(['skill:later'])
	})

	it('E104: counts skills where an agents folder is a file or holds a dead link', () => {
		skill('deploy')
		put(path.join(repo, '.claude', 'agents'), '')
		mkdirSync(path.join(repo, '.github', 'agents'), { recursive: true })
		symlinkSync(path.join(repo, 'gone'), path.join(repo, '.github', 'agents', 'gone.md'))
		tracking()
		history(['deploy'])
		start()
		expect(eligible()).toEqual(['skill:deploy'])
	})

	it.each([['.claude'], ['.github']])('E104: leaves a skill an agent definition under %s preloads', (folder) => {
		skill('deploy')
		put(path.join(repo, folder, 'agents', 'team', 'ops.md'), '---\nname: ops\nskills:\n  - deploy\n---\n')
		tracking()
		history(['deploy'])
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [{ install: 'skill:deploy' }] })
		expect(usage().keptLine).toContain('1 preloaded by agents')
	})

	it('E105: proposes only the link or the exact copy of a skill kept elsewhere in the repository', () => {
		skillAt('skills', 'linked')
		skillAt('skills', 'copied')
		skillAt('.claude/skills', 'copied')
		skillAt('.claude/skills', 'own')
		skillAt(path.join('..', 'outside'), 'away')
		symlinkSync(path.join(repo, 'skills', 'linked'), path.join(repo, '.claude', 'skills', 'linked'))
		symlinkSync(path.join(repo, '..', 'outside', 'away'), path.join(repo, '.claude', 'skills', 'away'))
		tracking()
		commit()
		history(['linked', 'copied', 'own', 'away'])
		start()
		const found = usage()
		expect(found.eligible).toMatchObject([
			{ section: 'skill:copied', remove: ['.claude/skills/copied'] },
			{ section: 'skill:linked', remove: ['.claude/skills/linked'] },
		])
		expect(found.keptLine).toBe(
			'2 unused skills kept: 1 linked outside the repository, 1 written here. Ask for the list.',
		)
	})

	it('E105: judges a skill behind a linked parent folder where it really is', () => {
		skillAt('skills', 'shipped')
		mkdirSync(path.join(repo, '.claude'), { recursive: true })
		symlinkSync(path.join(repo, 'skills'), path.join(repo, '.claude', 'skills'))
		tracking()
		commit()
		history(['shipped'])
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [{ install: 'skill:shipped' }] })
	})

	it.each([
		['an untracked file', () => put(path.join(repo, '.claude', 'skills', 'deploy', 'notes.md'), 'x')],
		[
			'an ignored file',
			() => {
				put(path.join(repo, '.git', 'info', 'exclude'), '*.log\n')
				put(path.join(repo, '.claude', 'skills', 'deploy', 'run.log'), 'x')
			},
		],
	])('E105: keeps an internal skill that has %s', (_, arrange) => {
		skill('deploy')
		tracking()
		history(['deploy'])
		arrange()
		start()
		expect(usage()).toMatchObject({
			eligible: [],
			keptLine: '1 unused skill kept: 1 written here and not committed. Ask for the list.',
		})
	})

	// The lock's hash: each file in byte order as its path, its length, and its content with LF line ends.
	const lockHash = (files: [string, string][]) => {
		const hash = createHash('sha256')
		for (const [at, content] of files) hash.update(`${at}\0${content.length}\0${content}`)
		return hash.digest('hex')
	}

	it.each([
		['as installed', 2, 'body\n', ['skill:vendored']],
		['edited', 2, 'other\n', []],
		['under a lock version with no comparable hash', 1, 'body\n', []],
	])('E105: judges a skill `npx skills` installed, %s', (_, version, content, expected) => {
		const dir = path.join(repo, '.agents', 'skills', 'vendored')
		put(path.join(dir, 'SKILL.md'), 'body\r\n')
		put(path.join(dir, 'refs', 'a.md'), content)
		put(path.join(dir, 'metadata.json'), {})
		mkdirSync(path.join(repo, '.claude', 'skills'), { recursive: true })
		symlinkSync(dir, path.join(repo, '.claude', 'skills', 'vendored'))
		const computedHash = lockHash([
			['SKILL.md', 'body\n'],
			['refs/a.md', 'body\n'],
		])
		put(path.join(repo, 'skills-lock.json'), { version, skills: { vendored: { computedHash } } })
		tracking()
		history(['vendored'])
		start()
		const found = usage()
		expect(found.eligible.map((e: { section: string }) => e.section)).toEqual(expected)
		if (expected.length) {
			expect(found.eligible[0]).toMatchObject({
				lockEntry: 'vendored',
				remove: ['.claude/skills/vendored', '.agents/skills/vendored'],
			})
		}
	})

	it.each([
		['a harness whose record shows only some loads', () => put(codex(), { payload: { cwd: realpathSync(repo) } })],
		['a gap in the covered span', () => history(['deploy'], { coverage: {} })],
	])('E101: proposes no skill with %s', (_, arrange) => {
		skill('deploy')
		tracking()
		history(['deploy'])
		arrange()
		start()
		expect(usage()).toMatchObject({ eligible: [], withheld: expect.any(String) })
	})
	const codex = () => path.join(env.HOME as string, '.codex', 'sessions', 'r.jsonl')

	it('E102: leaves a skill deletion of a run with no user waiting, deciding nothing', () => {
		skill('deploy')
		tracking()
		history(['deploy'])
		start('--unattended')
		usage()
		const deletion = { friction: 'deploy is unused', form: 'delete', section: 'skill:deploy', sightings: [] }
		save({ candidates: [deletion] })
		report()
		expect(record().waiting).toMatchObject([{ section: 'skill:deploy' }])
		expect(record().decisions ?? []).toEqual([])
		expect(existsSync(path.join(repo, '.claude', 'skills', 'deploy', 'SKILL.md'))).toBe(true)
	})

	it('E99: counts a plugin-qualified name, and a bare one for every skill it fits', () => {
		plugin('pure', { 'skills/a/SKILL.md': '' })
		plugin('other', { 'skills/a/SKILL.md': '' })
		tracking()
		transcript('q', 1, call('Skill', { skill: 'pure:a' }))
		transcript('b', 1, call('Skill', { skill: 'a' }))
		start()
		usage()
		save()
		report()
		const used = (id: string) =>
			record()
				.usage.skills.sessions.find((s: { id: string }) => s.id === id)
				.used.sort()
		expect(used('q')).toEqual(['pure:a'])
		expect(used('b')).toEqual(['other:a', 'pure:a'])
	})

	it('E101: covers time read with tracking off once a run with it on reads it again', () => {
		skill('deploy')
		history(['deploy'], {
			coverage: {
				'claude-code': [
					{ from: daysAgo(120), to: daysAgo(10), covered: true, loads: 'recorded' },
					{ from: daysAgo(5), to: daysAgo(5), covered: false, loads: 'recorded' },
				],
			},
		})
		transcript('older', 11)
		tracking()
		start()
		expect(eligible()).toEqual(['skill:deploy'])
	})

	it.each([
		['by name and marketplace', [{ name: 'pure', marketplace: 'mk' }]],
		['by skill name', ['pure:a']],
		['as a map', { pure: '^1.0.0' }],
	])('E104: keeps a plugin another declares it needs %s', (_, dependencies) => {
		plugin('pure', { 'skills/a/SKILL.md': '' })
		put(path.join(repo, 'packages', 'mine', 'plugin.json'), { name: 'mine', dependencies })
		tracking()
		history(['pure:a'])
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [{ install: 'install:pure@mk' }] })
	})

	it('E104: keeps a skill that a skill the repository publishes declares it needs', () => {
		skill('deploy')
		skillAt('packages/mine/skills', 'ship', 'dependencies:\n  - deploy\n')
		commit()
		tracking()
		history(['deploy'])
		start()
		expect(usage().keptLine).toContain('1 needed by something else')
	})

	it('E104: keeps a skill an agent definition a plugin manifest names preloads', () => {
		skill('deploy')
		plugin('crew', { 'custom/ops.md': '---\nskills: deploy\n---\n' })
		put(path.join(base, 'plugins', 'crew', '.claude-plugin', 'plugin.json'), {
			name: 'crew',
			agents: ['./custom/ops.md'],
		})
		tracking()
		history(['deploy'])
		start()
		expect(usage()).toMatchObject({ eligible: [], keptLine: expect.stringContaining('1 preloaded by agents') })
	})

	it('E106: counts a skill kept for two reasons once, and lists both', () => {
		plugin('hooked', { 'skills/c/SKILL.md': '', 'hooks/hooks.json': {} })
		put(path.join(repo, '.claude', 'agents', 'ops.md'), '---\nskills: hooked:c\n---\n')
		tracking()
		history(['hooked:c'])
		start()
		expect(usage()).toMatchObject({
			kept: [{ install: 'install:hooked@mk', reason: 'an agent definition preloads it; it also brings hooks' }],
			keptLine: '1 unused skill kept: 1 preloaded by agents. Ask for the list.',
		})
	})

	it('E107: says the evidence covers only the sessions read into this clone', () => {
		skill('deploy')
		tracking()
		history(['deploy'])
		start()
		expect(usage().eligible[0].say).toContain("covers only the sessions read into this clone's record")
	})

	it.each([[[]], [['--one']]])('E108: says unused skills were not checked with tracking off %j', (flags) => {
		start(...flags)
		save()
		expect(report().notices).toContain('Unused skills were not checked: skill tracking is off.')
	})

	/** The names counted as used in one session, by a run that starts now. */
	function used(id: string) {
		tracking()
		start()
		usage()
		save()
		report()
		return record()
			.usage.skills.sessions.find((s: { id: string }) => s.id === id)
			.used.sort()
	}
	const old = (id: string, days: number, keys: string[], usedKeys: string[] = []) => ({
		id,
		date: daysAgo(days),
		available: keys,
		used: usedKeys,
	})
	const sessionsAt = (count: number, from: number, keys: string[]) =>
		Array.from({ length: count }, (_, i) => old(`s${from + i}`, from + i, keys))
	function proposed(over: object) {
		skill('deploy')
		tracking()
		history(['deploy'], over)
		start()
		return usage()
	}

	it.each([
		// The run reads one more session than these.
		['18 sessions counted', { sessions: sessionsAt(18, 10, ['deploy']) }],
		['a skill first seen 60 days ago', { skills: { deploy: { firstSeen: daysAgo(60) } } }],
		['uses counted for 60 days', { countingSince: daysAgo(60) }],
		[
			'a use before the window but in the last 20 sessions',
			{ sessions: [...sessionsAt(24, 100, ['deploy']), old('u', 95, ['deploy'], ['deploy'])] },
		],
		[
			'under 20 sessions since a decline',
			{
				declined: { 'skill:deploy': daysAgo(100) },
				sessions: [...sessionsAt(20, 110, ['deploy']), ...sessionsAt(10, 10, ['deploy'])],
			},
		],
	])('E100: proposes no skill with %s', (_, over) => {
		expect(proposed(over).eligible).toEqual([])
	})

	it('E100: proposes with 19 counted sessions and the one the run reads', () => {
		expect(proposed({ sessions: sessionsAt(19, 10, ['deploy']) }).eligible).toHaveLength(1)
	})

	it('E100: counts in the evidence only the sessions of the span it names', () => {
		const found = proposed({
			sessions: [
				...sessionsAt(20, 100, ['deploy']).map((s) => ({ ...s, used: ['deploy'] })),
				...sessionsAt(20, 10, ['deploy']),
			],
		})
		expect(found.eligible[0]).toMatchObject({ sessions: 21 })
		expect(found.eligible[0].say).toContain('loaded 0 times in 21 sessions')
	})

	it('E98: counts a file read in each shape a command or a tool names it', () => {
		for (const name of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']) skill(name)
		transcript(
			's',
			1,
			call('Bash', { command: 'cat a/SKILL.md b/SKILL.md' }),
			call('Bash', { command: 'cd .claude/skills/c && cat SKILL.md' }),
			call('shell', { command: ['cat', 'SKILL.md'], workdir: '/x/.claude/skills/d' }),
			call('read_many_files', { paths: ['.claude/skills/e/SKILL.md'] }),
			call('activate_skill', { name: 'f' }),
			{ type: 'response_item', payload: { type: 'local_shell_call', action: { command: ['cat', 'g/SKILL.md'] } } },
			typed('<skill>\n<name>h</name>\n</skill>'),
		)
		expect(used('s')).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'])
	})

	it('E98: counts a load that failed', () => {
		skill('a')
		transcript('s', 1, call('Skill', { skill: 'a' }), {
			type: 'user',
			message: { role: 'user', content: [{ type: 'tool_result', is_error: true, content: 'no' }] },
			toolUseResult: 'no',
		})
		expect(used('s')).toEqual(['a'])
	})

	it('E98: counts nothing a subagent of a reflection reads, and what another subagent reads', () => {
		skill('a')
		skill('b')
		const at = (seconds: number) => new Date(Date.parse(daysAgo(1)) + seconds * 1000).toISOString()
		transcript(
			's',
			1,
			{ ...typed('self-improve:reflect-run:0123abcd'), timestamp: at(10) },
			{ ...typed('self-improve:reflect-end:0123abcd'), timestamp: at(20) },
		)
		const sub = (name: string, skillName: string, seconds: number) =>
			put(
				path.join(projects(), slug(), 's', 'subagents', `${name}.jsonl`),
				JSON.stringify({
					cwd: realpathSync(repo),
					timestamp: at(seconds),
					...call('Skill', { skill: skillName }),
				}),
			)
		sub('agent-1', 'a', 15)
		sub('agent-2', 'b', 30)
		expect(used('s')).toEqual(['b'])
	})

	const preload = '---\nskills: deploy\n---\n'
	const userPlugin = (files: Record<string, unknown>) => {
		const dir = path.join(base, 'plugins', 'mine')
		for (const [at, content] of Object.entries(files)) put(path.join(dir, at), content)
		const claude = path.join(env.HOME as string, '.claude')
		put(path.join(claude, 'settings.json'), { enabledPlugins: { 'mine@mk': true } })
		put(path.join(claude, 'plugins', 'installed_plugins.json'), {
			version: 2,
			plugins: { 'mine@mk': [{ installPath: dir }] },
		})
	}
	const inRepo = (at: string, content: unknown) => put(path.join(repo, at), content)

	it.each([
		['a list of maps in frontmatter', () => skillAt('packages/x/skills', 'ship', 'dependencies:\n- name: deploy\n')],
		['a map in frontmatter', () => skillAt('packages/x/skills', 'ship', 'dependencies:\n  deploy: ^1\n')],
		['a nested skills folder', () => skillAt('packages/x/.claude/skills', 'ship', 'dependencies: [deploy]\n')],
		['a manifest in any folder', () => inRepo('plugins/y/plugin.json', { dependencies: ['deploy@^1'] })],
		['a nested vendor manifest', () => inRepo('packages/z/.claude-plugin/plugin.json', { dependencies: ['deploy'] })],
		['a nested agent definition', () => inRepo('packages/z/.claude/agents/a.md', preload)],
		["the user's own agent definition", () => put(path.join(env.HOME as string, '.claude', 'agents', 'a.md'), preload)],
		["a user's plugin manifest", () => userPlugin({ '.claude-plugin/plugin.json': { dependencies: ['deploy'] } })],
		["a skill of a user's plugin", () => userPlugin({ 'skills/s/SKILL.md': '---\ndependencies: deploy\n---\n' })],
	])('E104: keeps a skill needed by %s', (_, arrange) => {
		skill('deploy')
		arrange()
		tracking()
		history(['deploy'])
		start()
		expect(usage()).toMatchObject({ eligible: [], kept: [{ install: 'skill:deploy' }] })
	})

	it('E103: takes a skills folder a manifest names as part of a plugin of skills only', () => {
		plugin('pure', { 'extra/a/SKILL.md': '' })
		put(path.join(base, 'plugins', 'pure', '.claude-plugin', 'plugin.json'), { name: 'pure', skills: './extra' })
		tracking()
		history(['pure:a'])
		start()
		expect(eligible()).toEqual(['install:pure@mk'])
	})

	it('E105: names no removal of a locked skill in a folder linked outside the repository', () => {
		skillAt(path.join('..', 'outside'), 'vendored')
		mkdirSync(path.join(repo, '.claude'), { recursive: true })
		symlinkSync(path.join(repo, '..', 'outside'), path.join(repo, '.claude', 'skills'))
		const computedHash = lockHash([['SKILL.md', '---\nname: vendored\n---\nvendored\n']])
		put(path.join(repo, 'skills-lock.json'), { version: 2, skills: { vendored: { computedHash } } })
		tracking()
		history(['vendored'])
		start()
		expect(usage()).toMatchObject({
			eligible: [],
			keptLine: '1 unused skill kept: 1 linked outside the repository. Ask for the list.',
		})
	})

	it('E100: saves no skill deletion for one lesson that the script did not give', () => {
		skill('deploy')
		tracking()
		start('--one')
		const deletion = { friction: 'deploy is unused', form: 'delete', section: 'skill:deploy', sightings: [] }
		expect(save({ candidates: [deletion] })).toMatchObject({ saved: false })
	})
})
