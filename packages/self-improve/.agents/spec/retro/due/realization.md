---
metadata:
  ail: "1.0"
  ail.implements.due: ./README.md
  ail.imports.retro-skill: ../../../../skills/retro/retro.spec.md
  ail.imports.retro-script: ../../../../skills/retro/script.spec.md
---

# Realization: due

The realization of the due project spec: for each criterion, the pieces that carry it out. The pieces are the
`retro` skill and its script.

## R27

- **R27.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-no-user`.
  <!-- ail sdd.from: retro-skill -->
- **R27.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E6`.
  <!-- ail sdd.from: retro-script -->

## R28

- **R28.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-off`, `due-opt-out`.
  <!-- ail sdd.from: retro-skill -->
- **R28.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E4`, `tests/retro-script.test.ts#E5`.
  <!-- ail sdd.from: retro-script -->

## R29

- **R29.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-not-due`.
  <!-- ail sdd.from: retro-skill -->
- **R29.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E7`.
  <!-- ail sdd.from: retro-script -->

## R30

- **R30.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-first`.
  <!-- ail sdd.from: retro-skill -->
- **R30.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E3`.
  <!-- ail sdd.from: retro-script -->

## R31

- **R31.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-offer`.
  <!-- ail sdd.from: retro-skill -->
- **R31.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E9`.
  <!-- ail sdd.from: retro-script -->

## R32

- **R32.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-remind`.
  <!-- ail sdd.from: retro-skill -->
- **R32.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E7`.
  <!-- ail sdd.from: retro-script -->

## R33

- **R33.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-offer-new`.
  <!-- ail sdd.from: retro-skill -->
- **R33.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E7`.
  <!-- ail sdd.from: retro-script -->

## R34

- **R34.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-quiet`.
  <!-- ail sdd.from: retro-skill -->
- **R34.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E8`.
  <!-- ail sdd.from: retro-script -->

## R35

- **R35.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-invalid-setting`.
  <!-- ail sdd.from: retro-skill -->
- **R35.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E10`.
  <!-- ail sdd.from: retro-script -->

## R36

- **R36.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-quiet`, `due-first`, `due-offer-new`.
  <!-- ail sdd.from: retro-skill -->
- **R36.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E4`, `tests/retro-script.test.ts#E6`.
  <!-- ail sdd.from: retro-script -->

## R37

- **R37.1** (derived) owner -> retro: [retro UC5](../../../../skills/retro/retro.spec.md#uc5-assumed--change-the-setting-a1). Tests: retro cases `setting-change`, `setting-then-check`.
  <!-- ail sdd.from: retro-skill -->

## R38

- **R38.1** (derived) owner -> retro: [retro UC5](../../../../skills/retro/retro.spec.md#uc5-assumed--change-the-setting-a1). Tests: retro cases `setting-refused`, `setting-refused-values`.
  <!-- ail sdd.from: retro-skill -->
- **R38.2** (derived) retro -> script `skills/retro/scripts`: [script UC2](../../../../skills/retro/script.spec.md#uc2-assumed--read-and-store-the-setting-a1). Tests: vitest tests `tests/retro-script.test.ts#E13`.
  <!-- ail sdd.from: retro-script -->

## R39

- **R39.1** (derived) owner -> retro: [retro UC5](../../../../skills/retro/retro.spec.md#uc5-assumed--change-the-setting-a1). Tests: retro cases `setting-change`.
  <!-- ail sdd.from: retro-skill -->
- **R39.2** (derived) retro -> script `skills/retro/scripts`: [script UC2](../../../../skills/retro/script.spec.md#uc2-assumed--read-and-store-the-setting-a1). Tests: vitest tests `tests/retro-script.test.ts#E12`.
  <!-- ail sdd.from: retro-script -->
- **R39.3** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-remind`.
  <!-- ail sdd.from: retro-skill -->

## R44

- **R44.1** (derived) owner -> retro: [retro UC5](../../../../skills/retro/retro.spec.md#uc5-assumed--change-the-setting-a1). Tests: retro cases `setting-precedence`.
  <!-- ail sdd.from: retro-skill -->
- **R44.2** (derived) retro -> script `skills/retro/scripts`: [script UC2](../../../../skills/retro/script.spec.md#uc2-assumed--read-and-store-the-setting-a1). Tests: vitest tests `tests/retro-script.test.ts#E11`.
  <!-- ail sdd.from: retro-script -->

## R49

- **R49.1** (derived) owner -> retro: [retro UC5](../../../../skills/retro/retro.spec.md#uc5-assumed--change-the-setting-a1). Tests: retro cases `setting-change`, `setting-then-check`.
  <!-- ail sdd.from: retro-skill -->
- **R49.2** (derived) retro -> script `skills/retro/scripts`: [script UC2](../../../../skills/retro/script.spec.md#uc2-assumed--read-and-store-the-setting-a1). Tests: vitest tests `tests/retro-script.test.ts#E11`.
  <!-- ail sdd.from: retro-script -->

## R71

- **R71.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-not-git`.
  <!-- ail sdd.from: retro-skill -->
- **R71.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E1`.
  <!-- ail sdd.from: retro-script -->

## R72

- **R72.1** (derived) agent -> retro: [retro UC4](../../../../skills/retro/retro.spec.md#uc4-assumed--answer-a-due-check-a1). Tests: retro cases `due-corrupt`.
  <!-- ail sdd.from: retro-skill -->
- **R72.2** (derived) retro -> script `skills/retro/scripts`: [script UC1](../../../../skills/retro/script.spec.md#uc1-assumed--answer-a-due-check-a1). Tests: vitest tests `tests/retro-script.test.ts#E2`.
  <!-- ail sdd.from: retro-script -->

## R74

- **R74.1** (derived) owner -> retro: [retro UC5](../../../../skills/retro/retro.spec.md#uc5-assumed--change-the-setting-a1). Tests: retro cases `setting-unstorable`.
  <!-- ail sdd.from: retro-skill -->
- **R74.2** (derived) retro -> script `skills/retro/scripts`: [script UC2](../../../../skills/retro/script.spec.md#uc2-assumed--read-and-store-the-setting-a1). Tests: vitest tests `tests/retro-script.test.ts#E14`.
  <!-- ail sdd.from: retro-script -->
