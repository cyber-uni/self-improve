---
metadata:
  ail: "1.0"
  ail.implements.prune: ./spec.md
  ail.imports.retro-skill: ../../../../skills/retro/retro.spec.md
  ail.imports.retro-script: ../../../../skills/retro/script.spec.md
---

# Realization: prune

The realization of the prune project spec: for each criterion, the pieces that carry it out. The pieces are the
`retro` skill and its script.

## R24

- **R24.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-outgrown`, `prune-outgrown-unattended`, `prune-installed`, `prune-repo-skill`.
  <!-- ail sdd.from: retro-skill -->

## R25

- **R25.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-outgrown`, `prune-outgrown-unattended`, `prune-installed`, `prune-repo-skill`.
  <!-- ail sdd.from: retro-skill -->

## R26

- **R26.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-clean`.
  <!-- ail sdd.from: retro-skill -->

## R51

- **R51.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-count`.
  <!-- ail sdd.from: retro-skill -->
- **R51.2** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#E29`.
  <!-- ail sdd.from: retro-script -->
- **R51.3** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#E36`.
  <!-- ail sdd.from: retro-script -->

## R52

- **R52.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-usage`, `prune-instruction-declined`.
  <!-- ail sdd.from: retro-skill -->

## R53

- **R53.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-unused`.
  <!-- ail sdd.from: retro-skill -->
- **R53.2** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#E24`, `tests/retro-script.test.ts#E25`, `tests/retro-script.test.ts#E27`.
  <!-- ail sdd.from: retro-script -->

## R70

- **R70.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: retro-skill -->
- **R70.2** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#E26`.
  <!-- ail sdd.from: retro-script -->
- **R70.3** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#R70`.
  <!-- ail sdd.from: retro-script -->

## R73

- **R73.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-count`.
  <!-- ail sdd.from: retro-skill -->
- **R73.2** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#E28`.
  <!-- ail sdd.from: retro-script -->
- **R73.3** (derived) retro -> script `skills/retro/scripts`: [script UC6](../../../../skills/retro/script.spec.md#uc6-assumed--count-uses-a1). Tests: vitest tests `tests/retro-script.test.ts#R73`.
  <!-- ail sdd.from: retro-script -->

## R86

- **R86.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-nothing`.
  <!-- ail sdd.from: retro-skill -->

## R87

- **R87.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-invalid-tracking`.
  <!-- ail sdd.from: retro-skill -->
- **R87.2** (derived) retro -> script `skills/retro/scripts`: [script UC2](../../../../skills/retro/script.spec.md#uc2-assumed--read-and-store-the-setting-a1). Tests: vitest tests `tests/retro-script.test.ts#E10`.
  <!-- ail sdd.from: retro-script -->

## R91

- **R91.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-handover-repeat`.
  <!-- ail sdd.from: retro-skill -->

## R92

- **R92.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-declined`.
  <!-- ail sdd.from: retro-skill -->

## R98

- **R98.1** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-installed`.
  <!-- ail sdd.from: retro-skill -->
