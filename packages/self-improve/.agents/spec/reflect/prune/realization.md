---
metadata:
  ail: "1.0"
  ail.implements.prune: ./spec.md
  ail.imports.reflect-skill: ../../../../skills/reflect/reflect.spec.md
  ail.imports.reflect-script: ../../../../skills/reflect/script.spec.md
---

# Realization: prune

The realization of the prune project spec: for each criterion, the pieces that carry it out. The pieces are the
`reflect` skill and its script.

## R24

- **R24.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-outgrown`, `prune-outgrown-unattended`, `prune-installed`, `prune-repo-skill`.
  <!-- ail sdd.from: reflect-skill -->

## R25

- **R25.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-outgrown`, `prune-outgrown-unattended`, `prune-installed`, `prune-repo-skill`.
  <!-- ail sdd.from: reflect-skill -->

## R26

- **R26.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-clean`.
  <!-- ail sdd.from: reflect-skill -->

## R51

- **R51.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-count`.
  <!-- ail sdd.from: reflect-skill -->
- **R51.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E29`.
  <!-- ail sdd.from: reflect-script -->
- **R51.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E36`.
  <!-- ail sdd.from: reflect-script -->

## R52

- **R52.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-usage`, `prune-instruction-declined`.
  <!-- ail sdd.from: reflect-skill -->

## R53

- **R53.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-unused`.
  <!-- ail sdd.from: reflect-skill -->
- **R53.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E24`, `tests/reflect-script.test.ts#E25`, `tests/reflect-script.test.ts#E27`.
  <!-- ail sdd.from: reflect-script -->

## R70

- **R70.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R70.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E26`.
  <!-- ail sdd.from: reflect-script -->
- **R70.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#R70`.
  <!-- ail sdd.from: reflect-script -->

## R73

- **R73.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-count`.
  <!-- ail sdd.from: reflect-skill -->
- **R73.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E28`.
  <!-- ail sdd.from: reflect-script -->
- **R73.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#R73`.
  <!-- ail sdd.from: reflect-script -->

## R86

- **R86.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-nothing`.
  <!-- ail sdd.from: reflect-skill -->

## R87

- **R87.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-invalid-tracking`.
  <!-- ail sdd.from: reflect-skill -->
- **R87.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E10`.
  <!-- ail sdd.from: reflect-script -->

## R91

- **R91.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-handover-repeat`.
  <!-- ail sdd.from: reflect-skill -->

## R92

- **R92.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-declined`.
  <!-- ail sdd.from: reflect-skill -->

## R98

- **R98.1** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-installed`.
  <!-- ail sdd.from: reflect-skill -->

## R99

- **R99.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#R99`.
  <!-- ail sdd.from: reflect-script -->

## R100

- **R100.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#R99`.
  <!-- ail sdd.from: reflect-script -->
