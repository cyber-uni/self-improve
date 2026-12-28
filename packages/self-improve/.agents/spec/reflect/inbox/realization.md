---
metadata:
  ail: "1.0"
  ail.implements.inbox: ./spec.md
  ail.imports.reflect-skill: ../../../../skills/reflect/reflect.spec.md
  ail.imports.reflect-script: ../../../../skills/reflect/script.spec.md
---

# Realization: inbox

The realization of the inbox project spec: for each criterion, the pieces that carry it out. The pieces are the
`reflect` skill and its script.

## R40

- **R40.1** (derived) agent -> reflect: [reflect UC6](../../../../skills/reflect/reflect.spec.md#uc6--note-a-lesson-a1). Tests: reflect cases `note-kept`.
  <!-- ail sdd.from: reflect-skill -->
- **R40.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#E15`.
  <!-- ail sdd.from: reflect-script -->

## R41

- **R41.1** (derived) agent -> reflect: [reflect UC6](../../../../skills/reflect/reflect.spec.md#uc6--note-a-lesson-a1). Tests: reflect cases `note-kept`.
  <!-- ail sdd.from: reflect-skill -->

## R69

- **R69.1** (derived) agent -> reflect: [reflect UC6](../../../../skills/reflect/reflect.spec.md#uc6--note-a-lesson-a1). Tests: reflect cases `note-no-evidence`.
  <!-- ail sdd.from: reflect-skill -->
- **R69.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#E17`.
  <!-- ail sdd.from: reflect-script -->

## R89

- **R89.1** (derived) agent -> reflect: [reflect UC6](../../../../skills/reflect/reflect.spec.md#uc6--note-a-lesson-a1). Tests: reflect cases `note-refused`.
  <!-- ail sdd.from: reflect-skill -->
- **R89.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#E17`.
  <!-- ail sdd.from: reflect-script -->

## R90

- **R90.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#R90`.
  <!-- ail sdd.from: reflect-script -->

## R91

- **R91.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#R91`.
  <!-- ail sdd.from: reflect-script -->

## R92

- **R92.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#R92`.
  <!-- ail sdd.from: reflect-script -->

## R93

- **R93.1** (derived) agent -> reflect: [reflect UC6](../../../../skills/reflect/reflect.spec.md#uc6--note-a-lesson-a1).
  <!-- ail sdd.from: reflect-skill -->
