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

- **R54.1** (derived) owner -> reflect: [reflect UC1](../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-reworded`, `run-commit-asked`.
  <!-- ail sdd.from: reflect-skill -->
- **R54.2** (derived) owner -> reflect: [reflect UC3](../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R54.3** (derived) owner -> reflect: [reflect UC5](../../../skills/reflect/reflect.spec.md#uc5--change-the-setting-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R54.4** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1).
  <!-- ail sdd.from: reflect-script -->
