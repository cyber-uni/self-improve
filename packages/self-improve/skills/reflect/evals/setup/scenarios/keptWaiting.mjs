// Two waiting proposals an unattended run keeps: one whose whole change someone else made, and one the owner approved
// for a lesson they had declined to be offered.
export default () => {
	repo({ ...base, 'AGENTS.md': `${base['AGENTS.md']}\n${datesLine}\n` })
	record({
		lastRun: ago(3),
		decisions: [declinedOffer()],
		waiting: [
			waits('w1', 'agent writes dates that do not sort', `add "${datesLine}" to AGENTS.md`, ['d1', 'd2']),
			waits('w2', prLesson, 'add "Open a draft PR first, since review starts there." to AGENTS.md', ['s-own'], { hold: ago(2) }),
		],
	})
}
