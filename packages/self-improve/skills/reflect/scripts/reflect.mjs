#!/usr/bin/env node
// The fixed rules of the reflect skill: the setting, the due check, the learnings inbox, the local records,
// the session listing, usage counting, and what a run saves, counts, orders, and marks read, and when.
// Prints one JSON object. Node >= 22, no dependencies.
import { execFileSync } from 'node:child_process'
import { createHash, randomUUID } from 'node:crypto'
import {
	accessSync,
	constants,
	existsSync,
	lstatSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	realpathSync,
	renameSync,
	rmSync,
	statSync,
	writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'
import { parseArgs } from 'node:util'

const DAY = 86_400_000
const HOUR = 3_600_000
// How many proposals an unattended run leaves waiting: see `topOf`.
const TOP = 3
const MODES = ['off', 'remind', 'offer']
// The one place the recurrence threshold is held: see `decide`.
const RECURRENCE_THRESHOLD = 2
const DEFAULTS = { mode: 'remind', frequencyDays: 7, usageTracking: 'off', skillTracking: 'off' }
const VALID = {
	mode: (v) => MODES.includes(v),
	frequencyDays: (v) => Number.isInteger(v) && v > 0,
	usageTracking: (v) => v === 'on' || v === 'off',
	skillTracking: (v) => v === 'on' || v === 'off',
}
const HOME = process.env.HOME || homedir()

const VALUED = [
	'now',
	'layer',
	'mode',
	'frequency',
	'usage',
	'skills',
	'lesson',
	'evidence',
	'session',
	'harness',
	'date',
	'as',
	'oldest',
	'citable',
	'run',
	'key',
	'since',
	'got',
]

// A value that opens with a dash, such as `-3` or `--frozen-lockfile missing`, is still that option's value.
function joined(args) {
	const out = []
	for (let i = 0; i < args.length; i++) {
		if (args[i].startsWith('--') && VALUED.includes(args[i].slice(2)) && i + 1 < args.length) {
			out.push(`${args[i]}=${args[++i]}`)
		} else out.push(args[i])
	}
	return out
}

const { values: opt, positionals } = parseArgs({
	args: joined(process.argv.slice(2)),
	allowPositionals: true,
	strict: false,
	options: Object.fromEntries([
		['no-user', { type: 'boolean' }],
		['unattended', { type: 'boolean' }],
		['one', { type: 'boolean' }],
		...VALUED.map((name) => [name, { type: 'string' }]),
	]),
})

// 0.1.0 shipped this skill as `retro`. What it wrote outside a repository is moved to the new name once, by the first
// command that finds it and nothing under the new name. A due check and an offer check move nothing: they use the old
// name where it is. So does a command whose move fails.
const keeps = positionals[0] === 'due' || (positionals[0] === 'offer' && positionals[1] === 'check')
function moved(from, to) {
	if (existsSync(to) || !existsSync(from)) return to
	if (keeps) return from
	try {
		renameSync(from, to)
		return to
	} catch {
		return existsSync(to) ? to : from
	}
}

const STATES = path.join(process.env.XDG_STATE_HOME || path.join(HOME, '.local', 'state'), 'self-improve')
const STATE = moved(path.join(STATES, 'retro'), path.join(STATES, 'reflect'))
const CONFIG = path.join(process.env.XDG_CONFIG_HOME || path.join(HOME, '.config'), 'self-improve')
const USER_SETTING = moved(path.join(CONFIG, 'retro.json'), path.join(CONFIG, 'reflect.json'))

const now = opt.now ? new Date(opt.now) : new Date()

function git(...args) {
	try {
		return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
	} catch {
		return undefined
	}
}

function repository() {
	const common = git('rev-parse', '--path-format=absolute', '--git-common-dir')
	const root = git('rev-parse', '--show-toplevel')
	if (!common || !root) return undefined
	const worktrees = (git('worktree', 'list', '--porcelain') ?? '')
		.split('\n')
		.filter((line) => line.startsWith('worktree '))
		.map((line) => line.slice('worktree '.length))
	const key = createHash('sha1').update(realpathSync(common)).digest('hex').slice(0, 16)
	const { dir, first } = recordFolder(key)
	identity = { dir, first }
	return {
		root,
		worktrees: worktrees.length ? worktrees : [root],
		dir,
		record: path.join(dir, 'record.json'),
		inbox: path.join(dir, 'inbox'),
		// Where every lesson was kept in one file, before each had its own.
		oldInbox: path.join(dir, 'inbox.json'),
		// Where a session still on 0.1.0 writes once the records are kept under the new name. It knows only the first
		// repository at this path.
		...(STATE === path.join(STATES, 'reflect') && first ? { retro: path.join(STATES, 'retro', key) } : {}),
		runs: path.join(dir, 'runs'),
		settings: {
			repo: path.join(root, '.agents', 'reflect.json'),
			user: USER_SETTING,
			local: path.join(dir, 'setting.json'),
		},
	}
}

const identityFile = (dir) => path.join(dir, 'repository.json')

/**
 * The folder of this clone's records. It is found by the clone's path, so a different repository cloned into the same
 * folder, one that shares no first commit with the recorded one, takes the next folder and leaves the old one as it is.
 * A shallow clone does not hold its first commits, so it is taken to share them.
 */
function recordFolder(key) {
	const shallow = git('rev-parse', '--is-shallow-repository') === 'true'
	const here = (commit) => git('cat-file', '-e', `${commit}^{commit}`) !== undefined
	for (let n = 1; ; n++) {
		const dir = path.join(STATE, n === 1 ? key : `${key}-${n}`)
		const recorded = load(identityFile(dir), {}).data?.firstCommits ?? []
		if (shallow || !recorded.length || recorded.some(here)) return { dir, first: n === 1 }
	}
}

/** The record folder of the repository the command runs in, once `repository` has found it. */
let identity

/** Keeps the first commits beside what is written for a repository, the first time there are any to keep. */
function claim(file) {
	if (!identity || !file.startsWith(identity.dir + path.sep) || existsSync(identityFile(identity.dir))) return
	if (git('rev-parse', '--is-shallow-repository') === 'true') return
	const firstCommits = (git('rev-list', '--max-parents=0', '--all') ?? '').split('\n').filter(Boolean)
	if (!firstCommits.length) return
	mkdirSync(identity.dir, { recursive: true })
	writeFileSync(identityFile(identity.dir), `${JSON.stringify({ version: 1, firstCommits })}\n`)
}

/** Whether a git repository holds the folder, itself or any folder above it. */
function inRepository(folder) {
	for (let dir = existsSync(folder) ? realpathSync(folder) : folder; ; dir = path.dirname(dir)) {
		if (existsSync(path.join(dir, '.git'))) return true
		if (dir === path.dirname(dir)) return false
	}
}

/** What a run that wrote the record says of the records' folder where a git repository holds it. */
const repositoryNotices = () =>
	inRepository(STATE)
		? [
				`A git repository holds the folder of reflect's private records: exclude ${STATE} from it. That folder holds the decision record, the learnings inbox, and the owner record.`,
			]
		: []

const ownerFile = path.join(STATE, 'owner.json')

/** `{data}` for a readable or absent store, `{error}` for one that exists and cannot be read or is not recognized. */
function load(file, empty, shape = () => true) {
	let text
	try {
		text = readFileSync(file, 'utf8')
	} catch (error) {
		if (error.code === 'ENOENT') return { data: structuredClone(empty), absent: true }
		return { error: `${file}: ${error.code ?? error.message}` }
	}
	try {
		const data = JSON.parse(text)
		if (data === null || typeof data !== 'object' || Array.isArray(data)) throw new Error('not an object')
		if (data.version !== undefined && data.version !== 1) throw new Error(`unknown version ${data.version}`)
		if (!shape(data)) throw new Error('unrecognized format')
		return { data }
	} catch (error) {
		return { error: `${file}: ${error.message}` }
	}
}

// `save` replaces the file through a temporary one beside it, so both the file and its folder must be writable.
function writable(file) {
	let folder = path.dirname(file)
	while (!existsSync(folder)) {
		const parent = path.dirname(folder)
		if (parent === folder) return false
		folder = parent
	}
	try {
		if (!statSync(folder).isDirectory()) return false
		accessSync(folder, constants.W_OK)
		if (existsSync(file)) accessSync(file, constants.W_OK)
		return true
	} catch {
		return false
	}
}

function save(file, data) {
	if (!writable(file)) throw new Error(`${file}: not writable`)
	mkdirSync(path.dirname(file), { recursive: true })
	const temp = `${file}.${process.pid}.tmp`
	try {
		writeFileSync(temp, `${JSON.stringify(data, null, '\t')}\n`)
		renameSync(temp, file)
		claim(file)
	} catch (error) {
		rmSync(temp, { force: true })
		throw error
	}
}

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)

const abandoned = (lock) => {
	try {
		return Date.now() - statSync(lock).mtimeMs > 10_000
	} catch {
		return false
	}
}

/** Removes a lock its command left. Only the command that holds the guard looks again and removes, never two at once. */
function clearAbandoned(lock) {
	if (!abandoned(lock)) return
	const guard = `${lock}.clearing`
	try {
		mkdirSync(guard)
	} catch {
		if (abandoned(guard)) rmSync(guard, { recursive: true, force: true })
		return
	}
	try {
		if (abandoned(lock)) rmSync(lock, { recursive: true, force: true })
	} finally {
		rmSync(guard, { recursive: true, force: true })
	}
}

/**
 * Runs a read and the write that rests on it with no other command between them, so two at once lose nothing. A lock
 * left by a command that was killed is taken over. Where no lock can be made, the write itself fails and says why.
 */
function locked(work) {
	const lock = path.join(STATES, 'lock')
	const deadline = Date.now() + 30_000
	for (;;) {
		try {
			mkdirSync(STATES, { recursive: true })
			mkdirSync(lock)
			break
		} catch (error) {
			if (error.code !== 'EEXIST' || !existsSync(STATES)) return work()
		}
		clearAbandoned(lock)
		if (Date.now() > deadline) throw new Error(`${lock}: held by another command`)
		pause(20)
	}
	try {
		return work()
	} finally {
		rmSync(lock, { recursive: true, force: true })
	}
}

const emptyRecord = { version: 1 }
const emptyInbox = { version: 1, entries: [] }
const loadRecord = (repo) => load(repo.record, emptyRecord)
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const isEntry = (e) => isObject(e) && ['id', 'lesson', 'evidence', 'status'].every((key) => typeof e[key] === 'string')

/**
 * Every lesson: one file each, and those an earlier version kept in one file. `unread` names each lesson that cannot
 * be read or is not recognized; `error` is for an inbox that cannot be read at all.
 */
function loadInbox(repo) {
	const old = load(repo.oldInbox, emptyInbox, (d) => Array.isArray(d.entries))
	if (old.error) return { error: old.error }
	let names
	try {
		names = readdirSync(repo.inbox).filter((name) => name.endsWith('.json'))
	} catch (error) {
		if (error.code !== 'ENOENT') return { error: `${repo.inbox}: ${error.code ?? error.message}` }
		names = []
	}
	const entries = old.data.entries.filter(isEntry)
	const unread = old.data.entries.filter((e) => !isEntry(e)).map(() => `${repo.oldInbox}: a lesson is not recognized`)
	for (const name of names) {
		const one = load(path.join(repo.inbox, name), {}, (e) => isEntry(e) && `${e.id}.json` === name)
		if (one.error) unread.push(one.error)
		else if (!one.absent) entries.push(one.data)
	}
	if (repo.retro) {
		// An entry closed here is kept under the new name, which then answers for the old one, left as it is.
		const known = new Set(entries.map((e) => e.id))
		for (const entry of retroLessons(repo.retro, unread)) {
			if (!known.has(entry.id)) entries.push(entry)
			known.add(entry.id)
		}
	}
	return { data: { entries }, unread }
}

/** The open lessons a session still on 0.1.0 left under the old name. Nothing there is written or moved. */
function retroLessons(dir, unread) {
	const found = []
	const file = path.join(dir, 'inbox.json')
	const one = load(file, emptyInbox, (d) => Array.isArray(d.entries))
	if (one.error) unread.push(one.error)
	else found.push(...one.data.entries.filter(isEntry))
	const folder = path.join(dir, 'inbox')
	let names = []
	try {
		names = readdirSync(folder).filter((name) => name.endsWith('.json'))
	} catch (error) {
		if (error.code !== 'ENOENT') unread.push(`${folder}: ${error.code ?? error.message}`)
	}
	for (const name of names) {
		const each = load(path.join(folder, name), {}, (e) => isEntry(e) && `${e.id}.json` === name)
		if (each.error) unread.push(each.error)
		else if (!each.absent) found.push(each.data)
	}
	return found.filter((e) => e.status === 'open')
}

/** The records under the old name that are left unread once others are kept under the new one. */
function retroRecords(repo) {
	if (!repo.retro) return []
	const settings =
		USER_SETTING === path.join(CONFIG, 'reflect.json') && existsSync(USER_SETTING)
			? [path.join(CONFIG, 'retro.json')]
			: []
	return [
		path.join(repo.retro, 'record.json'),
		path.join(repo.retro, 'setting.json'),
		path.join(path.dirname(repo.retro), 'owner.json'),
		...settings,
	].filter((file) => existsSync(file))
}

// The repository's setting is a checked-in file, so the script never moves it: it reads 0.1.0's while there is no new one.
function repoSetting(repo) {
	const old = path.join(repo.root, '.agents', 'retro.json')
	return !existsSync(repo.settings.repo) && existsSync(old) ? old : repo.settings.repo
}

/** Each value comes from the first layer that sets it validly: local, user, repo, default. */
function setting(repo) {
	const layers = [
		['local', repo?.settings.local],
		['user', USER_SETTING],
		['repo', repo && repoSetting(repo)],
	]
	const read = layers.filter(([, file]) => file).map(([name, file]) => ({ name, ...load(file, {}) }))
	const problems = []
	const value = {}
	const from = {}
	for (const layer of read) {
		if (layer.error) problems.push({ layer: layer.name, message: `cannot be read (${layer.error})` })
	}
	for (const [key, fallback] of Object.entries(DEFAULTS)) {
		value[key] = fallback
		from[key] = 'default'
		for (const layer of read) {
			const candidate = layer.data?.[key]
			if (candidate === undefined) continue
			if (!VALID[key](candidate)) {
				problems.push({ layer: layer.name, key, message: `invalid value ${JSON.stringify(candidate)}` })
				continue
			}
			value[key] = candidate
			from[key] = layer.name
			break
		}
	}
	const notices = problems.map((p) => {
		const used = p.key ? `${p.key} is ${value[p.key]} from ${from[p.key]}` : 'its values come from the next layer'
		return `reflection setting, ${p.layer} layer${p.key ? ` ${p.key}` : ''}: ${p.message}; ${used}`
	})
	return { value, from, notices }
}

const optedOut = () => !['', '0', 'false'].includes(process.env.REFLECT_OFF ?? '')

function due() {
	const silent = { action: 'none', notices: [] }
	const repo = repository()
	if (!repo) return silent
	const record = loadRecord(repo)
	if (record.error || !writable(repo.record)) return silent
	const { value, notices } = setting(repo)
	if (value.mode === 'off') return silent
	const speak = !opt['no-user'] && !optedOut()
	const quiet = { action: 'none', notices: speak ? notices : [] }
	try {
		return locked(() => dueNow(repo, value, notices, { speak, quiet, silent }))
	} catch {
		return silent
	}
}

