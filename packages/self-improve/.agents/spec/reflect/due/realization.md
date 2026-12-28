---
metadata:
  ail: "0.1"
  ail.implements.due: ./README.md
  ail.imports.reflect-skill: ../../../../skills/reflect/reflect.spec.md
  ail.imports.reflect-script: ../../../../skills/reflect/script.spec.md
---

# Realization: due

The realization of the due project spec: for each criterion, the pieces that carry it out. The pieces are the
`reflect` skill and its script.

## R27

- **R27.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R27.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E6`.
  <!-- ail sdd.from: reflect-script -->

## R28

- **R28.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R28.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E4`, `tests/reflect-script.test.ts#E5`.
  <!-- ail sdd.from: reflect-script -->

## R29

- **R29.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R29.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E7`.
  <!-- ail sdd.from: reflect-script -->

## R30

- **R30.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R30.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E3`.
  <!-- ail sdd.from: reflect-script -->

## R31

- **R31.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-offer`.
  <!-- ail sdd.from: reflect-skill -->
- **R31.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E9`.
  <!-- ail sdd.from: reflect-script -->

## R32

- **R32.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-remind`.
  <!-- ail sdd.from: reflect-skill -->
- **R32.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E7`.
  <!-- ail sdd.from: reflect-script -->

## R33

- **R33.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-offer-new`.
  <!-- ail sdd.from: reflect-skill -->
- **R33.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E7`.
  <!-- ail sdd.from: reflect-script -->

## R34

- **R34.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-quiet`.
  <!-- ail sdd.from: reflect-skill -->
- **R34.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E8`.
  <!-- ail sdd.from: reflect-script -->

## R35

- **R35.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-invalid-setting`.
  <!-- ail sdd.from: reflect-skill -->
- **R35.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E10`.
  <!-- ail sdd.from: reflect-script -->

## R36

- **R36.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-quiet`, `due-offer-new`.
  <!-- ail sdd.from: reflect-skill -->
- **R36.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E4`, `tests/reflect-script.test.ts#E6`.
  <!-- ail sdd.from: reflect-script -->

## R37

- **R37.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1). Tests: reflect cases `setting-change`, `setting-then-check`.
  <!-- ail sdd.from: reflect-skill -->

## R38

- **R38.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1). Tests: reflect cases `setting-refused`.
  <!-- ail sdd.from: reflect-skill -->
- **R38.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E13`.
  <!-- ail sdd.from: reflect-script -->

## R39

- **R39.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R39.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E12`.
  <!-- ail sdd.from: reflect-script -->
- **R39.3** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1). Tests: reflect cases `due-remind`.
  <!-- ail sdd.from: reflect-skill -->

## R44

- **R44.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R44.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E11`.
  <!-- ail sdd.from: reflect-script -->

## R49

- **R49.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1). Tests: reflect cases `setting-change`, `setting-then-check`.
  <!-- ail sdd.from: reflect-skill -->
- **R49.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E11`.
  <!-- ail sdd.from: reflect-script -->

## R71

- **R71.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R71.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E1`.
  <!-- ail sdd.from: reflect-script -->

## R72

- **R72.1** (derived) agent -> reflect: [reflect UC4](../../../../skills/reflect/reflect.spec.md#uc4--answer-a-due-check-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R72.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E2`.
  <!-- ail sdd.from: reflect-script -->

## R74

- **R74.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1). Tests: reflect cases `setting-unstorable`.
  <!-- ail sdd.from: reflect-skill -->
- **R74.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E14`.
  <!-- ail sdd.from: reflect-script -->

## R114

- **R114.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E63`.
  <!-- ail sdd.from: reflect-script -->

## R115

- **R115.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E65`.
  <!-- ail sdd.from: reflect-script -->

## R116

- **R116.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC1](../../../../skills/reflect/script.spec.md#uc1--answer-a-due-check-a1). Tests: vitest tests `tests/reflect-script.test.ts#E8`.
  <!-- ail sdd.from: reflect-script -->
