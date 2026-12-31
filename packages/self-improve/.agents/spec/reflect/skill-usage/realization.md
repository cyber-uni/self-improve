---
metadata:
  ail: "0.1"
  ail.implements.skill-usage: ./spec.md
  ail.imports.reflect-skill: ../../../../skills/reflect/reflect.spec.md
  ail.imports.reflect-script: ../../../../skills/reflect/script.spec.md
---

# Realization: skill-usage

The realization of the skill-usage project spec: for each criterion, the pieces that carry it out. The pieces are the
`reflect` skill and its script.

## R94

- **R94.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-skill-unused`.
  <!-- ail sdd.from: reflect-skill -->
- **R94.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E98`, `tests/reflect-script.test.ts#E99`.
  <!-- ail sdd.from: reflect-script -->

## R95

- **R95.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-skill-unused`.
  <!-- ail sdd.from: reflect-skill -->
- **R95.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E100`.
  <!-- ail sdd.from: reflect-script -->

## R96

- **R96.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R96.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E101`.
  <!-- ail sdd.from: reflect-script -->

## R97

- **R97.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E101`.
  <!-- ail sdd.from: reflect-script -->

## R75

- **R75.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E98`.
  <!-- ail sdd.from: reflect-script -->

## R93

- **R93.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-skill-unused`, `prune-skill-install-kept`.
  <!-- ail sdd.from: reflect-skill -->
- **R93.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E103`.
  <!-- ail sdd.from: reflect-script -->

## R152

- **R152.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R152.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E11`, `tests/reflect-script.test.ts#E12`.
  <!-- ail sdd.from: reflect-script -->
- **R152.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E98`.
  <!-- ail sdd.from: reflect-script -->

## R153

- **R153.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E101`.
  <!-- ail sdd.from: reflect-script -->

## R154

- **R154.1** (derived) owner -> reflect: [reflect UC5](../../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R154.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E11`.
  <!-- ail sdd.from: reflect-script -->

## R155

- **R155.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E103`.
  <!-- ail sdd.from: reflect-script -->

## R156

- **R156.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E103`.
  <!-- ail sdd.from: reflect-script -->

## R157

- **R157.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R157.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E10`.
  <!-- ail sdd.from: reflect-script -->

## R158

- **R158.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R158.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E102`.
  <!-- ail sdd.from: reflect-script -->

## R159

- **R159.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R159.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E108`.
  <!-- ail sdd.from: reflect-script -->

## R160

- **R160.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-skill-install-kept`.
  <!-- ail sdd.from: reflect-skill -->
- **R160.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E106`.
  <!-- ail sdd.from: reflect-script -->

## R138

- **R138.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E99`.
  <!-- ail sdd.from: reflect-script -->

## R139

- **R139.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E104`.
  <!-- ail sdd.from: reflect-script -->

## R140

- **R140.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R140.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E107`.
  <!-- ail sdd.from: reflect-script -->

## R141

- **R141.1** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R141.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E102`.
  <!-- ail sdd.from: reflect-script -->

## R142

- **R142.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E105`.
  <!-- ail sdd.from: reflect-script -->

## R161

- **R161.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E104`.
  <!-- ail sdd.from: reflect-script -->

## R162

- **R162.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-skill-install-kept`.
  <!-- ail sdd.from: reflect-skill -->
- **R162.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E106`.
  <!-- ail sdd.from: reflect-script -->

## R145

- **R145.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E104`.
  <!-- ail sdd.from: reflect-script -->

## R146

- **R146.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E104`.
  <!-- ail sdd.from: reflect-script -->

## R147

- **R147.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E106`.
  <!-- ail sdd.from: reflect-script -->

## R148

- **R148.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E98`.
  <!-- ail sdd.from: reflect-script -->

## R149

- **R149.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E99`.
  <!-- ail sdd.from: reflect-script -->

## R150

- **R150.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E105`.
  <!-- ail sdd.from: reflect-script -->

## R151

- **R151.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E106`.
  <!-- ail sdd.from: reflect-script -->

## R200

- **R200.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E156`.
  <!-- ail from: reflect-script -->

## R201

- **R201.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E161`.
  <!-- ail from: reflect-script -->

## R202

- **R202.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E158`.
  <!-- ail from: reflect-script -->

## R203

- **R203.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E155`.
  <!-- ail from: reflect-script -->

## R204

- **R204.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E159`.
  <!-- ail from: reflect-script -->

## R205

- **R205.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E164`.
  <!-- ail from: reflect-script -->

## R206

- **R206.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E163`.
  <!-- ail from: reflect-script -->

## R207

- **R207.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E157`.
  <!-- ail from: reflect-script -->

## R208

- **R208.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E160`.
  <!-- ail from: reflect-script -->

## R209

- **R209.1** (derived) owner -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail from: reflect-skill -->
- **R209.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E165`.
  <!-- ail from: reflect-script -->

## R210

- **R210.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E166`.
  <!-- ail from: reflect-script -->