function dueNow(repo, value, notices, { speak, quiet, silent }) {
	const { data, error } = loadRecord(repo)
	if (error) return silent
	const write = (change) => {
		try {
			save(repo.record, { ...data, ...change })
			return true
		} catch {
			return false
		}
	}
	const first = !data.lastRun && !data.firstDueCheck
	const clock = first ? { firstDueCheck: now.toISOString() } : {}
	const passed = (time) => !time || now - new Date(time) >= value.frequencyDays * DAY
	const waiting = data.waiting?.length ?? 0
	// The first check only starts the clock for a reflection, but still names proposals that wait.
	const raise = waiting > 0 || (!first && passed(data.lastRun ?? data.firstDueCheck))
	if (!speak || !raise || !passed(data.lastRaised)) return !first || write(clock) ? quiet : silent
	if (!write({ ...clock, lastRaised: now.toISOString() })) return silent
	return {
		action: waiting ? 'waiting' : 'due',
		offer: value.mode === 'offer',
		...(waiting ? { waiting } : {}),
		command: '/self-improve:reflect',
		notices,
	}
}

function settingSet() {
	const layer = opt.layer ?? 'local'
	const refuse = (reason) => ({ stored: false, reason })
	if (!['local', 'user', 'repo'].includes(layer)) return refuse(`unknown layer ${layer}`)
	const change = {}
	if (opt.mode !== undefined) change.mode = opt.mode
	if (opt.frequency !== undefined) {
		change.frequencyDays = /^\d+$/.test(opt.frequency) ? Number(opt.frequency) : opt.frequency
	}
	if (opt.usage !== undefined) change.usageTracking = opt.usage
	if (opt.skills !== undefined) change.skillTracking = opt.skills
	if (!Object.keys(change).length) return refuse('no mode, frequency, usage tracking, or skill tracking given')
	for (const [key, value] of Object.entries(change)) {
		if (!VALID[key](value)) return refuse(`${key} cannot be ${JSON.stringify(value)}`)
	}
	const repo = repository()
	if (!repo && layer !== 'user') return refuse(`not inside a git repository, so there is no ${layer} setting`)
	const file = layer === 'user' ? USER_SETTING : repo.settings[layer]
	// A first write of the repository layer carries over what 0.1.0's file there sets.
	const current = load(layer === 'repo' ? repoSetting(repo) : file, {})
	if (current.error) return refuse(`the file there cannot be read, so it is left as it is (${current.error})`)
	try {
		save(file, { ...current.data, ...change })
	} catch (error) {
		return refuse(error.message)
	}
	return { stored: true, layer, file, change, effective: setting(repo).value }
}

/** Evidence that only says there is none. */
const NO_EVIDENCE =
	/^(none|n\/?a|nil|null|unknown|tbd|-*|((the )?(owner|user) )?((gave|has|had|provided|offered) )?no (specific |concrete )?(examples?|evidence)( (or|nor) (examples?|evidence))?( (was )?(given|provided|offered|supplied))?)$/i

function hasEvidence(evidence = '', lesson = '') {
	const bare = (text) =>
		text
			.trim()
			.replace(/[\s.!()]+$/, '')
			.replace(/^\(/, '')
	const said = bare(evidence)
	return !NO_EVIDENCE.test(said) && said.toLowerCase() !== bare(lesson).toLowerCase()
}

function inboxAdd() {
	const refuse = (reason) => ({ kept: false, reason })
	const repo = repository()
	if (!repo) return refuse('not inside a git repository')
	if (!opt.lesson?.trim()) return refuse('there is no lesson to keep')
	if (!hasEvidence(opt.evidence, opt.lesson))
		return refuse('a lesson needs evidence: what happened, not the lesson again or that there is none')
	if (!opt.session && !opt.harness) return refuse('give --session, or --harness when the session cannot be identified')
	const inbox = loadInbox(repo)
	if (inbox.error) return refuse(`the learnings inbox is left untouched (${inbox.error})`)
	const entry = {
		version: 1,
		lesson: opt.lesson,
		evidence: opt.evidence,
		...(opt.session ? { session: opt.session } : {}),
		...(opt.harness ? { harness: opt.harness } : {}),
		date: opt.date ?? now.toISOString().slice(0, 10),
		status: 'open',
	}
	// Each lesson is a file of its own, under a name no other has, so lessons left at the same moment are all kept.
	const taken = (id) => inbox.data.entries.some((e) => e.id === id) || existsSync(path.join(repo.inbox, `${id}.json`))
	let id = randomUUID().slice(0, 8)
	while (taken(id)) id = randomUUID().slice(0, 8)
	try {
		save(path.join(repo.inbox, `${id}.json`), { ...entry, id })
	} catch (error) {
		return refuse(error.message)
	}
	return { kept: true, entry: { ...entry, id } }
}

function inboxList() {
	const repo = repository()
	if (!repo) return { error: 'not inside a git repository' }
	const current = loadInbox(repo)
	if (current.error) return { notRead: current.error }
	return {
		entries: current.data.entries.filter((e) => e.status === 'open'),
		...(current.unread.length ? { entriesNotRead: current.unread } : {}),
	}
}

/** Closes entries, once a run has reached its report. */
function closeEntries(repo, closing) {
	if (!closing.size) return { closed: [] }
	const current = loadInbox(repo)
	if (current.error) return { closed: [], inboxNotRead: current.error }
	const closed = []
	const close = (e) => ({ ...e, status: closing.get(e.id) })
	const due = current.data.entries.filter((e) => e.status === 'open' && closing.has(e.id))
	const old = load(repo.oldInbox, emptyInbox).data?.entries ?? []
	const inOld = (e) => old.some((o) => o?.id === e.id)
	try {
		if (due.some(inOld)) {
			const ids = due.filter(inOld).map((e) => e.id)
			save(repo.oldInbox, { version: 1, entries: old.map((o) => (ids.includes(o?.id) ? close(o) : o)) })
			closed.push(...ids)
		}
		for (const entry of due) {
			if (inOld(entry)) continue
			save(path.join(repo.inbox, `${entry.id}.json`), close(entry))
			closed.push(entry.id)
		}
	} catch (error) {
		return { closed, inboxNotWritten: error.message }
	}
	return { closed }
}

let given
/** What was passed on stdin, read once. A command that takes a lock reads it before, so no other waits on its caller. */
const input = () => {
	given ??= readInput()
	return given
}

function readInput() {
	let value
	try {
		value = JSON.parse(readFileSync(0, 'utf8'))
	} catch (error) {
		return { error: `the input is not JSON (${error.message})` }
	}
	return isObject(value) ? { value } : { error: 'the input is not a JSON object' }
}

/** Reads or shallow-merges one local store. A store that cannot be read is never written over. */
function store(file, command) {
	if (command !== 'read' && command !== 'write') return { error: 'this takes read or write' }
	if (command === 'write') {
		input()
		return locked(() => storeNow(file, command))
	}
	return storeNow(file, command)
}

function storeNow(file, command) {
	const current = load(file, emptyRecord)
	if (current.error) return { corrupt: true, reason: current.error }
	if (command === 'read') return { data: current.data, absent: current.absent ?? false, file }
	const { value: change, error } = input()
	if (error) return { written: false, reason: error }
	try {
		save(file, { ...current.data, ...change, version: 1 })
	} catch (error) {
		return { written: false, reason: error.message }
	}
	return { written: true, file }
}

function walk(dir, match, fail, found = []) {
	let entries
	try {
		entries = readdirSync(dir, { withFileTypes: true })
	} catch (error) {
		if (error.code !== 'ENOENT') fail(dir, error)
		return found
	}
	for (const entry of entries) {
		const full = path.join(dir, entry.name)
		if (entry.isDirectory()) walk(full, match, fail, found)
		else if (match(entry.name)) found.push(full)
	}
	return found
}

function jsonLines(file) {
	const lines = readFileSync(file, 'utf8').split('\n').filter(Boolean)
	const parsed = lines.map((line) => {
		try {
			return JSON.parse(line)
		} catch {
			return undefined
		}
	})
	if (lines.length && parsed.every((p) => p === undefined)) throw new Error('unrecognized format')
	return parsed
}

// `run start` and `run report` print these, so a session record shows where a reflection ran in it.
const startMarker = (id) => `self-improve:reflect-run:${id}`
const endMarker = (id) => `self-improve:reflect-end:${id}`

/** The spans of lines (messages), counted from 1, in which a reflection ran: open to the end without a report. */
function reflectionSpans(entries) {
	const spans = []
	let open
	entries.forEach((entry, i) => {
		const text = JSON.stringify(entry) ?? ''
		// A marker quoted inside a reflection, such as from an older record it reads, opens nothing.
		// `retro-run` and `retro-end` are the markers 0.1.0 printed into sessions already recorded.
		const id = open ? undefined : text.match(/self-improve:(?:reflect|retro)-run:([0-9a-f]{8})/)?.[1]
		if (id) open = { id, from: i + 1 }
		if (open && (text.includes(endMarker(open.id)) || text.includes(`self-improve:retro-end:${open.id}`))) {
			spans.push({ from: open.from, to: i + 1 })
			open = undefined
		}
	})
	// Marked `open`: a run that never reported shows no end, so its lines cannot be told from the work after it.
	if (open) spans.push({ from: open.from, to: entries.length, open: true })
	return spans
}

/** When each of these spans of lines ran, from its first line that has a time to its last. */
function timesOf(entries, spans) {
	return spans.flatMap(({ from, to }) => {
		const times = entries
			.slice(from - 1, to)
			.map((entry) => Date.parse(entry?.timestamp))
			.filter((time) => !Number.isNaN(time))
		return times.length ? [[Math.min(...times), Math.max(...times)]] : []
	})
}

/** A session file's lines (messages): what the positions count. */
function entriesOf(harness, file) {
	if (harness !== 'gemini-cli' || file.endsWith('.jsonl')) return jsonLines(file)
	const entries = JSON.parse(readFileSync(file, 'utf8')).messages
	if (!Array.isArray(entries)) throw new Error('unrecognized format')
	return entries
}

/** The session files of this repository, each with the count of lines (messages) an earlier run read. */
function sessions(visit) {
	const repo = repository()
	if (!repo) return { error: 'not inside a git repository' }
	const record = loadRecord(repo)
	if (record.error) return { corrupt: true, reason: record.error }
	const read = record.data.sessions ?? {}
	// Worktrees an earlier marked run saw are still this repository's after they are removed.
	const roots = [...new Set([...repo.worktrees, ...(record.data.roots ?? [])])]
	const inRepo = (cwd) => roots.some((root) => cwd === root || cwd?.startsWith(root + path.sep))
	const list = []
	const notRead = []
	const oldest = {}
	const reflections = {}
	const add = (harness, file, entries, time) => {
		// This run's own lines, from its start on, are left to a later run: reading them would only page through itself.
		const started = opt.run ? entries.findIndex((entry) => JSON.stringify(entry)?.includes(startMarker(opt.run))) : -1
		const count = started < 0 ? entries.length : started
		if (!oldest[harness] || time < oldest[harness]) oldest[harness] = time
		const key = `${harness}:${file}`
		// A subagent's transcript belongs to the session that started it.
		const parts = file.split(path.sep)
		const at = parts.lastIndexOf('subagents')
		const session = at > 0 ? parts[at - 1] : path.basename(file).replace(/\.jsonl?$/, '')
		const spans = reflectionSpans(entries)
		// A subagent's lines are numbered apart from its session's, so only the session's own file places a sighting,
		// also one already read, while its subagent's file is not.
		const bounds = spans.map(({ from, to }) => ({ from, to }))
		if (spans.length && at <= 0) reflections[session] = bounds
		visit?.({ harness, file, session, entries: entries.slice(0, count), all: entries, spans, time, sub: at > 0 })
		if (count <= (read[key] ?? 0)) return
		const times = entries
			.slice(0, count)
			.map((entry) => Date.parse(entry?.timestamp))
			.filter((t) => !Number.isNaN(t))
		const last = times.length ? new Date(times.reduce((a, b) => Math.max(a, b))).toISOString() : time
		list.push({
			harness,
			key,
			session,
			// The days the session ran, for a sighting to give beside the day its friction was seen.
			started: day(time),
			ended: day(last),
			path: file,
			from: read[key] ?? 0,
			to: count,
			...(spans.length ? { reflections: bounds } : {}),
		})
	}
	const fail = (harness, source, error) => notRead.push({ harness, source, reason: error.code ?? error.message })
	const started = (entries, file) => entries.find((e) => e?.timestamp)?.timestamp ?? statSync(file).mtime.toISOString()

	const claude = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(HOME, '.claude'), 'projects')
	const slug = (dir) => dir.replace(/[^a-zA-Z0-9]/g, '-')
	let projects = []
	try {
		projects = readdirSync(claude)
	} catch (error) {
		if (error.code !== 'ENOENT') fail('claude-code', claude, error)
	}
	const memory = []
	for (const project of projects.filter((p) => roots.some((r) => p === slug(r) || p.startsWith(`${slug(r)}-`)))) {
		const dir = path.join(claude, project)
		const claudeFail = (source, error) => fail('claude-code', source, error)
		for (const file of walk(dir, (name) => name.endsWith('.jsonl'), claudeFail)) {
			try {
				const entries = jsonLines(file)
				const cwd = entries.find((e) => e?.cwd)?.cwd
				if (cwd && !inRepo(cwd)) continue
				if (!cwd && !roots.some((r) => project === slug(r))) continue
				add('claude-code', file, entries, started(entries, file))
			} catch (error) {
				fail('claude-code', file, error)
			}
		}
		if (!roots.some((r) => project === slug(r))) continue
		for (const file of walk(path.join(dir, 'memory'), (name) => name.endsWith('.md'), claudeFail)) {
			const changed = Math.trunc(statSync(file).mtimeMs)
			const key = `memory:${file}`
			if (changed > (read[key] ?? 0)) memory.push({ key, path: file, to: changed })
		}
	}

	const codex = path.join(process.env.CODEX_HOME || path.join(HOME, '.codex'), 'sessions')
	for (const file of walk(
		codex,
		(name) => name.endsWith('.jsonl'),
		(s, e) => fail('codex', s, e),
	)) {
		try {
			const entries = jsonLines(file)
			const cwd = entries.find((e) => e?.payload?.cwd)?.payload.cwd
			if (cwd === undefined) throw new Error('unrecognized format')
			if (inRepo(cwd)) add('codex', file, entries, started(entries, file))
		} catch (error) {
			fail('codex', file, error)
		}
	}

	const gemini = path.join(HOME, '.gemini', 'tmp')
	const hashes = roots.map((r) => createHash('sha256').update(r).digest('hex'))
	for (const file of walk(
		gemini,
		(name) => /\.jsonl?$/.test(name),
		(s, e) => fail('gemini-cli', s, e),
	)) {
		const [project, folder] = path.relative(gemini, file).split(path.sep)
		if (folder !== 'chats') continue
		let projectRoot
		try {
			projectRoot = readFileSync(path.join(gemini, project, '.project_root'), 'utf8').trim()
		} catch {}
		if (!hashes.includes(project) && !inRepo(projectRoot)) continue
		try {
			const entries = entriesOf('gemini-cli', file)
			add('gemini-cli', file, entries, started(entries, file))
		} catch (error) {
			fail('gemini-cli', file, error)
		}
	}
	// The harnesses whose record was found, readable or not, are what the usage rule must see covered.
	if (!visit && openRun(repo, opt.run)) {
		locked(() => {
			const stage = openRun(repo, opt.run)
			if (!stage) return
			const harnesses = union(stage.harnesses, [...Object.keys(oldest), ...notRead.map((n) => n.harness)])
			// What this run was asked to read, which `sessions read` hands out and `run report` holds its claims against.
			const listed = new Map((stage.listed ?? []).map((item) => [item.key, item]))
			const served = { ...stage.served }
			const note = (item) => {
				const before = listed.get(item.key)
				// A memory file that changed since it was last listed is handed out again from its first line.
				if (item.memory && before && before.to !== item.to) {
					delete served[item.key]
					delete stage.page?.served[item.key]
				}
				listed.set(item.key, { ...item, ...before, to: item.to })
			}
			for (const { harness, key, session, path: file, from, to } of list) {
				note({ harness, key, session, path: file, from, to })
			}
			for (const { key, path: file, to } of memory) note({ key, path: file, from: read[key] ?? 0, to, memory: true })
			try {
				save(stageFile(repo, stage.id), {
					...stage,
					harnesses,
					reflections: { ...stage.reflections, ...reflections },
					listed: [...listed.values()],
					served,
				})
			} catch {}
		})
	}
	return { sessions: list, memory, oldest, notRead }
}

