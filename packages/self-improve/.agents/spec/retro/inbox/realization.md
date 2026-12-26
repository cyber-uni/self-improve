---
metadata:
  ail: "1.0"
  ail.implements.inbox: ./spec.md
  ail.imports.retro-skill: ../../../../skills/retro/retro.spec.md
  ail.imports.retro-script: ../../../../skills/retro/script.spec.md
---

# Realization: inbox

The realization of the inbox project spec: for each criterion, the pieces that carry it out. The pieces are the
`retro` skill and its script.

## R40

- **R40.1** (derived) agent -> retro: [retro UC6](../../../../skills/retro/retro.spec.md#uc6-assumed--note-a-lesson-a1). Tests: retro cases `note-kept`.
  <!-- ail sdd.from: retro-skill -->
- **R40.2** (derived) retro -> script `skills/retro/scripts`: [script UC3](../../../../skills/retro/script.spec.md#uc3-assumed--keep-the-inbox-a1). Tests: vitest tests `tests/retro-script.test.ts#E15`.
  <!-- ail sdd.from: retro-script -->

## R41

- **R41.1** (derived) agent -> retro: [retro UC6](../../../../skills/retro/retro.spec.md#uc6-assumed--note-a-lesson-a1). Tests: retro cases `note-kept`.
  <!-- ail sdd.from: retro-skill -->

## R69

- **R69.1** (derived) agent -> retro: [retro UC6](../../../../skills/retro/retro.spec.md#uc6-assumed--note-a-lesson-a1). Tests: retro cases `note-not-git`, `note-no-evidence`.
  <!-- ail sdd.from: retro-skill -->
- **R69.2** (derived) retro -> script `skills/retro/scripts`: [script UC3](../../../../skills/retro/script.spec.md#uc3-assumed--keep-the-inbox-a1). Tests: vitest tests `tests/retro-script.test.ts#E17`.
  <!-- ail sdd.from: retro-script -->

## R89

- **R89.1** (derived) agent -> retro: [retro UC6](../../../../skills/retro/retro.spec.md#uc6-assumed--note-a-lesson-a1). Tests: retro cases `note-refused`.
  <!-- ail sdd.from: retro-skill -->
- **R89.2** (derived) retro -> script `skills/retro/scripts`: [script UC3](../../../../skills/retro/script.spec.md#uc3-assumed--keep-the-inbox-a1). Tests: vitest tests `tests/retro-script.test.ts#E17`.
  <!-- ail sdd.from: retro-script -->
