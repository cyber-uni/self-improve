---
metadata:
  ail: "0.1"
  ail.implements.reflect: ./README.md
  ail.imports.reflect-skill: ../../../skills/reflect/reflect.spec.md
  ail.imports.reflect-script: ../../../skills/reflect/script.spec.md
---

# Realization: reflect

The realization of the reflect project spec: for each of its criteria, the pieces that carry it out. The pieces are the
`reflect` skill and its script. Each child spec keeps the realization of its own criteria.

## R54

- **R54.1** (derived) owner -> reflect: [reflect UC1](../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-reworded`, `run-commit-asked`, `run-knowledge-add`, `run-user-tier`.
  <!-- ail sdd.from: reflect-skill -->
- **R54.2** (derived) owner -> reflect: [reflect UC3](../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-outgrown`.
  <!-- ail sdd.from: reflect-skill -->
- **R54.3** (derived) owner -> reflect: [reflect UC5](../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1). Tests: reflect cases `setting-change`.
  <!-- ail sdd.from: reflect-skill -->
- **R54.4** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E65`.
  <!-- ail sdd.from: reflect-script -->

## R55

- **R55.1** (derived) owner -> reflect: [reflect UC1](../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-user-tier`.
  <!-- ail sdd.from: reflect-skill -->
- **R55.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E95`.
  <!-- ail sdd.from: reflect-script -->