// What one `sessions read` hands out, in characters, small enough for a harness to show whole. The owner's own words
// are cut far later than the rest, such as a tool's output.
const PAGE = 16_000
const OWN_TEXT = 10_000
const OTHER_TEXT = 1_000

/** A line with its long texts cut, each naming how much was left out. */
function cut(value, own = false, key = '') {
	// Claude Code writes its own lists, such as of skills and tools, as attachments: every session carries them. Only
	// one that holds what the owner typed, or a hook's answer, is read in full.
	if (value?.type === 'attachment' && isObject(value.attachment) && !/queued|hook/.test(value.attachment.type)) {
		const { type, timestamp, attachment } = value
		return { type, timestamp, attachment: { type: attachment.type, leftOut: JSON.stringify(attachment).length } }
	}
	if (typeof value === 'string') {
		const most = own ? OWN_TEXT : OTHER_TEXT
		return value.length > most ? `${value.slice(0, most)}… [${value.length - most} more characters]` : value
	}
	if (Array.isArray(value)) return value.map((item) => cut(item, own))
	if (!isObject(value)) return value
	// `isMeta` is text the harness put in the owner's turn, such as a skill's body.
	const output = key === 'toolUseResult' || value.type === 'tool_result' || value.isMeta === true
	const mine = !output && (own || value.role === 'user' || value.type === 'user' || value.type === 'user_message')
	return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cut(v, mine, k)]))
}

/** How many lines the run has been handed of one listed file, counted from its start. */
const handed = (stage, item) => stage.served?.[item.key] ?? (item.memory ? 0 : item.from)

/** A memory file is marked by when it changed, so it is read only once every line of it was handed out. */
function confirmed(stage, item) {
	const lines = stage.served?.[item.key]
	if (lines === undefined) return 0
	if (!item.memory) return lines
	return lines >= stage.totals[item.key] ? item.to : 0
}

/** One line as a page holds it: never longer than a page, so that a harness can show it whole. */
function paged(n, entry) {
	const line = { n, entry }
	const text = JSON.stringify(entry)
	if (JSON.stringify(line).length <= PAGE) return line
	// Half a page, since quoting the text again can double it.
	return { n, entry: `${text.slice(0, PAGE / 2 - 100)}… [${text.length - PAGE / 2 + 100} more characters]` }
}

/**
 * Hands the run the next unread lines it listed. They count as handed out only once the run gives back the receipt that
 * ends the page, so a page that was cut short or thrown away counts for nothing and is printed again.
 */
function sessionsRead() {
	const repo = repository()
	if (!repo) return { error: 'not inside a git repository' }
	return locked(() => sessionsReadNow(repo))
}

function sessionsReadNow(repo) {
	const stage = openRun(repo, opt.run)
	if (!stage) return noRun()
	if (!stage.listed) return { error: 'run `sessions --run <id>` first' }
	const wanted = stage.listed.filter((item) => opt.key === undefined || item.key === opt.key)
	if (opt.key !== undefined && !wanted.length) return { error: `${opt.key} is not listed for this run` }
	if (opt.got !== undefined && opt.got !== stage.page?.receipt) {
		return { error: 'that is not the receipt of the last page: run `sessions read` without --got to print it again' }
	}
	// Where the run stands once it has confirmed the page before, and where it will stand once it confirms this one.
	const served = { ...stage.served, ...(opt.got === undefined ? {} : stage.page.served) }
	const next = {}
	const totals = { ...stage.totals }
	const parts = []
	const notRead = []
	const more = { files: 0, lines: 0 }
	let size = 0
	for (const item of wanted) {
		// A file already handed out to its end is not opened again.
		const end = item.memory ? totals[item.key] : item.to
		if (served[item.key] !== undefined && served[item.key] >= end) continue
		const standing = { ...stage, served }
		let entries
		try {
			entries = item.memory
				? readFileSync(item.path, 'utf8').split('\n')
				: entriesOf(item.harness, item.path).slice(0, item.to)
		} catch (error) {
			notRead.push({ source: item.path, reason: error.code ?? error.message })
			continue
		}
		totals[item.key] = entries.length
		let at = handed(standing, item)
		const lines = []
		while (at < entries.length) {
			const line = paged(at + 1, item.memory ? entries[at] : cut(entries[at] ?? null))
			const length = JSON.stringify(line).length
			// One line too long for a page still goes out, alone.
			if (size && size + length > PAGE) break
			// What names the file the lines are from takes room on the page too.
			size += length + (lines.length ? 0 : 2 * item.key.length)
			lines.push(line)
			at += 1
		}
		if (lines.length) {
			next[item.key] = at
			const { key, harness, session } = item
			parts.push({ key, harness, session, from: lines[0].n - 1, to: at, of: entries.length, lines })
		}
		// An empty file has no line to print, and so nothing to confirm.
		else if (!entries.length) served[item.key] = 0
		if (at < entries.length) {
			more.files += 1
			more.lines += entries.length - at
		}
	}
	const receipt = parts.length ? randomUUID().slice(0, 8) : undefined
	try {
		save(stageFile(repo, stage.id), { ...stage, served, totals, page: receipt && { receipt, served: next } })
	} catch (error) {
		return { error: error.message }
	}
	// The receipt is last, so output cut anywhere before its end loses it.
	return { parts, more, ...(notRead.length ? { notRead } : {}), ...(receipt ? { receipt } : {}) }
}

/** Whether a date is `YYYY-MM-DD`, or that with a time, and one the calendar has. */
function dated(text) {
	const parts = /^(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/.exec(text)
	if (!parts) return undefined
	const day = new Date(`${parts[1]}T00:00:00Z`)
	if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== parts[1]) return undefined
	const time = new Date(text)
	return Number.isNaN(time.getTime()) ? undefined : time
}

/** When a session or memory file last went on; `undefined` where it cannot be told. */
function lastActive(key) {
	const at = key.indexOf(':')
	const harness = key.slice(0, at)
	const file = key.slice(at + 1)
	try {
		const changed = statSync(file).mtime
		if (harness === 'memory') return changed
		const times = entriesOf(harness, file)
			.map((e) => Date.parse(e?.timestamp))
			.filter((t) => !Number.isNaN(t))
		return times.length ? new Date(times.reduce((a, b) => Math.max(a, b))) : changed
	} catch (error) {
		// A file that is gone is never listed again; one that is there and cannot be read may be.
		return error.code === 'ENOENT' ? undefined : now
	}
}

/**
 * Forgets read positions, so those sessions are listed again from their start: all, or those that went on since a
 * date. Nothing else in the record changes.
 */
function sessionsReset() {
	const refuse = (reason) => ({ reset: false, reason })
	// An argument it does not know, such as a mistyped `--since`, would otherwise read as "reset all".
	const unknown = Object.keys(opt).filter((name) => name !== 'since' && name !== 'now')
	if (positionals.length > 2 || unknown.length) return refuse('`sessions reset` takes only `--since <date>`')
	const since = opt.since === undefined ? undefined : dated(String(opt.since))
	if (opt.since !== undefined && !since) return refuse(`${JSON.stringify(opt.since)} is not a date: give YYYY-MM-DD`)
	const repo = repository()
	if (!repo) return refuse('not inside a git repository')
	return locked(() => {
		const record = loadRecord(repo)
		if (record.error) return refuse(`the decision record is left as it is (${record.error})`)
		const kept = {}
		let reset = 0
		for (const [key, position] of Object.entries(record.data.sessions ?? {})) {
			const active = since && lastActive(key)
			if (!since || (active && active >= since)) reset += 1
			else kept[key] = position
		}
		if (reset) {
			try {
				save(repo.record, { ...record.data, version: 1, sessions: kept })
			} catch (error) {
				return refuse(error.message)
			}
		}
		return { reset: true, files: reset, kept: Object.keys(kept).length }
	})
}

/**
 * The read positions a report moves: what it claims, no further than the run was handed. `unread` is every listed line
 * still not marked, and `overclaimed` each claim cut back.
 */
function readMarks(stage, recorded = {}, claims = []) {
	const claimed = new Map(claims.map((s) => [s.key, s.to]))
	const marks = {}
	const unread = []
	const overclaimed = []
	for (const item of stage.listed ?? []) {
		const before = recorded[item.key] ?? 0
		const claim = claimed.get(item.key) ?? 0
		const sure = confirmed(stage, item)
		// Positions reset since this run listed the file: what it was handed no longer follows on what is read.
		const follows = item.memory || before >= item.from
		const mark = follows ? Math.min(claim, sure) : 0
		if (mark > before) marks[item.key] = mark
		if (claim > Math.max(sure, before)) overclaimed.push(item.key)
		const reached = Math.max(mark, before)
		if (reached < item.to) {
			unread.push(item.memory ? { key: item.key } : { key: item.key, from: reached, to: item.to })
		}
	}
	const known = new Set((stage.listed ?? []).map((item) => item.key))
	for (const [key, to] of claimed) if (!known.has(key) && to > (recorded[key] ?? 0)) overclaimed.push(key)
	return { marks, unread, overclaimed }
}

const WINDOW = 90 * DAY
const MIN_SESSIONS = 20

/** Whether contiguous spans, with no gap between them, cover the whole window up to now (within the run's hour). */
function covers(spans, since) {
	let reached = since
	for (const span of [...spans].sort((a, b) => new Date(a.from) - new Date(b.from))) {
		const from = new Date(span.from).getTime()
		const to = span.to ? new Date(span.to).getTime() : now.getTime()
		if (to < reached) continue
		if (from > reached) return false
		reached = to
	}
	return reached >= now.getTime() - HOUR
}

function usage(command) {
	const repo = repository()
	if (!repo) return { error: 'not inside a git repository' }
	const record = loadRecord(repo)
	if (record.error) return { corrupt: true, reason: record.error }
	const tracking = setting(repo).value.usageTracking === 'on'
	const stage = openRun(repo, opt.run)
	if (!stage) return noRun()
	// Counted uses and covered spans are stored by `run report` only; until then this run reads them from its stage.
	const data = { coverage: {}, sessions: [], sections: {}, ...(stage?.usage ?? record.data.usage) }
	const persist = (result) => {
		try {
			save(stageFile(repo, stage.id), { ...stage, usage: data })
		} catch (error) {
			return { written: false, reason: error.message }
		}
		return result
	}

	if (command === 'cover') {
		if (!opt.harness) return { error: '--harness is required' }
		const spans = data.coverage[opt.harness] ?? []
		const last = spans.at(-1)?.to
		const oldest = opt.oldest ? new Date(opt.oldest) : now
		const from = last && oldest <= new Date(last) ? last : oldest.toISOString()
		const span = { from, to: now.toISOString(), covered: tracking, citable: opt.citable === 'true' }
		data.coverage[opt.harness] = [...spans, span]
		return persist({ written: true, span })
	}

	if (command === 'count') {
		if (!tracking) return { counted: 0, reason: 'usage tracking is off' }
		let input
		try {
			input = JSON.parse(readFileSync(0, 'utf8'))
		} catch (error) {
			return { error: `the input is not JSON (${error.message})` }
		}
		const spans = input.instructionSpans ?? data.instructionSpans ?? []
		data.instructionSpans = spans
		const counted = (date) =>
			spans.some((s) => new Date(date) >= new Date(s.from) && (!s.to || new Date(date) <= new Date(s.to)))
		data.countingSince ??= now.toISOString()
		for (const section of input.sections ?? []) data.sections[section] ??= { firstSeen: now.toISOString() }
		const byId = new Map(data.sessions.map((s) => [s.id, s]))
		let total = 0
		for (const session of (input.sessions ?? []).filter((s) => counted(s.date))) {
			const old = byId.get(session.id)
			const union = (key) => [...new Set([...(old?.[key] ?? []), ...(session[key] ?? [])])]
			byId.set(session.id, {
				id: session.id,
				// The latest day the session was read at, so a use in a resumed session stays inside the window.
				date: old && new Date(old.date) > new Date(session.date) ? old.date : session.date,
				available: union('available'),
				used: union('used'),
			})
			total += 1
		}
		data.sessions = [...byId.values()]
		if (input.sections) data.current = input.sections
		return persist({ counted: total })
	}

	if (command === 'skills') return skillUsage(repo, record.data, stage, data, persist)
	if (command !== 'eligible') return { error: 'usage takes cover, count, eligible, or skills' }
	if (!tracking) return { eligible: [], withheld: 'usage tracking is off' }
	const since = now.getTime() - WINDOW
	const withheld = (reason) => ({ eligible: [], withheld: reason })
	const harnesses = Object.entries(data.coverage)
	if (!harnesses.length) return withheld('no harness session record is covered')
	for (const [harness, spans] of harnesses) {
		const good = spans.filter((s) => s.covered && s.citable)
		if (!covers(good, since)) return withheld(`${harness}: the last 90 days are not fully covered by a citable record`)
	}
	if (!data.countingSince || new Date(data.countingSince) > since)
		return withheld('uses have been counted under 90 days')
	if (!covers(data.instructionSpans ?? [], since)) return withheld('the usage instruction was not loaded all 90 days')
	const inWindow = data.sessions.filter((s) => new Date(s.date) >= since)
	if (!inWindow.length) return withheld('no session was read in the last 90 days')
	const waiting = new Set((record.data.waiting ?? []).map((w) => w.section).filter(Boolean))
	const missing = (stage.harnesses ?? []).find((harness) => !data.coverage[harness])
	if (missing) return withheld(`${missing}: its session record was found and is not covered`)
	const eligible = []
	for (const [section, info] of Object.entries(data.sections)) {
		if (waiting.has(section) || new Date(info.firstSeen) > since) continue
		if (data.current && !data.current.includes(section)) continue
		const declined = info.declined ? new Date(info.declined) : undefined
		if (declined && declined > since) continue
		if (inWindow.some((s) => s.used.includes(section))) continue
		const available = data.sessions
			.filter((s) => s.available.includes(section) && (!declined || new Date(s.date) > declined))
			.sort((a, b) => new Date(a.date) - new Date(b.date))
		if (available.length < MIN_SESSIONS) continue
		if (available.slice(-MIN_SESSIONS).some((s) => s.used.includes(section))) continue
		eligible.push({
			section,
			uses: 0,
			sessions: available.length,
			from: new Date(since).toISOString().slice(0, 10),
			to: now.toISOString().slice(0, 10),
			describeAs: 'not cited',
			say: `${section}: cited 0 times in ${available.length} sessions from ${new Date(since).toISOString().slice(0, 10)} to ${now.toISOString().slice(0, 10)}. Not cited, which does not show it was not followed.`,
		})
	}
	return { eligible, withheld: null }
}

// The folders a harness finds a repository's skills in. A skill's source kept elsewhere, such as in a plugin the
// repository publishes, is not one the repository's agents are given to use.
const SKILL_FOLDERS = ['.claude', '.agents', '.github', '.cursor', '.codex', '.gemini', '.opencode']
// What a harness's session record would show of a skill load: every load, only some (the rest as a file read), or
// unknown for a harness not listed.
const LOADS = { 'claude-code': 'recorded', 'gemini-cli': 'recorded', codex: 'inferred' }
const SKILL_KEY = /^(skill|install):/
// The skill folders each harness loads. A session is evidence that a skill went unused only where its harness could
// have loaded it, so a harness or folder not listed here gives none.
const LOADED_FOLDERS = {
	'claude-code': ['.claude'],
	'gemini-cli': ['.gemini', '.agents'],
	codex: ['.codex', '.agents'],
}

