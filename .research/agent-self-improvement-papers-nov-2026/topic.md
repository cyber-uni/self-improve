# Agent self-improvement papers from an X digest (November 2026)

## Question

Do the 17 items in an X digest post on skills, memory, recursive self-improvement, and agent harnesses
say what the post claims? Which of their findings bear on the design of the `retro` skill of
`@cyber-uni/self-improve` (`packages/self-improve/.agents/spec/retro/`)?

## Scope

In scope: each linked arXiv paper or article. Check that the link resolves to the named work, that the
post's numbers match the source, and what the method is. For the papers on skills, memory, and
self-edit gating, also how the method works in enough detail to compare with the retro spec.
Out of scope: reproducing results. Also out: answering the retro spec's open questions, which belong
to its owner.

## Source angles

- Primary: the arXiv abstract page and full text (HTML or PDF) of each paper
- Secondary: author code repositories or project pages linked from the paper
- Tertiary: the digest post itself, read as a set of claims to verify

## Findings

### Accuracy of the digest

The post's headline numbers match the papers, but several overstate: subsets reported as totals,
best-of-five runs reported as the result, local timings, mislabeled transfer tests, and a repair
credited when a handwritten rule matched it. See E01 to E21 and the conclusion's table.

### Bearing on the retro spec

Six papers support the spec's design (E04, E05, E07, E08, E10, E13, E14, E15). Five mechanisms go
beyond it: prediction and provenance in the decision record (E06), decisions keyed to a root cause
(E06), pruning unused lessons (E18), a trigger-condition repair before revert (E10), and grading the
parts of a change one by one (E13). No paper tests a loop in which a human approves each change (E22).

## Contradictions

- Safe Personal RSI credits the learned repair; its own abstract says a handwritten rule matched it (E12).
- GUARD's headline beats the best baseline, but the gap is not significant and the headline is a best-of-five (E08).
- The post says the self-improve paper transfers to 3D; the +21% test is ARC-AGI-3 Level 1 (E16).

## Open questions

- Whether a repository has any record that would show a lesson went unused. 2611.28244 counts selections by a skill picker, and a repository's instruction lines have no such log (E18).
- Whether skill files grew or shrank in 2611.23219 (Appendix E.1 was not read).
- Whether the core papers release code.

## Sources consulted

- arXiv abstract and HTML full text: 2611.19823, 2611.18856, 2611.23476, 2611.23651, 2611.19230,
  2611.11929, 2611.23219, 2611.10463
- arXiv HTML full text: 2611.28244
- arXiv abstracts: 2611.17790, 2611.18114, 2611.08615, 2611.23388, 2611.32255, 2611.06687, 2611.21799,
  2611.34147
- [Anthropic, Building always-on agents](https://claude.com/resources/articles/building-always-on-agents)
- Prior topic: [agent-self-improvement](https://github.com/repobuddy/buddy-agent-harness/blob/main/.research/agent-self-improvement/conclusion.md)