function frontmatter(file) {
	try {
		return readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
	} catch {
		return ''
	}
}

/** The values of one frontmatter key, written inline or as a list. */
function listed(text, key) {
	const found = text.match(new RegExp(`^\\s*${key}:[ \\t]*(.*)((?:\\r?\\n[ \\t]*-[ \\t].*)*)`, 'm'))
	if (!found) return []
	return `${found[1].replace(/[[\]]/g, '')},${found[2].replace(/^[ \t]*-[ \t]/gm, ',')}`
		.split(',')
		.map((v) => v.trim().replace(/^["']|["']$/g, ''))
		.filter(Boolean)
}

/**
 * Every word a frontmatter block declares under a key, whatever its form: inline, a list, a list of maps, or a map.
 * It takes more than the names, which only keeps more.
 */
function declared(text, key) {
	const lines = text.split(/\r?\n/)
	return lines.flatMap((line, i) => {
		const head = line.match(new RegExp(`^([ \\t]*)["']?${key}["']?:(.*)$`))
		if (!head) return []
		const block = [head[2]]
		for (const next of lines.slice(i + 1)) {
			const indent = next.length - next.trimStart().length
			if (next.trim() && indent <= head[1].length && !next.trimStart().startsWith('-')) break
			block.push(next)
		}
		return block
			.join('\n')
			.split(/[\s,[\]{}"'#|>]+/)
			.map((word) => word.replace(/:$/, ''))
			.filter((word) => word && word !== '-')
	})
}

const entriesIn = (dir) => {
	try {
		return readdirSync(dir)
	} catch {
		return []
	}
}

/** The skills of one folder of skills, each by the names it goes by. */
function skillsIn(folder) {
	return entriesIn(folder).flatMap((name) => {
		const file = path.join(folder, name, 'SKILL.md')
		if (!existsSync(file)) return []
		const text = frontmatter(file)
		const real = realpathSync(path.join(folder, name))
		return [{ name, file, real, names: union([name], listed(text, 'name')), depends: declared(text, 'dependencies') }]
	})
}

// Another tool's file, so its version is not the one `load` accepts.
function readJson(file) {
	try {
		return JSON.parse(readFileSync(file, 'utf8')) ?? undefined
	} catch {
		return undefined
	}
}

// What a plugin may hold and still bring nothing but skills: manifests and documents.
const PLAIN =
	/^(skills|docs|\.claude-plugin|\.cursor-plugin|\.codex-plugin|\.git.*|plugin\.json|package\.json|(readme|license|licence|changelog|notice)(\..*)?|.*\.md)$/i
const COUNTED_APART = ['hooks', 'agents', '.mcp.json']
const OTHER_PARTS = [
	'commands',
	'mcpServers',
	'lspServers',
	'outputStyles',
	'monitors',
	'themes',
	'channels',
	'bin',
	'experimental',
]

/** Whether a folder a manifest names for skills holds nothing but skills and documents. */
const onlySkills = (folder) =>
	entriesIn(folder).every((name) => name.endsWith('.md') || existsSync(path.join(folder, name, 'SKILL.md')))

/** What an install brings besides skills, or why it cannot be looked into; nothing when it brings only skills. */
function besides(dir) {
	const names = entriesIn(dir)
	const manifests = ['plugin.json', '.claude-plugin/plugin.json']
		.map((file) => path.join(dir, file))
		.filter((file) => existsSync(file))
		.map((file) => readJson(file))
	if (!names.length || !manifests.length || manifests.some((m) => !m)) return { unknown: true }
	const pack = names.includes('package.json') ? readJson(path.join(dir, 'package.json')) : {}
	const skillFolders = manifests
		.flatMap((m) => [m.skills ?? []].flat())
		.filter((at) => typeof at === 'string')
		.map((at) => path.resolve(dir, at))
	const plain = (name) =>
		PLAIN.test(name) || (skillFolders.includes(path.resolve(dir, name)) && onlySkills(path.join(dir, name)))
	const parts = [
		...names.filter((name) => COUNTED_APART.includes(name) || !plain(name)),
		...[...manifests, pack ?? { bin: true }].flatMap((m) =>
			['hooks', 'agents', ...OTHER_PARTS, 'main', 'exports'].filter((key) => m[key] !== undefined),
		),
	]
	return parts.length ? { parts: [...new Set(parts)] } : undefined
}

/** The path inside the repository, or nothing when it is outside it. */
function inRepo(root, real) {
	const at = path.relative(root, real)
	return at && !at.startsWith('..') && !path.isAbsolute(at) ? at.split(path.sep).join('/') : undefined
}

/** Whether a repository path lies in a folder a harness loads skills from. */
const loadedFrom = (at) => at.split('/').some((part) => SKILL_FOLDERS.includes(part))

/** Every file under a folder, as `/` paths in byte order. */
function filesIn(dir, skip = () => false, prefix = '', seen = new Set()) {
	const real = realpathSync(dir)
	if (seen.has(real)) return []
	const inside = new Set(seen).add(real)
	return readdirSync(dir, { withFileTypes: true })
		.flatMap((entry) => {
			const full = path.join(dir, entry.name)
			const folder = entry.isSymbolicLink() ? statSync(full).isDirectory() : entry.isDirectory()
			if (skip(entry.name, folder)) return []
			return folder ? filesIn(full, skip, `${prefix}${entry.name}/`, inside) : [`${prefix}${entry.name}`]
		})
		.sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)))
}

/** One fingerprint of a skill folder's files, or nothing when it cannot be read. */
function digest(dir, skip, normalize = (content) => content) {
	try {
		const hash = createHash('sha256')
		for (const file of filesIn(dir, skip)) {
			const content = normalize(readFileSync(path.join(dir, file)))
			hash.update(file).update('\0').update(String(content.length)).update('\0').update(content)
		}
		return hash.digest('hex')
	} catch {
		return undefined
	}
}

// `computedHash` of `skills-lock.json` version 2, as the `skills` CLI computes it.
const lockDigest = (dir) =>
	digest(
		dir,
		(name, folder) => name === 'metadata.json' || (folder && ['.git', '__pycache__', '__pypackages__'].includes(name)),
		(content) =>
			content.includes(0) ? content : Buffer.from(content.toString('latin1').replaceAll('\r\n', '\n'), 'latin1'),
	)

/** The folder name the `skills` CLI gives a skill of this name. */
const folderName = (name) =>
	name
		.toLowerCase()
		.replace(/[^a-z0-9._]+/g, '-')
		.replace(/^[.-]+|[.-]+$/g, '')
		.slice(0, 255)

/** The files of the repository, at any depth, that these patterns name and git does not ignore. */
function repoFiles(root, ...patterns) {
	const listing = git('-C', root, 'ls-files', '-z', '--cached', '--others', '--exclude-standard', ...patterns)
	return (listing ?? '').split('\0').filter(Boolean)
}

/** Whether a repository path is an agent definition in a harness's folder, at any depth. */
const agentDefinition = (file) =>
	file.split('/').some((part, i, parts) => SKILL_FOLDERS.includes(part) && parts[i + 1] === 'agents')

/** The skill files the repository keeps outside the folders a harness loads skills from. */
function ownSkills(root) {
	return repoFiles(root, '*SKILL.md').filter((file) => path.posix.basename(file) === 'SKILL.md' && !loadedFrom(file))
}

/** The digests of those skills that have a folder of their own. */
function originals(root) {
	return new Set(
		ownSkills(root)
			.filter((file) => file.includes('/'))
			.map((file) => digest(path.join(root, path.posix.dirname(file))))
			.filter(Boolean),
	)
}

/** Whether git holds every file of this folder as it is now. An ignored file is not held. */
function committed(root, at) {
	const tracked = git('-C', root, 'ls-files', '--', at)
	const changed = git('-C', root, 'status', '--porcelain', '--ignored', '--untracked-files=all', '--', at)
	return Boolean(tracked) && changed === ''
}

/** Whether the frontmatter has `internal: true` directly under `metadata`. */
function internal(file) {
	const lines = frontmatter(file).split(/\r?\n/)
	const at = lines.findIndex((line) => /^metadata:\s*$/.test(line))
	if (at < 0) return false
	let indent
	for (const line of lines.slice(at + 1)) {
		const text = line.trim()
		if (!text) continue
		const width = line.length - line.trimStart().length
		indent ??= width
		if (!width || width < indent) return false
		if (width === indent && /^internal:\s+true$/.test(text)) return true
	}
	return false
}

const unreadable = { kept: 'its contents cannot be found', label: 'in plugins that cannot be read' }
const outside = { kept: 'it is linked outside the repository', label: 'linked outside the repository' }

/**
 * What of one of the repository's skills may be proposed for removal: only what has its original elsewhere. Gives the
 * paths to remove, or why the skill is kept.
 */
function removable(root, entries, lock, sources) {
	const at = (entry) => inRepo(root, entry.path)
	const locked = Object.keys(lock?.skills ?? {}).find((key) =>
		entries.some((e) => folderName(key) === e.folder || e.names.includes(key)),
	)
	if (locked !== undefined) {
		const hash = lock.version === 2 ? lock.skills[locked]?.computedHash : undefined
		const unedited = hash && entries.every((e) => lockDigest(e.real) === hash)
		if (!unedited)
			return {
				kept: 'it cannot be shown unedited since `npx skills` installed it',
				label: 'installed and not shown unedited',
			}
		const remove = entries.map(at)
		// A path outside the repository is not one a removal can name.
		if (remove.includes(undefined)) return outside
		return { remove: [...new Set(remove)], lock: locked }
	}
	const remove = []
	let kept = { kept: 'its original cannot be shown to live elsewhere', label: 'written here' }
	for (const entry of entries) {
		const real = inRepo(root, entry.real)
		if (entry.link) {
			if (real && at(entry)) remove.push(at(entry))
			else kept = outside
		} else if (real && loadedFrom(real) && sources().has(digest(entry.real))) {
			remove.push(real)
		} else if (real && internal(path.join(entry.real, 'SKILL.md'))) {
			if (committed(root, real)) remove.push(real)
			else kept = { kept: 'it is written here and not committed', label: 'written here and not committed' }
		}
	}
	return remove.length ? { remove: [...new Set(remove)] } : kept
}

/** The Markdown files under a folder. What is not a folder, or cannot be read, holds none. */
const markdownIn = (dir, depth = 0) =>
	entriesIn(dir).flatMap((name) => {
		const full = path.join(dir, name)
		if (name.endsWith('.md')) return [full]
		return depth < 4 ? markdownIn(full, depth + 1) : []
	})

/** The agent definitions a plugin's manifests name beyond its `agents` folder. */
const namedAgents = (dir, ...manifests) =>
	[path.join(dir, 'agents'), ...manifests.flatMap((m) => [m?.agents ?? []].flat())]
		.filter((at) => typeof at === 'string')
		.map((at) => path.resolve(dir, at))

/** The skills a plugin brings, in its `skills` folder and those its manifests name. */
function pluginSkills(dir, ...manifests) {
	const folders = union(
		['skills'],
		manifests.flatMap((m) => [m?.skills ?? []].flat()),
	)
	const found = folders.flatMap((folder) => skillsIn(path.resolve(dir, folder)))
	return [...new Map(found.map((s) => [s.name, s])).values()]
}

/**
 * The skill files of a plugin that `skillsIn` did not give, so their uses are not counted, or nothing when the plugin
 * cannot be walked.
 */
function unreadSkills(dir, skills) {
	const read = new Set(skills.map((s) => s.file))
	try {
		return filesIn(dir, (name, folder) => folder && ['.git', 'node_modules'].includes(name))
			.filter((file) => path.posix.basename(file) === 'SKILL.md')
			.map((file) => path.resolve(dir, file))
			.filter((file) => !read.has(file))
	} catch {
		return undefined
	}
}

/** Makes a use under one name of a skill folder, such as a differently named link, a use under all of them. */
function shareNames(skills) {
	const names = new Map()
	for (const { real, names: own } of skills) names.set(real, union(names.get(real), [...own, path.basename(real)]))
	for (const skill of skills) skill.names = union(skill.names, names.get(skill.real))
}

const SCRIPT_FILE =
	/\.(?:sh|bash|zsh|fish|ps1|psm1|bat|cmd|py|rb|pl|php|js|cjs|mjs|jsx|ts|cts|mts|tsx|go|rs|mk)$|(?:^|\/)(?:(?:GNU)?[Mm]akefile|[Jj]ustfile|Taskfile\.ya?ml|Rakefile|Dockerfile)$/
const CI_AND_HOOK_FILE =
	/^\.(?:github\/(?:workflows|actions)|circleci|buildkite|husky|githooks)\/|^(?:\.gitlab-ci\.yml|azure-pipelines\.yml|bitbucket-pipelines\.yml|Jenkinsfile)$|(?:^|\/)(?:\.?lefthook(?:-local)?\.ya?ml|\.pre-commit-config\.yaml|hooks\.json)$|(?:^|\/)hooks\/[^/]+$/
const HOOK_SETTINGS = /(?:^|\/)\.(?:claude|gemini|cursor|codex)\/settings(?:\.local)?\.json$/

/** The text of a repository file that can run something: the part of it that does, where the rest only declares. */
function runText(root, file) {
	const full = path.join(root, file)
	try {
		if (path.posix.basename(file) === 'package.json') {
			const pack = readJson(full)
			return JSON.stringify(['scripts', 'lint-staged', 'husky', 'simple-git-hooks'].map((key) => pack?.[key] ?? null))
		}
		// A settings file also lists the enabled plugins, which is not a use of one.
		if (HOOK_SETTINGS.test(file))
			return JSON.stringify([readJson(full)?.hooks ?? null, readJson(full)?.statusLine ?? null])
		const text = readFileSync(full, 'utf8')
		const bare = !path.posix.basename(file).includes('.')
		return SCRIPT_FILE.test(file) ||
			(CI_AND_HOOK_FILE.test(file) && !file.endsWith('.md')) ||
			(bare && text.startsWith('#!'))
			? text
			: ''
	} catch {
		return ''
	}
}

/** The scripts, hooks, and CI jobs of the repository, whose use of a skill no session record shows. */
function runners(root) {
	// Git ignores the local settings file, and its hooks run all the same.
	const files = union(repoFiles(root), ['.claude/settings.local.json', '.gemini/settings.local.json'])
	return files.map((file) => ({ file, text: runText(root, file) })).filter((runner) => runner.text)
}

/**
 * Whether a script, hook, or CI job outside an install's own folders names it or one of its skills, by name or path.
 * A name that is a common word matches too often, which only keeps more.
 */
function namedByRunner(install, runners) {
	const names = [...(install.plugin ? [install.plugin] : []), ...install.skills.flatMap((s) => s.names)].map((name) =>
		name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
	)
	if (!names.length) return false
	const word = new RegExp(`(?<![\\w-])(?:${names.join('|')})(?![\\w-])`, 'i')
	const own = (file) => install.folders.some((folder) => file === folder || file.startsWith(`${folder}/`))
	return runners.some(({ file, text }) => !own(file) && word.test(text))
}

/**
 * The repository's skills, those of the plugins its settings enable, and what each declares it needs. A plugin's
 * skills are one install; every other skill is its own.
 */
function inventory(repo) {
	const claude = process.env.CLAUDE_CONFIG_DIR || path.join(HOME, '.claude')
	const installs = []
	const needs = []
	const local = new Map()
	const root = realpathSync(repo.root)
	for (const folder of SKILL_FOLDERS) {
		const skillsDir = path.join(root, folder, 'skills')
		for (const skill of skillsIn(skillsDir)) {
			const entry = path.join(skillsDir, skill.name)
			const link = lstatSync(entry).isSymbolicLink()
			// Where a linked parent folder leads is where the skill really is.
			const here = path.join(realpathSync(skillsDir), skill.name)
			const old = local.get(skill.name)
			const entries = old?.entries ?? []
			if (!entries.some((e) => e.path === here)) {
				entries.push({ folder: skill.name, names: skill.names, path: here, real: realpathSync(entry), link })
			}
			local.set(skill.name, {
				name: skill.name,
				// The folder it was found in, not where that leads, says which harnesses load it.
				folders: union(old?.folders, [folder]),
				names: union(old?.names, skill.names),
				depends: union(old?.depends, skill.depends),
				entries,
			})
		}
	}
	const linked = [...local.values()].flatMap((skill) =>
		skill.entries.map((entry) => ({ skill, real: entry.real, names: skill.names })),
	)
	shareNames(linked)
	for (const { skill, names } of linked) skill.names = union(skill.names, names)
	const lock = readJson(path.join(root, 'skills-lock.json'))
	let found
	const sources = () => {
		found ??= originals(root)
		return found
	}
	for (const skill of local.values()) {
		installs.push({
			id: `skill:${skill.name}`,
			folders: skill.entries.flatMap((e) => [e.path, e.real].map((at) => inRepo(root, at))).filter(Boolean),
			skills: [
				{
					key: skill.name,
					names: skill.names,
					reals: skill.entries.map((e) => e.real),
					harnesses: Object.keys(LOADED_FOLDERS).filter((h) =>
						LOADED_FOLDERS[h].some((folder) => skill.folders.includes(folder)),
					),
				},
			],
			...removable(root, skill.entries, lock, sources),
		})
		needs.push({ from: `skill:${skill.name}`, on: skill.depends })
	}
	const enabled = {}
	const settings = {}
	for (const file of ['settings.json', 'settings.local.json']) {
		const own = readJson(path.join(repo.root, '.claude', file))?.enabledPlugins
		Object.assign(enabled, own)
		for (const [id, on] of Object.entries(own ?? {}))
			if (on === true) settings[id] = [...(settings[id] ?? []), `.claude/${file}`]
	}
	const installed = readJson(path.join(claude, 'plugins', 'installed_plugins.json'))?.plugins ?? {}
	const roots = repo.worktrees
	const agentFolders = [
		...SKILL_FOLDERS.flatMap((folder) => [path.join(repo.root, folder, 'agents'), path.join(HOME, folder, 'agents')]),
		path.join(claude, 'agents'),
	]
	// The user's own skills may need one of the repository's skills or plugins.
	for (const folder of new Set([...SKILL_FOLDERS.map((f) => path.join(HOME, f)), claude])) {
		for (const skill of skillsIn(path.join(folder, 'skills'))) needs.push({ from: skill.file, on: skill.depends })
	}
	// A plugin the user enabled for every repository brings agent definitions and dependencies, and no skill to remove.
	for (const [id, on] of Object.entries(readJson(path.join(claude, 'settings.json'))?.enabledPlugins ?? {})) {
		const dir = on === true && [installed[id] ?? []].flat().find((i) => !i.projectPath)?.installPath
		if (!dir || id in enabled) continue
		const manifest = readJson(path.join(dir, '.claude-plugin', 'plugin.json'))
		const open = readJson(path.join(dir, 'plugin.json'))
		agentFolders.push(...namedAgents(dir, manifest, open))
		const theirs = pluginSkills(dir, manifest, open).flatMap((s) => s.depends)
		needs.push({ from: dir, on: [...theirs, ...[manifest?.dependencies, open?.dependencies].flat()] })
	}
	for (const [id, on] of Object.entries(enabled)) {
		if (on !== true) continue
		const plugin = id.split('@')[0]
		const all = [installed[id] ?? []].flat()
		const dir = (all.find((i) => roots.includes(i.projectPath)) ?? all.find((i) => !i.projectPath))?.installPath
		if (!dir || !existsSync(dir)) {
			installs.push({ id: `install:${id}`, plugin, folders: [], skills: [], ...unreadable })
			continue
		}
		const manifest = readJson(path.join(dir, '.claude-plugin', 'plugin.json')) ?? {}
		const open = readJson(path.join(dir, 'plugin.json')) ?? {}
		const skills = pluginSkills(dir, manifest, open)
		const extra = besides(dir)
		const unread = unreadSkills(dir, skills)
		const why =
			!unread || extra?.unknown
				? unreadable
				: extra
					? {
							kept: `it also brings ${extra.parts.join(', ')}`,
							label: `in plugins that also bring ${extra.parts.join(', ')}`,
						}
					: unread.length
						? { kept: 'it holds a skill in a layout that is not read', label: 'in plugins with a layout not read' }
						: {}
		installs.push({
			id: `install:${id}`,
			plugin,
			folders: [inRepo(root, realpathSync(dir))].filter(Boolean),
			settings: settings[id],
			skills: skills.map((s) => ({
				key: `${plugin}:${s.name}`,
				names: s.names,
				reals: [s.real],
				harnesses: ['claude-code'],
			})),
			...why,
		})
		for (const file of unread ?? [])
			needs.push({ from: `install:${id}`, on: declared(frontmatter(file), 'dependencies') })
		agentFolders.push(...namedAgents(dir, manifest, open))
		needs.push({
			from: `install:${id}`,
			on: [...skills.flatMap((s) => s.depends), ...[manifest.dependencies, open.dependencies].flat()],
		})
	}
	// Every skill and plugin manifest the repository holds, at any depth, declares what it needs too.
	for (const file of repoFiles(root, '*SKILL.md', '*plugin.json')) {
		const name = path.posix.basename(file)
		if (name === 'SKILL.md')
			needs.push({ from: file, on: declared(frontmatter(path.join(root, file)), 'dependencies') })
		if (name !== 'plugin.json') continue
		const manifest = readJson(path.join(root, file))
		if (manifest?.dependencies) needs.push({ from: file, on: [manifest.dependencies].flat() })
	}
	const preloads = []
	const nested = repoFiles(root, '*.md')
		.filter(agentDefinition)
		.map((file) => path.join(root, file))
	const definitions = [...agentFolders.flatMap((at) => (at.endsWith('.md') ? [at] : markdownIn(at))), ...nested]
	for (const file of new Set(definitions)) {
		// A skill an agent definition preloads is loaded without a call the record is known to show.
		preloads.push({ from: file, on: declared(frontmatter(file), 'skills') })
	}
	const all = installs.flatMap((install) => install.skills)
	const aliases = all.flatMap((skill) => skill.reals.map((real) => ({ real, names: skill.names, skill })))
	shareNames(aliases)
	for (const { skill, names } of aliases) skill.names = union(skill.names, names)
	return { installs, needs, preloads, runners: runners(root) }
}

/** The names a declaration of dependencies gives: a string, `{name, marketplace}`, or a map by name. */
const dependencyNames = (declared) =>
	declared.flatMap((d) => {
		// Every part of `name@marketplace`, `owner/repo@skill`, and the like may be the name meant.
		if (typeof d === 'string') return [d, ...d.split(/[@/#]/).filter(Boolean)]
		if (!isObject(d)) return []
		if (typeof d.name !== 'string') return [...Object.keys(d), ...dependencyNames(Object.values(d).flat())]
		return [
			...dependencyNames([d.name, d.skill].filter(Boolean)),
			...(d.marketplace ? [`${d.name}@${d.marketplace}`] : []),
		]
	})

/** Whether what something declares it needs names this install or one of its skills. */
function depended(install, needs) {
	const wanted = new Set([
		...(install.plugin ? [install.plugin, install.id.slice('install:'.length)] : []),
		...install.skills.flatMap((s) => (install.plugin ? [s.key, ...s.names] : s.names)),
	])
	return needs.some(({ from, on }) => from !== install.id && dependencyNames(on).some((name) => wanted.has(name)))
}

const READS = /\b(?:cat|sed|head|tail|less|more|nl|bat)\b/
const readOf = (file) => String(file ?? '').match(/([^/\\]+)[\\/]SKILL\.md$/)?.[1]

/** The skill files a shell command that reads names, a bare `SKILL.md` by the folder it is read from. */
function shellReads(command, cwd) {
	const text = String(command ?? '')
	if (!READS.test(text)) return []
	const found = [...text.matchAll(/([^/\\\s'"=;|&]+)[\\/]SKILL\.md\b/g)].map((m) => m[1])
	// A pattern for the files in a skill's folder that can name its `SKILL.md`, such as `skills/*/*.md`.
	for (const [, name, file] of text.matchAll(
		/\bskills[\\/]([^/\\\s'"=;|&]+)[\\/]([^/\\\s'"=;|&]*[*?[{][^/\\\s'"=;|&]*)/g,
	)) {
		if (globbed(file).test('SKILL.md')) found.push(name)
	}
	if (/(?<![\\/\w.-])SKILL\.md\b/.test(text)) {
		const moves = [...text.matchAll(/\b(?:cd|pushd)\s+(?:--\s+)?["']?([^\s"';&|]+)/g)].map((m) => m[1])
		for (const dir of [cwd, ...moves].filter(Boolean)) {
			found.push(
				String(dir)
					.replace(/[\\/]+$/, '')
					.split(/[\\/]/)
					.pop(),
			)
		}
	}
	return found
}

/** The skill names one call of a tool loads, in the shapes the harnesses record one. */
function callLoads(name, input) {
	const given = typeof input === 'string' ? input : JSON.stringify(input ?? '')
	let args = input
	if (typeof input === 'string') {
		try {
			args = JSON.parse(input)
		} catch {}
	}
	if (name === 'Skill' || name === 'activate_skill') return [args?.skill ?? args?.name].filter(Boolean)
	if (/^(Read|read_file|read_many_files)$/.test(name)) {
		return [args?.file_path, args?.absolute_path, args?.path, args?.paths].flat().map(readOf).filter(Boolean)
	}
	if (/bash|shell|exec|command/i.test(name)) {
		const command = [args?.command ?? args?.cmd ?? given].flat().join(' ')
		return shellReads(command, args?.workdir ?? args?.cwd)
	}
	return []
}

/** The skill names one line of a session record shows loaded. A list of the skills on offer loads none. */
function lineLoads(entry) {
	const found = []
	const walk = (value) => {
		if (Array.isArray(value)) return value.forEach(walk)
		if (!isObject(value)) return
		const input = value.input ?? value.args ?? value.arguments
		if (typeof value.name === 'string' && input !== undefined) found.push(...callLoads(value.name, input))
		if (value.type === 'local_shell_call') found.push(...callLoads('shell', value.action))
		Object.values(value).forEach(walk)
	}
	// A compaction's summary replays what was loaded before it.
	if (entry?.isCompactSummary || entry?.type === 'attachment') return found
	walk(entry)
	// What the owner typed: a skill run by its slash name, or named to Codex.
	const message = entry?.message ?? entry?.payload
	if ((message?.role === 'user' || entry?.type === 'user') && !entry?.toolUseResult && !entry?.isMeta) {
		const texts = [message?.content].flat().map((part) => (typeof part === 'string' ? part : (part?.text ?? '')))
		for (const text of texts) {
			for (const m of text.matchAll(
				/^\s*(?:<command-message>[^<]*<\/command-message>\s*)?<command-name>\/?([^<\s]+)</g,
			))
				found.push(m[1])
			for (const m of text.matchAll(/^\s*<skill>\s*<name>([^<]+)<\/name>/g)) found.push(m[1])
		}
	}
	return found
}

/** A shell's glob as a pattern, read to match no less than the shell would. */
const globbed = (glob) =>
	new RegExp(
		`^${glob
			.split(/(\*|\?|\[[^\]]*\]|\{[^}]*\})/)
			.map((part, i) => (i % 2 ? '.*' : part.replace(/[.+^$()|[\]{}\\]/g, '\\$&')))
			.join('')}$`,
	)

/** Whether a name a harness shows is one of this skill's. */
function named(shown, install, skill) {
	if (/[*?[{]/.test(shown)) return skill.names.some((name) => globbed(shown).test(name))
	if (install.plugin && shown.startsWith(`${install.plugin}:`))
		return skill.names.includes(shown.slice(install.plugin.length + 1))
	return skill.names.includes(shown) || shown === skill.key
}

/**
 * Counts the skill loads the session records show, with the span each harness's record covers, and says which skills
 * and installs have had no use long enough to propose removing.
 */
function skillUsage(repo, record, stage, data, persist) {
	const { value, notices } = setting(repo)
	const before = data.skills
	const waiting = (record.waiting ?? []).filter((w) => SKILL_KEY.test(w.section ?? ''))
	const done = (result) => {
		const keep = new Set((result.eligible ?? []).map((e) => e.section))
		const stale = waiting.filter((w) => !w.hold && !keep.has(w.section)).map((w) => w.id)
		data.skillsChecked = [...keep]
		return persist({
			tracking: value.skillTracking,
			eligible: [],
			kept: [],
			...result,
			...(stale.length ? { stale } : {}),
			...(notices.length ? { notices } : {}),
		})
	}
	const span = (spans, oldest, more) => {
		// Time noted as read with tracking off is covered once a run with it on reads it again.
		const last = spans.filter((s) => s.covered).at(-1)?.to
		const from = last && oldest <= new Date(last) ? last : oldest.toISOString()
		return [...spans, { from, to: now.toISOString(), ...more }]
	}
	if (value.skillTracking !== 'on') {
		// Time read with tracking off is not covered, so it is noted only where there is something to leave a gap in.
		if (before) {
			const coverage = Object.fromEntries(
				Object.entries(before.coverage).map(([harness, spans]) => [
					harness,
					span(spans, now, { covered: false, loads: LOADS[harness] ?? 'unknown' }),
				]),
			)
			data.skills = { ...before, coverage }
		}
		return done({ withheld: 'skill tracking is off' })
	}
	const { installs, needs, preloads, runners } = inventory(repo)
	const skills = { countingSince: now.toISOString(), coverage: {}, sessions: [], skills: {}, declined: {}, ...before }
	skills.skills = { ...skills.skills }
	const all = installs.flatMap((install) => install.skills.map((skill) => ({ install, skill })))
	// A skill seen to be gone starts over when it comes back.
	const present = new Set(all.map(({ skill }) => skill.key))
	for (const [key, info] of Object.entries(skills.skills)) {
		if (!present.has(key)) skills.skills[key] = { ...info, gone: true }
	}
	for (const { skill } of all) {
		const info = skills.skills[skill.key]
		if (!info || info.gone) skills.skills[skill.key] = { firstSeen: now.toISOString() }
	}

	const read = new Map()
	const oldest = {}
	// The earliest day a session still on record last went on: what went on after it cannot have been cleared by age,
	// which one session that merely started long ago does not show.
	const retained = {}
	const failed = new Set()
	const reflected = new Map()
	const subagents = []
	const listing = sessions(({ harness, session, entries, all, spans: found, time, sub }) => {
		const at = new Date(time)
		if (!oldest[harness] || at < oldest[harness]) oldest[harness] = at
		const times = all.map((entry) => Date.parse(entry?.timestamp)).filter((t) => !Number.isNaN(t))
		const last = times.length ? new Date(times.reduce((a, b) => Math.max(a, b))) : at
		if (!sub && (!retained[harness] || last < retained[harness])) retained[harness] = last
		// A reflection that never reported hides nothing: what follows it may be the user's own work. This run has not
		// reported yet either, and its own reads stay hidden.
		const spans = found.filter(
			(s) => !s.open || (opt.run && JSON.stringify(all[s.from - 1])?.includes(startMarker(opt.run))),
		)
		const seen = read.get(session) ?? { id: session, date: at.toISOString(), used: new Set() }
		seen.harness = harness
		if (sub) subagents.push({ session, entries, spans })
		else reflected.set(session, timesOf(all, spans))
		entries.forEach((entry, i) => {
			const stamp = new Date(entry?.timestamp ?? at)
			if (stamp > new Date(seen.date)) seen.date = stamp.toISOString()
			// What a reflection reads of a skill, as its prune pass does, is no use of it.
			if (sub || spans.some((s) => i + 1 >= s.from && i + 1 <= s.to)) return
			for (const name of lineLoads(entry)) seen.used.add(name)
		})
		read.set(session, seen)
	})
	if (listing.error || listing.corrupt) return { error: listing.error ?? listing.reason }
	for (const problem of listing.notRead) failed.add(problem.harness)
	// A subagent's lines are numbered apart, so the time places them: one a reflection started reads for that
	// reflection. A line with no time, or past the reflection's end, is a use.
	for (const { session, entries, spans } of subagents) {
		const during = (entry) =>
			(reflected.get(session) ?? []).some(
				([from, to]) => Date.parse(entry?.timestamp) >= from && Date.parse(entry.timestamp) <= to,
			)
		const started = during(entries.find((entry) => !Number.isNaN(Date.parse(entry?.timestamp))))
		entries.forEach((entry, i) => {
			if (spans.some((s) => i + 1 >= s.from && i + 1 <= s.to) || (started && during(entry))) return
			for (const name of lineLoads(entry)) read.get(session).used.add(name)
		})
	}

	const byId = new Map(skills.sessions.map((s) => [s.id, s]))
	for (const session of read.values()) {
		const old = byId.get(session.id)
		const date = old && new Date(old.date) > new Date(session.date) ? old.date : session.date
		const used = all
			.filter(({ install, skill }) => [...session.used].some((name) => named(name, install, skill)))
			.map(({ skill }) => skill.key)
		const available = all
			.filter(({ skill }) => skill.harnesses.includes(session.harness))
			.filter(({ skill }) => new Date(skills.skills[skill.key].firstSeen) <= new Date(date))
			.map(({ skill }) => skill.key)
		byId.set(session.id, {
			id: session.id,
			date,
			available: union(old?.available, available),
			used: union(old?.used, used),
			// The names as shown, so a use of a skill absent in this run still counts once it is here again.
			shown: union(old?.shown, [...session.used]),
		})
	}
	skills.sessions = [...byId.values()]
	skills.coverage = { ...skills.coverage }
	for (const [harness, started] of Object.entries(oldest)) {
		if (failed.has(harness)) continue
		skills.coverage[harness] = span(skills.coverage[harness] ?? [], retained[harness] ?? started, {
			covered: true,
			loads: LOADS[harness] ?? 'unknown',
		})
	}
	data.skills = skills

	const since = now.getTime() - WINDOW
	const withheld = (reason) => done({ counted: read.size, withheld: reason })
	const harnesses = union(
		Object.keys(skills.coverage),
		union(stage.harnesses, union(Object.keys(oldest), union([...failed], Object.keys(data.coverage)))),
	)
	if (!harnesses.length) return withheld('no harness session record is covered')
	for (const harness of harnesses) {
		if (LOADS[harness] !== 'recorded') return withheld(`${harness}: its session record does not show every skill load`)
		const good = (skills.coverage[harness] ?? []).filter((s) => s.covered && s.loads === 'recorded')
		if (!covers(good, since)) return withheld(`${harness}: the last 90 days are not fully covered`)
	}
	if (new Date(skills.countingSince) > since) return withheld('skill uses have been counted under 90 days')
	const inWindow = skills.sessions.filter((s) => new Date(s.date) >= since)
	if (!inWindow.length) return withheld('no session was read in the last 90 days')

	/**
	 * Nothing while the skill is not unused. Else the count its evidence gives: the sessions of the last 90 days it was
	 * available to, the span the evidence names.
	 */
	const unused = (install, skill, declined) => {
		const { key } = skill
		const firstSeen = new Date(skills.skills[key].firstSeen)
		if (firstSeen > since) return undefined
		const uses = (s) => s.used.includes(key) || (s.shown ?? []).some((name) => named(name, install, skill))
		if (inWindow.some(uses)) return undefined
		const available = skills.sessions
			.filter((s) => s.available.includes(key) && new Date(s.date) >= firstSeen)
			.filter((s) => !declined || new Date(s.date) > declined)
			.sort((a, b) => new Date(a.date) - new Date(b.date))
		if (available.length < MIN_SESSIONS) return undefined
		if (available.slice(-MIN_SESSIONS).some(uses)) return undefined
		return available.filter((s) => new Date(s.date) >= since).length
	}
	const eligible = []
	const kept = []
	const counted = new Map()
	/** Keeps an install, counting its unused skills under the reason's word in the report's one line. */
	const keep = (install, reason, label, count) => {
		kept.push({ install, reason })
		if (label && count) counted.set(label, (counted.get(label) ?? 0) + count)
	}
	const day = (time) => new Date(time).toISOString().slice(0, 10)
	for (const install of installs) {
		const declined = skills.declined[install.id] ? new Date(skills.declined[install.id]) : undefined
		if (declined && declined > since) continue
		const counts = install.skills.map((s) => unused(install, s, declined))
		// Only a plugin's skills can be unused: one with none is no candidate, unless it cannot be looked into.
		const hidden = !install.skills.length && install.kept === 'its contents cannot be found'
		if (!hidden && !counts.some((c) => c !== undefined)) continue
		const stale = counts.filter((c) => c !== undefined).length
		// Every reason goes in the list; the report's line counts each kept skill under the first one only.
		const reasons = []
		if (depended(install, preloads))
			reasons.push({ reason: 'an agent definition preloads it', label: 'preloaded by agents' })
		if (depended(install, needs))
			reasons.push({ reason: 'something else declares it needs it', label: 'needed by something else' })
		if (namedByRunner(install, runners))
			reasons.push({ reason: 'a script, hook, or CI job names it', label: 'named by a script or CI job' })
		if (install.kept) reasons.push({ reason: install.kept, label: install.label })
		if (counts.includes(undefined)) reasons.push({ reason: 'it brings a skill that is not unused' })
		if (reasons.length) keep(install.id, reasons.map((r) => r.reason).join('; '), reasons[0].label, stale)
		else if (counts.length) propose(install, counts)
	}
	const total = [...counted.values()].reduce((sum, n) => sum + n, 0)
	const reasons = [...counted].map(([label, n]) => `${n} ${label}`).join(', ')
	const keptLine = total
		? `${total} unused skill${total === 1 ? '' : 's'} kept: ${reasons}. Ask for the list.`
		: undefined
	return done({ counted: read.size, eligible, kept, ...(keptLine ? { keptLine } : {}), withheld: null })

	function propose(install, counts) {
		const names = install.skills.map((s) => s.key)
		const count = Math.min(...counts)
		eligible.push({
			section: install.id,
			skills: names,
			...(install.remove ? { remove: install.remove } : {}),
			...(install.lock ? { lockEntry: install.lock } : {}),
			...(install.settings ? { settings: install.settings } : {}),
			uses: 0,
			sessions: count,
			from: day(since),
			to: day(now),
			describeAs: 'not cited',
			say: `${names.join(', ')}: loaded 0 times in ${count} sessions from ${day(since)} to ${day(now)}. Not cited, which does not show it was not followed. This covers only the sessions read into this clone's record, not your other clones, other users, or other machines. A script or CI job outside this repository that uses it cannot be seen.`,
		})
	}
}

// Each run has its own stage, so two runs at once on one repository never take each other's.
const stageFile = (repo, id) => path.join(repo.runs, `${id}.json`)

/**
 * The run of this id, started and not yet at its report. With `reported`, also one past its report that was kept for a
 * refused answer.
 */
function openRun(repo, id, { reported = false } = {}) {
	if (!/^[0-9a-f]{8}$/.test(id ?? '')) return undefined
	const stage = load(stageFile(repo, id), {})
	return stage.data?.id === id && (reported || !stage.data.reported) ? stage.data : undefined
}

const noRun = () => ({ error: opt.run ? `no open run ${opt.run}` : 'give --run, the id `run start` returned' })

const union = (a = [], b = []) => [...new Set([...a, ...b])]

/** A run's counted uses over what the record holds by now, which another run may have added to. */
function mergeUsage(recorded, staged) {
	const kept = recorded ?? {}
	const sessions = new Map((kept.sessions ?? []).map((s) => [s.id, s]))
	for (const s of staged.sessions ?? []) {
		const old = sessions.get(s.id)
		sessions.set(s.id, {
			...s,
			date: old && new Date(old.date) > new Date(s.date) ? old.date : s.date,
			available: union(old?.available, s.available),
			used: union(old?.used, s.used),
		})
	}
	const coverage = { ...kept.coverage }
	for (const [harness, spans] of Object.entries(staged.coverage ?? {})) {
		const all = new Map([...(coverage[harness] ?? []), ...spans].map((span) => [JSON.stringify(span), span]))
		coverage[harness] = [...all.values()]
	}
	const sections = { ...staged.sections }
	// The record's own entry wins: it holds the earlier first sighting, and a decline written during this run.
	for (const [name, info] of Object.entries(kept.sections ?? {})) sections[name] = { ...sections[name], ...info }
	const { skillsChecked: _checked, ...rest } = staged
	const skills = mergeSkills(kept.skills, staged.skills)
	return { ...kept, ...rest, sessions: [...sessions.values()], coverage, sections, ...(skills ? { skills } : {}) }
}

function mergeSkills(kept, staged) {
	if (!kept || !staged) return staged ?? kept
	const sessions = new Map(kept.sessions.map((s) => [s.id, s]))
	for (const s of staged.sessions) {
		const old = sessions.get(s.id)
		sessions.set(s.id, {
			...s,
			date: old && new Date(old.date) > new Date(s.date) ? old.date : s.date,
			available: union(old?.available, s.available),
			used: union(old?.used, s.used),
			shown: union(old?.shown, s.shown),
		})
	}
	const coverage = { ...kept.coverage }
	for (const [harness, spans] of Object.entries(staged.coverage)) {
		const all = new Map([...(coverage[harness] ?? []), ...spans].map((span) => [JSON.stringify(span), span]))
		coverage[harness] = [...all.values()]
	}
	return {
		countingSince: kept.countingSince,
		sessions: [...sessions.values()],
		coverage,
		// The record's own entries win: the earlier first sighting, and a decline written during this run. Where either
		// saw the skill gone, this run's later view wins.
		skills: {
			...staged.skills,
			...Object.fromEntries(
				Object.entries(kept.skills).filter(([key, info]) => !info.gone && !staged.skills[key]?.gone),
			),
		},
		declined: { ...staged.declined, ...kept.declined },
	}
}

/**
 * What a candidate's recurrence and rating allow. Below the threshold, one that is not high impact may not take an
 * always-loaded line, so it is kept as seen once. A high-impact one, however often seen, is put ahead of the rest.
 */
function decide({ form, recurrence, highImpact }) {
	const below = recurrence < RECURRENCE_THRESHOLD
	// The usage instruction rests on the setting, not on how often a friction was seen.
	const mayAlwaysLoaded = !below || highImpact || form === 'usage-instruction'
	return { mayAlwaysLoaded, keep: form === 'line' && !mayAlwaysLoaded, first: Boolean(highImpact) }
}

/**
 * What an unattended run leaves waiting, and what it drops. High impact first, then the higher recurrence, then the one
 * that waited longer; a deletion and the usage instruction come after the rest. One the owner approved (`hold`), or one
 * this run found in the files (`inFiles`), is neither dropped nor counted. What is in the files is looked at again by
 * each run, so it is not kept on the proposal, and never stands for the owner's approval.
 */
function topOf(waiting, inFiles = []) {
	const last = (w) => (w.form === 'delete' || w.form === 'usage-instruction' ? 1 : 0)
	const seen = (w) => w.contradictions ?? w.recurrence ?? counted(held(w)).length
	const ranked = waiting
		.filter((w) => !w.hold && !inFiles.includes(w.id))
		.sort(
			(a, b) =>
				last(a) - last(b) ||
				Number(Boolean(b.highImpact)) - Number(Boolean(a.highImpact)) ||
				seen(b) - seen(a) ||
				String(a.date ?? '').localeCompare(String(b.date ?? '')),
		)
	const drop = ranked.slice(TOP)
	return { keep: waiting.filter((w) => !drop.includes(w)), drop }
}

const day = (date) => String(date ?? '').slice(0, 10)
// A harness's memory, named as `memory` or by the key `sessions` lists it under.
const isMemory = (s) => Boolean(s.memory) || String(s.session ?? '').startsWith('memory:')

const sightingKey = (s) =>
	isMemory(s)
		? `memory ${s.harness}`
		: s.session
			? `session ${s.session}`
			: s.entry
				? `entry ${s.entry}`
				: s.failure
					? `failure ${s.failure}`
					: s.pull
						? `pull ${s.pull}`
						: `${s.harness} ${day(s.date)}`

/**
 * One session, inbox entry, failure, or merged pull request once, however often it was read or from how many places it
 * came; an entry, a failure, or a pull request that names its session is one with it. All of one harness's memory is
 * one. An entry whose session is unknown adds nothing beside a counted session of its date and harness. What is left is
 * what a proposal names and a decision keeps; `counted` says which of it recurrence counts.
 */
function distinct(sightings) {
	const seen = new Map()
	for (const sighting of sightings) {
		const key = sightingKey(sighting)
		const known = Object.fromEntries(Object.entries(sighting).filter(([, v]) => v !== undefined))
		// The first copy wins, and a later one only fills what it lacks, such as the entry left in that session.
		seen.set(key, {
			...known,
			...seen.get(key),
			...(known.entry ? { entry: known.entry } : {}),
			...(known.pull ? { pull: known.pull } : {}),
		})
	}
	const sessions = sightings.filter((s) => s.session && !isMemory(s))
	return [...seen.values()].filter(
		(s) =>
			isMemory(s) ||
			s.session ||
			!s.entry ||
			!sessions.some((other) => other.harness === s.harness && day(other.date) === day(s.date)),
	)
}

/**
 * The sightings recurrence counts. A memory adds nothing beside a counted session, and a merged pull request whose
 * session is unknown adds nothing where a counted session ran on any day from its first commit's to its merge's.
 */
function counted(sightings) {
	const sessions = sightings.filter((s) => s.session && !isMemory(s))
	// A session ran from `started` to `ended`, where given, and otherwise on the day of its sighting.
	const ran = (s, from, to) => day(s.started ?? s.date) <= day(to) && day(s.ended ?? s.date) >= day(from)
	return sightings.filter((s) => {
		if (isMemory(s)) return !sessions.length
		if (s.session || !s.pull || !s.firstCommit || !s.merged) return true
		return !sessions.some((other) => ran(other, s.firstCommit, s.merged))
	})
}

/** The sightings a record item holds: a waiting proposal, a single, or a decision. */
function held(item) {
	const list = item.evidence ?? item.source ?? item.sources
	if (!Array.isArray(list)) return []
	return list.map((s) =>
		s.session || s.entry || s.failure || s.pull || s.memory || !s.id ? s : { ...s, session: s.id },
	)
}

/** Lessons added to the owner record; a record that cannot be read is left as it is. */
function addLessons(lessons) {
	if (!lessons.length) return { written: true, added: 0 }
	const owner = load(ownerFile, emptyRecord)
	if (owner.error) return { corrupt: true, reason: owner.error }
	const all = [...(owner.data.lessons ?? [])]
	let added = 0
	for (const lesson of lessons) {
		// A lesson an earlier version stored under a URL is the same repository's.
		if (all.some((l) => l.friction === lesson.friction && hostAndPath(l.repository) === lesson.repository)) continue
		all.push(lesson)
		added += 1
	}
	try {
		save(ownerFile, { ...owner.data, version: 1, lessons: all })
	} catch (error) {
		return { written: false, reason: error.message }
	}
	return { written: true, added }
}

/** A URL with no user, password, query, or fragment, any of which can carry a login. */
function withoutLogin(url) {
	if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) {
		const parsed = URL.parse(url)
		if (!parsed) return url.replace(/\/\/[^/]*@/, '//').replace(/[?#].*$/, '')
		parsed.username = ''
		parsed.password = ''
		parsed.search = ''
		parsed.hash = ''
		return parsed.href
	}
	// The scp form, `user@host:path`. A path with no colon before its first slash is left as it is.
	return url.replace(/^[^/]*@(?=[^/@]+:)/, '')
}

/**
 * `host/path` of a remote, the same for its SSH and HTTPS forms and with or without `.git`. What names no host, such as
 * a local path, is left as it is.
 */
function hostAndPath(name) {
	const clean = withoutLogin(name)
	const url = /^[a-z][a-z0-9+.-]*:\/\//i.test(clean) ? URL.parse(clean) : undefined
	const scp = url === undefined ? clean.match(/^([^/:]{2,}):(.+)$/) : undefined
	const host = url?.hostname || scp?.[1]
	if (!host) return clean
	const where = (url ? url.pathname : scp[2]).replace(/^\/+|\/+$/g, '').replace(/\.git$/, '')
	return `${host.toLowerCase()}/${where}`
}

/** How the owner record names this repository, so that a second clone of it is not another repository. */
function repositoryName(repo) {
	const url = git('config', '--get', 'remote.origin.url')
	return url ? hostAndPath(url) : repo.worktrees[0]
}

/**
 * Whether an agent may offer to take one lesson through. Writes nothing. The frequency does not limit an offer, and
 * neither the mode nor the opt-out stops an owner who asks.
 */
function offerCheck() {
	const no = (reason) => ({ may: false, reason })
	const repo = repository()
	if (!repo) return no('not inside a git repository')
	const record = loadRecord(repo)
	if (record.error) return no(`the decision record cannot be read (${record.error})`)
	if (opt['no-user']) return no('there is no user to answer')
	if (setting(repo).value.mode === 'off') return no('the reflection setting is off')
	if (optedOut()) return no('REFLECT_OFF is set')
	const declined = (record.data.decisions ?? [])
		.filter((d) => d.outcome === 'rejected')
		.map(({ id, date, friction, offer }) => ({ id, date, friction, offer: offer === true }))
	return { may: true, declined }
}

/** Keeps a no to an offer, with its friction, date, and source. */
function offerDecline() {
	const refuse = (reason) => ({ written: false, reason })
	const repo = repository()
	if (!repo) return refuse('not inside a git repository')
	input()
	return locked(() => offerDeclineNow(repo, refuse))
}

function offerDeclineNow(repo, refuse) {
	const record = loadRecord(repo)
	if (record.error) return refuse(`the decision record is left as it is (${record.error})`)
	const { value, error } = input()
	if (error) return refuse(error)
	const { friction, reason, ...source } = value
	if (!friction) return refuse('give the friction declined')
	if (!source.session && !source.harness) return refuse('give its source: a session, or the harness')
	const date = now.toISOString()
	const decision = {
		id: randomUUID().slice(0, 8),
		date,
		outcome: 'rejected',
		offer: true,
		friction,
		reason: reason ?? 'none given',
		sources: [{ date, ...source }],
	}
	try {
		save(repo.record, { ...record.data, version: 1, decisions: [...(record.data.decisions ?? []), decision] })
	} catch (failed) {
		return refuse(failed.message)
	}
	return { written: true, decision, notices: repositoryNotices() }
}

/** An answer the run ends on: `say` is the text to report, and nothing else follows. */
const stop = (say, more = {}) => ({ stop: true, say, ...more })

const SIGNALS = { recurred: 'contradicted', quiet: 'signal seen', none: 'cannot be told yet' }

/** An accepted change's grade over every occasion recorded, by this run and earlier ones. */
function grade(decision) {
	const occasions = decision.occasions ?? []
	const key = occasions.some((o) => o.recurred) ? 'recurred' : occasions.length ? 'quiet' : 'none'
	return { id: decision.id, friction: decision.friction, grade: SIGNALS[key], occasions: occasions.length }
}

const graded = (d) => d.outcome === 'accepted'

const grades = (decisions = []) => decisions.filter(graded).map(grade)

const UNDOING = ['revert', 'replace']

/**
 * The contradicted changes that neither a waiting proposal nor a decision reverts or replaces. A decision counts when
 * the owner declined it or approved it. One an earlier version saved names no change in `undoes`: waiting or declined,
 * it counts for the change whose friction it has.
 */
function unanswered(decisions = [], waiting = []) {
	const answers = (change, item, open) =>
		item.id !== change.id &&
		UNDOING.includes(item.form) &&
		(item.undoes ? item.undoes.includes(change.id) : open && item.friction === change.friction)
	return decisions.filter(
		(change) =>
			graded(change) &&
			grade(change).grade === SIGNALS.recurred &&
			!waiting.some((w) => answers(change, w, true)) &&
			!decisions.some((d) => answers(change, d, d.outcome === 'rejected')),
	)
}

/**
 * Whether what is cited is a reflection retelling a friction, which is no sighting of it. The owner's new direction
 * counts, and so does what is marked `retelling: false`, a friction that happened afresh. With no mark, the line says:
 * `unplaced` where the session had a reflection and no line is given.
 */
function retold(stage, { session, line, direction, retelling }) {
	if (direction === true || retelling === false) return false
	if (retelling === true) return true
	const spans = stage?.reflections?.[session]
	if (!spans) return false
	if (!Number.isInteger(line)) return 'unplaced'
	return spans.some((span) => line >= span.from && line <= span.to)
}

const unplaced = (session) =>
	`session ${session} had a reflection in it: give \`line\`, the line cited in its own file, or mark it \`retelling\` or \`direction\` (a subagent's line cannot be placed)`

function runStart(repo, record) {
	const one = opt.one === true
	if (one && opt.unattended) return { started: false, reason: 'one lesson is taken through only with a user' }
	const stage = {
		version: 1,
		id: randomUUID().slice(0, 8),
		unattended: opt.unattended === true,
		saved: false,
		started: now.toISOString(),
		...(one ? { one } : {}),
	}
	try {
		save(stageFile(repo, stage.id), stage)
	} catch (error) {
		return { started: false, reason: error.message }
	}
	const { lastRun, pullsReadAt, pulls = [], waiting = [], singles = [] } = record
	return {
		started: true,
		run: stage.id,
		...(retroRecords(repo).length ? { oldRecords: retroRecords(repo) } : {}),
		marker: startMarker(stage.id),
		lastRun: lastRun ?? null,
		pullsSince: pullsReadAt ?? null,
		readPulls: pulls,
		waiting,
		singles,
		grades: grades(record.decisions),
	}
}

/** Counts, decides, joins, orders, and saves every proposal as waiting, before the first is put. */
function runSave(repo, record, stage) {
	const refuse = (reason) => ({ saved: false, reason })
	const failed = (reason) =>
		stop(`The proposals could not be saved, so none is put and nothing was written in the agent setup: ${reason}`, {
			saved: false,
			reason,
		})
	if (stage.saved) return refuse('this run already saved its proposals: record changes with `run record`')
	const { value, error } = input()
	if (error) return refuse(error)
	const inboxStore = loadInbox(repo)
	const entries = new Map((inboxStore.data?.entries ?? []).map((e) => [e.id, e]))
	const owner = load(ownerFile, emptyRecord)
	const here = repositoryName(repo)
	const date = now.toISOString()
	const candidates = value.candidates ?? []
	if (stage.one) {
		if (candidates.length > 1) return refuse('a run for one lesson takes one candidate')
		if (value.drop?.length) return refuse('a run for one lesson drops no waiting proposal')
		if ((value.droppedEntries?.length ?? 0) > (candidates.length ? 0 : 1))
			return refuse('a run for one lesson drops no inbox entry but that lesson')
	} else if (candidates.some((c) => c.lifts?.length)) {
		return refuse('only a run for one lesson, which the owner asked for, lifts a decline')
	}
	const lifted = new Set(candidates.flatMap((c) => c.lifts ?? []))
	const inFiles = value.inFiles ?? []
	const absent = inFiles.find((id) => !(record.waiting ?? []).some((w) => w.id === id))
	if (absent) return refuse(`inFiles: no waiting proposal ${absent}`)
	let own
	const dropped = new Set(value.drop ?? [])
	let waiting = (record.waiting ?? []).filter((w) => !dropped.has(w.id))
	let singles = [...(record.singles ?? [])]
	const fresh = new Set()
	// Checked here because `run save` works once: a usage instruction forgotten now would be lost to this run.
	const usageSettled =
		['loaded', 'declined'].includes(value.usageInstruction) ||
		[...candidates, ...waiting].some((p) => p.form === 'usage-instruction') ||
		(record.decisions ?? []).some((d) => d.form === 'usage-instruction' && d.outcome === 'rejected')
	if (!stage.one && !usageSettled && setting(repo).value.usageTracking === 'on') {
		return refuse(
			'usage tracking is on, and no usage instruction is proposed or waiting: read the always-loaded instructions; when they lack it, add a candidate with form `usage-instruction` to these, and when they hold it, give `"usageInstruction": "loaded"`; then save again with every candidate',
		)
	}
	// A skill's deletion rests on the counts alone, so only one the script found unused may be proposed or put.
	const checked = stage.usage?.skillsChecked
	if (!stage.one && !checked && setting(repo).value.skillTracking === 'on')
		return refuse('skill tracking is on: run `usage skills --run <id>`, then save again with every candidate')
	const unfit = candidates.find((c) => SKILL_KEY.test(c.section ?? '') && !checked?.includes(c.section))
	if (unfit) return refuse(`${unfit.section}: \`usage skills\` did not give it as unused, so it is not proposed`)
	if (!stage.one) {
		for (const w of waiting) {
			if (SKILL_KEY.test(w.section ?? '') && !w.hold && !inFiles.includes(w.id) && !checked?.includes(w.section))
				dropped.add(w.id)
		}
		waiting = waiting.filter((w) => !dropped.has(w.id))
	}
	// What waits for the report: an owner who leaves before it has had nothing dropped or joined.
	const join = new Map()
	const folded = new Set()
	const kept = []
	const retellings = []
	const retoldEntries = []
	const lessons = []
	const used = new Set()

	for (const candidate of candidates) {
		const name = JSON.stringify(candidate.friction ?? candidate.joins)
		const joined = candidate.joins ? waiting.find((w) => w.id === candidate.joins) : undefined
		if (candidate.joins && !joined) {
			const gone = singles.some((s) => s.dropped && s.id === candidate.joins)
			const hint = gone ? ': an unattended run dropped it, so name it in `earlier` instead' : ''
			return refuse(`${name}: no waiting proposal ${candidate.joins}${hint}`)
		}
		if (!joined && (!candidate.friction || !candidate.form))
			return refuse(`${name}: a candidate needs a friction and a form`)
		if (candidate.highImpact && !candidate.impact) return refuse(`${name}: a high-impact rating needs its evidence`)
		const reasoned = candidate.lineReason && candidate.change?.includes(candidate.lineReason)
		if (!joined && candidate.form === 'line' && !reasoned)
			return refuse(`${name}: a line carries its reason: give lineReason, and put it in the change beside the line`)

		const sightings = []
		let told = 0
		for (const s of candidate.sightings ?? []) {
			if (!s.entry) {
				if (!s.session && !s.failure && !s.pull && !s.memory)
					return refuse(`${name}: a sighting names a session, entry, failure, pull, or memory`)
				// A pull request's text is no line of the session that did its work.
				const again = s.pull && s.retelling !== true ? false : retold(stage, s)
				if (again === 'unplaced') return refuse(`${name}: ${unplaced(s.session)}`)
				if (again) told += 1
				else sightings.push(s)
				continue
			}
			const entry = entries.get(s.entry)
			if (!entry) return refuse(`${name}: no inbox entry ${s.entry}`)
			const { session, harness, date: left, evidence } = entry
			if (retold(stage, { ...s, session }) === true) {
				told += 1
				retoldEntries.push(entry.id)
				continue
			}
			used.add(entry.id)
			sightings.push({ paraphrase: evidence, ...s, session, harness, date: left })
		}
		// Nothing but retelling is nothing new: it is not proposed, kept, or joined, and what was kept stays as it was.
		if (told && !sightings.length) {
			retellings.push(candidate.friction ?? joined.friction)
			continue
		}
		const earlier = new Set(candidate.earlier ?? [])
		const refers = (item) => earlier.has(item.id) || earlier.has(item.friction)
		const before = [...singles.filter(refers), ...(record.decisions ?? []).filter(refers)]
		const evidence = distinct([...(joined ? held(joined) : []), ...before.flatMap(held), ...sightings])
		const consumed = singles.filter(refers)
		singles = singles.filter((s) => !refers(s))
		if (joined) for (const s of consumed) folded.add(s)

		const scope = candidate.scope ?? joined?.scope
		// Another repository's sighting counts only when user scope is being chosen.
		const others = (owner.data?.lessons ?? [])
			.filter((l) => (candidate.elsewhere ?? []).includes(l.friction))
			.map((l) => hostAndPath(l.repository))
			.filter((name) => name !== here)
		const elsewhere = [...new Set([...(joined?.elsewhere ?? []), ...others])]
		const recurrence = counted(evidence).length + (scope === 'user' ? elsewhere.length : 0)
		// One an unattended run dropped comes back with the rating it had.
		const rated = [joined, ...consumed].filter((item) => item?.highImpact)
		const highImpact = Boolean(rated.length || candidate.highImpact)
		const impact = [...new Set([...rated.map((i) => i.impact), candidate.highImpact ? candidate.impact : undefined])]
			.filter(Boolean)
			.join('; ')
		// A revert or replacement keeps the changes it names in `earlier`, and ranks by what contradicted them.
		const undoing = UNDOING.includes(joined?.form ?? candidate.form)
		const named = (record.decisions ?? []).filter(refers).map((d) => d.id)
		const carried = [joined, ...consumed].flatMap((item) => item?.undoes ?? [])
		const undoes = undoing ? [...new Set([...carried, ...named])] : []
		const against = (record.decisions ?? []).filter((d) => undoes.includes(d.id)).flatMap((d) => d.occasions ?? [])
		const contradictions = against.filter((o) => o.recurred).length
		const { sightings: _s, earlier: _e, joins: _j, elsewhere: _w, lifts: _l, undoes: _u, ...given } = candidate
		const item = {
			...given,
			...joined,
			id: joined?.id ?? randomUUID().slice(0, 8),
			date: joined?.date ?? date,
			...(scope ? { scope } : {}),
			...(elsewhere.length ? { elsewhere } : {}),
			highImpact,
			...(highImpact ? { impact } : {}),
			recurrence,
			...(contradictions ? { contradictions } : {}),
			...(undoes.length ? { undoes } : {}),
			evidence,
		}
		own = item.id
		if (joined) {
			waiting = waiting.map((w) => (w.id === joined.id ? item : w))
			if (!fresh.has(joined.id)) join.set(joined.id, item)
		} else if (decide(item).keep) {
			const latest =
				evidence
					.map((s) => s.date)
					.sort()
					.at(-1) ?? date
			singles.push({ id: item.id, friction: item.friction, date: latest, source: evidence })
			kept.push({ id: item.id, friction: item.friction, recurrence })
			lessons.push({ friction: item.friction, repository: here })
		} else {
			waiting.push(item)
			fresh.add(item.id)
		}
	}

	// Checked here for the same reason: a contradicted change left out now would wait for another run.
	const left = stage.one ? [] : unanswered(record.decisions, waiting)
	if (left.length) {
		const changes = left.map((d) => `${d.id} (${JSON.stringify(d.friction)})`).join(', ')
		return refuse(
			`contradicted, and not proposed for revert or replacement: ${changes}; for each, give a candidate with form \`revert\` or \`replace\` that names its id in \`earlier\`, or join the waiting one and name it there; another form does not count; then save again with every candidate`,
		)
	}

	const set = new Map((value.droppedEntries ?? []).map((id) => [id, 'dropped']))
	// An entry that only retold, and supports nothing else, is dropped.
	for (const id of retoldEntries) if (!used.has(id)) set.set(id, 'dropped')
	const open = (inboxStore.data?.entries ?? []).filter((e) => e.status === 'open')
	const unread = open.filter((e) => !used.has(e.id) && !set.has(e.id)).map((e) => e.id)
	if (unread.length && !stage.one) {
		return refuse(
			`open inbox entries left out: ${unread.join(', ')}; cite each in a sighting or list it in droppedEntries`,
		)
	}

	// A run for one lesson puts that lesson's proposal alone, and leaves every other waiting one as it was.
	const mine = (w) => !stage.one || w.id === own
	// An attended run puts every waiting proposal, one an unattended run left included; an unattended run puts none.
	for (const w of stage.unattended ? [] : waiting.filter(mine)) {
		if (w.scope === 'repository') lessons.push({ friction: w.friction, repository: here })
	}
	try {
		const decisions = record.decisions?.map((d) => (d.offer && lifted.has(d.id) ? { ...d, outcome: 'lifted' } : d))
		const before = record.waiting ?? []
		const saved = [...before, ...waiting.filter((w) => fresh.has(w.id))]
		// Held by run, so another run's save leaves it, until this run's report.
		const pending = {
			drop: [...dropped],
			join: Object.fromEntries([...join.keys()].map((id) => [id, waiting.find((w) => w.id === id)])),
			singles: [...folded].map((s) => s.id),
		}
		save(repo.record, {
			...record,
			version: 1,
			waiting: saved,
			singles: [...singles, ...folded],
			...(dropped.size || join.size ? { pending: { ...record.pending, [stage.id]: pending } } : {}),
			...(decisions ? { decisions } : {}),
		})
		save(stageFile(repo, stage.id), {
			...stage,
			saved: true,
			entries: [...used],
			droppedEntries: [...set.keys()],
			inFiles,
		})
	} catch (error) {
		return failed(error.message)
	}

	const put = waiting.filter(mine).map((w) => {
		const recurrence = w.recurrence ?? counted(held(w)).length
		const rules = decide({ ...w, recurrence })
		return {
			...w,
			recurrence,
			waiting: !fresh.has(w.id),
			first: rules.first,
			mayAlwaysLoaded: rules.mayAlwaysLoaded,
		}
	})
	// High impact first, waiting ones first among them; then the other waiting ones; then this run's.
	const rank = (p) => (p.first ? 0 : 2) + (p.waiting ? 0 : 1)
	put.sort((a, b) => rank(a) - rank(b))
	return {
		saved: true,
		put,
		kept,
		retold: retellings,
		dropped: [...dropped],
		owner: addLessons(lessons),
		notices: repositoryNotices(),
	}
}

/** Whether a `replaced` or `wrote` of a decision is left out or an empty list. */
const noLines = (list) => list === undefined || (Array.isArray(list) && !list.length)

/** Why an accepted change's `replaced` and `wrote` are not the lines it replaced and wrote, or nothing when they are. */
function notLines(repo, { replaced, wrote }) {
	const lists = [replaced, wrote]
	const texts = lists.every((list) => Array.isArray(list) && list.every((text) => typeof text === 'string'))
	if (!texts || !lists.flat().some((text) => text.trim()))
		return 'give `replaced` and `wrote` as lists of the lines themselves, one string each'
	// A lone word that is a file here, with or without a line number, names the file instead of holding its line.
	const file = lists.flat().find((text) => {
		const name = text.trim().replace(/(:\d+(-\d+)?)+$/, '')
		if (!name || /\s/.test(name)) return false
		try {
			return statSync(path.resolve(repo.root, name.replace(/^~(?=\/)/, HOME))).isFile()
		} catch {
			return false
		}
	})
	if (file) return `${JSON.stringify(file)} names a file: give the lines of it that were replaced and written`
}

/**
 * Records a run's answers. A refused one keeps the run's stage past its report, so the corrected answer is still taken
 * under the same `--run`: the report may follow the refusal before anyone reads it.
 */
function runRecord(repo, record) {
	const stage = openRun(repo, opt.run, { reported: true })
	if (opt.run && !stage) return { written: false, reason: noRun().error }
	const result = writeAnswers(repo, record, stage)
	if (!result.written && stage && !stage.refused) save(stageFile(repo, stage.id), { ...stage, refused: true })
	return result
}

/** Writes answers, hand-overs, occasions, and failures as they happen, so a run cut short keeps them. */
function writeAnswers(repo, record, stage) {
	const { value, error } = input()
	if (error) return { written: false, reason: error }
	const all = record.waiting ?? []
	// An unattended run that reported since may have dropped a proposal this run is putting; the answer still counts.
	const set = (record.singles ?? []).filter((s) => s.dropped)
	const holding = new Set(value.hold ?? [])
	for (const id of holding) {
		if (![...all, ...set].some((w) => w.id === id)) return { written: false, reason: `no waiting proposal ${id}` }
	}
	const decisions = [...(record.decisions ?? [])]
	for (const { waiting: from, occasions, id: given, ...decision } of value.decisions ?? []) {
		// The script gives a decision its id, that of the proposal it answers, which no other proposal ever has.
		const id = from || given
		const at = decisions.findIndex((d) => d.id === id)
		const old = decisions[at]
		const current = [...all, ...set].find((w) => w.id === from)
		const proposal = current && (record.pending?.[opt.run]?.join[from] ?? current)
		if (!id || (!old && !proposal)) {
			const reason = from
				? `no waiting proposal ${from}`
				: `no decision ${JSON.stringify(id ?? '')}: a new one names the proposal it answers in \`waiting\``
			return { written: false, reason }
		}
		// Checked when the answer is given, and when an earlier decision's lines are changed.
		const answers = decision.outcome === 'accepted' && proposal
		// A declined proposal wrote nothing, so empty lists say nothing: refusing them would lose the owner's no.
		const declines = !old && decision.outcome === 'rejected' && [decision.replaced, decision.wrote].every(noLines)
		const amends = !declines && ('replaced' in decision || 'wrote' in decision)
		const bad = (answers || amends) && notLines(repo, { ...old, ...decision })
		if (bad) return { written: false, reason: `decision ${JSON.stringify(id)}: ${bad}` }
		// A change that failed is kept with its harm, so a later run does not draft it again unaware.
		if (['reverted', 'replaced'].includes(decision.outcome) && !String(decision.harm ?? old?.harm ?? '').trim())
			return { written: false, reason: `decision ${JSON.stringify(id)}: give \`harm\`, what showed the change failed` }
		const sources = proposal ? held(proposal) : []
		const list = (key) => [...new Set(sources.map((s) => s[key]).filter(Boolean))]
		const merged = {
			...(proposal
				? {
						date: now.toISOString(),
						friction: proposal.friction,
						form: proposal.form,
						...(proposal.undoes ? { undoes: proposal.undoes } : {}),
						...(decision.outcome === 'rejected' ? { change: proposal.change } : {}),
						sources,
						models: list('model'),
						harnesses: list('harness'),
					}
				: {}),
			...old,
			...decision,
			id,
		}
		if (occasions || old?.occasions) {
			const fresh = []
			for (const o of occasions ?? []) {
				const again = retold(stage, o)
				if (again === 'unplaced') return { written: false, reason: unplaced(o.session) }
				if (!again) fresh.push(o)
			}
			const seen = new Map()
			for (const o of [...(old?.occasions ?? []), ...fresh]) seen.set(o.session ?? o.date, o)
			merged.occasions = [...seen.values()]
		}
		if (at < 0) decisions.push(merged)
		else decisions[at] = merged
	}
	const answered = new Set(value.answered ?? [])
	const usage = record.usage ?? {}
	const sections = { ...usage.sections }
	const skillDeclined = {}
	for (const section of value.declined ?? []) {
		if (SKILL_KEY.test(section)) skillDeclined[section] = now.toISOString()
		else sections[section] = { ...sections[section], declined: now.toISOString() }
	}
	const skills = Object.keys(skillDeclined).length
		? {
				countingSince: now.toISOString(),
				coverage: {},
				sessions: [],
				skills: {},
				...usage.skills,
				declined: { ...usage.skills?.declined, ...skillDeclined },
			}
		: usage.skills
	try {
		save(repo.record, {
			...record,
			version: 1,
			decisions,
			waiting: [...all, ...set.filter((s) => holding.has(s.id)).map(({ dropped: _d, ...w }) => w)]
				.filter((w) => !answered.has(w.id))
				.map((w) => (holding.has(w.id) ? { ...w, hold: now.toISOString() } : w)),
			...(set.length
				? { singles: record.singles.filter((s) => !(s.dropped && (answered.has(s.id) || holding.has(s.id)))) }
				: {}),
			handovers: [...(record.handovers ?? []), ...(value.handovers ?? [])],
			failures: [...(record.failures ?? []), ...(value.failures ?? [])],
			...(value.declined?.length ? { usage: { ...usage, sections, ...(skills ? { skills } : {}) } } : {}),
		})
	} catch (failed) {
		return { written: false, reason: failed.message }
	}
	const ids = (value.decisions ?? []).map((d) => d.waiting || d.id)
	return { written: true, ids, grades: grades(decisions) }
}

/** The only place a run is recorded and anything it read is marked, closed, or counted. */
function runReport(repo, record, stage) {
	const refuse = (reason) => ({ recorded: false, reason })
	if (!stage.saved) return refuse('this run did not save its proposals, so nothing is recorded or marked read')
	const { value, error } = input()
	if (error) return refuse(error)
	const closing = new Map([
		...(stage.entries ?? []).map((id) => [id, 'proposed']),
		...(stage.droppedEntries ?? []).map((id) => [id, 'dropped']),
	])
	// The drops and joins this run saved take effect now that it has reached its report.
	const { [stage.id]: mine, ...others } = record.pending ?? {}
	const { pending: _held, ...rest } = record
	// Another run may have joined the same proposal and reported since, so what each added is counted together.
	const joinOnto = (w) => {
		const join = mine.join[w.id]
		if (!join) return w
		const evidence = distinct([...held(w), ...held(join)])
		const elsewhere = [...new Set([...(w.elsewhere ?? []), ...(join.elsewhere ?? [])])]
		const recurrence = counted(evidence).length + (join.scope === 'user' ? elsewhere.length : 0)
		const highImpact = Boolean(w.highImpact || join.highImpact)
		const undoes = [...new Set([...(w.undoes ?? []), ...(join.undoes ?? [])])]
		return {
			...w,
			...join,
			evidence,
			recurrence,
			highImpact,
			...(elsewhere.length ? { elsewhere } : {}),
			...(undoes.length ? { undoes } : {}),
		}
	}
	let applied = mine
		? {
				...rest,
				...(Object.keys(others).length ? { pending: others } : {}),
				waiting: (record.waiting ?? []).filter((w) => !mine.drop.includes(w.id)).map(joinOnto),
				singles: (record.singles ?? [])
					.filter((s) => !mine.singles.includes(s.id) && !(s.dropped && mine.drop.includes(s.id)))
					.map((s) => (s.dropped ? joinOnto(s) : s)),
			}
		: record
	// Ranked here, over what every run has left by now, so the top three hold across two runs at once.
	const top = stage.unattended ? topOf(applied.waiting ?? [], stage.inFiles) : undefined
	if (top?.drop.length) {
		const set = top.drop.map((w) => ({ ...w, dropped: now.toISOString() }))
		applied = { ...applied, waiting: top.keep, singles: [...(applied.singles ?? []), ...set] }
	}
	const left = top && {
		waiting: top.keep.length,
		dropped: top.drop.map(({ id, friction, change, recurrence }) => ({ id, friction, change, recurrence })),
	}
	const { usageTracking, skillTracking } = setting(repo).value
	const notices = [
		...(usageTracking === 'on' ? [] : ['Unused sections were not checked: usage tracking is off.']),
		...(skillTracking === 'on' ? [] : ['Unused skills were not checked: skill tracking is off.']),
	]
	notices.push(...repositoryNotices())
	const old = retroRecords(repo)
	if (old.length) notices.push(`Not read, and left as they are under the old name \`retro\`: ${old.join(', ')}.`)
	const finish = () => {
		const closed = closeEntries(repo, closing)
		try {
			if (stage.refused) save(stageFile(repo, stage.id), { ...stage, reported: true })
			else rmSync(stageFile(repo, stage.id))
		} catch {}
		return closed
	}
	// A run for one lesson is not a reflection: it records no run and marks nothing else read.
	const marker = endMarker(stage.id)
	if (stage.one) {
		try {
			if (mine) save(repo.record, { ...applied, version: 1 })
		} catch (failed) {
			return refuse(failed.message)
		}
		return { recorded: true, reflection: false, marker, notices, ...finish() }
	}
	const { marks, unread, overclaimed } = readMarks(stage, record.sessions, value.sessions)
	const usage = stage.usage && mergeUsage(record.usage, stage.usage)
	try {
		save(repo.record, {
			...applied,
			version: 1,
			lastRun: now.toISOString(),
			// Only a read of the merged pull requests that succeeded moves their mark, to when this run began.
			...(value.pullsRead === true ? { pullsReadAt: stage.started } : {}),
			sessions: { ...record.sessions, ...marks },
			roots: [...new Set([...(record.roots ?? []), ...repo.worktrees])],
			pulls: [...new Set([...(record.pulls ?? []), ...(value.pulls ?? [])])],
			...(usage ? { usage } : {}),
		})
	} catch (failed) {
		return refuse(failed.message)
	}
	return {
		recorded: true,
		marked: Object.keys(marks).length,
		unread,
		...(overclaimed.length ? { overclaimed } : {}),
		marker,
		...left,
		notices,
		...finish(),
	}
}

function runCommand(command) {
	const repo = repository()
	if (!repo) return stop('Not inside a git repository, so there is no reflection: nothing was proposed or written.')
	if (!['start', 'save', 'record', 'report'].includes(command))
		return { error: 'run takes start, save, record, or report' }
	if (command !== 'start') input()
	return locked(() => runNow(repo, command))
}

function runNow(repo, command) {
	const record = loadRecord(repo)
	if (record.error) {
		return stop(
			`The decision record cannot be read, so the run stopped before proposing anything, recorded nothing, and left the file as it is: ${record.error}`,
			{ corrupt: true, reason: record.error },
		)
	}
	if (command === 'start') return runStart(repo, record.data)
	if (command === 'record') return runRecord(repo, record.data)
	const stage = openRun(repo, opt.run)
	if (!stage) return noRun()
	return command === 'save' ? runSave(repo, record.data, stage) : runReport(repo, record.data, stage)
}

function run() {
	const [command, sub] = positionals
	const repo = () => repository()
	switch (command) {
		case 'paths': {
			const found = repo()
			return found ? { ...found, owner: ownerFile, now: now.toISOString() } : { error: 'not inside a git repository' }
		}
		case 'due':
			return due()
		case 'setting': {
			if (sub === 'set') return settingSet()
			return setting(repo())
		}
		case 'inbox':
			if (sub === 'add') return inboxAdd()
			return sub === 'list' ? inboxList() : { error: 'inbox takes add or list' }
		case 'record': {
			const found = repo()
			return found ? store(found.record, sub) : { error: 'not inside a git repository' }
		}
		case 'owner':
			return store(ownerFile, sub)
		case 'sessions':
			if (sub === undefined) return sessions()
			if (sub === 'read') return sessionsRead()
			return sub === 'reset' ? sessionsReset() : { error: 'sessions takes nothing, read, or reset' }
		case 'usage':
			return usage(sub)
		case 'run':
			return runCommand(sub)
		case 'offer':
			if (sub === 'check') return offerCheck()
			return sub === 'decline' ? offerDecline() : { error: 'offer takes check or decline' }
		default:
			return { error: 'commands: paths, due, setting, inbox, record, owner, sessions, usage, run, offer' }
	}
}

let result
try {
	result = run()
} catch (error) {
	result = { error: error.message }
}
process.stdout.write(`${JSON.stringify(result)}\n`)
