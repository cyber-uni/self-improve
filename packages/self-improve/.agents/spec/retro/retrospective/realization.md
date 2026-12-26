---
metadata:
  ail: "1.0"
  ail.implements.retrospective: ./README.md
  ail.imports.retro-skill: ../../../../skills/retro/retro.spec.md
  ail.imports.retro-script: ../../../../skills/retro/script.spec.md
---

# Realization: retrospective

The realization of the retrospective project spec: for each criterion, the pieces that carry it out. The pieces are the
`retro` skill and its script.

## R1

- **R1.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1).
  <!-- ail sdd.from: retro-skill -->
- **R1.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R1`.
  <!-- ail sdd.from: retro-script -->

## R2

- **R2.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-all-sources`.
  <!-- ail sdd.from: retro-skill -->
- **R2.2** (derived) retro -> script `skills/retro/scripts`: [script UC5](../../../../skills/retro/script.spec.md#uc5-assumed--list-unread-sessions-a1). Tests: vitest tests `tests/retro-script.test.ts#E22`.
  <!-- ail sdd.from: retro-script -->
- **R2.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E53`.
  <!-- ail sdd.from: retro-script -->

## R3

- **R3.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1).
  <!-- ail sdd.from: retro-skill -->
- **R3.2** (derived) retro -> script `skills/retro/scripts`: [script UC3](../../../../skills/retro/script.spec.md#uc3-assumed--keep-the-inbox-a1). Tests: vitest tests `tests/retro-script.test.ts#E16`.
  <!-- ail sdd.from: retro-script -->
- **R3.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R3`.
  <!-- ail sdd.from: retro-script -->

## R4

- **R4.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-all-sources`.
  <!-- ail sdd.from: retro-skill -->
- **R4.2** (derived) retro -> script `skills/retro/scripts`: [script UC5](../../../../skills/retro/script.spec.md#uc5-assumed--list-unread-sessions-a1). Tests: vitest tests `tests/retro-script.test.ts#E23`.
  <!-- ail sdd.from: retro-script -->

## R5

- **R5.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-nothing-new`, `run-nothing-new-waiting`.
  <!-- ail sdd.from: retro-skill -->

## R6

- **R6.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-grade`, `run-grade-all`, `run-reverted-not-graded`.
  <!-- ail sdd.from: retro-skill -->

## R7

- **R7.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-grade`, `run-grade-narrow`, `run-revert-approved`.
  <!-- ail sdd.from: retro-skill -->

## R8

- **R8.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`, `run-all-dropped`.
  <!-- ail sdd.from: retro-skill -->

## R9

- **R9.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`, `run-earlier-decision`.
  <!-- ail sdd.from: retro-skill -->

## R10

- **R10.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`.
  <!-- ail sdd.from: retro-skill -->
- **R10.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E37`.
  <!-- ail sdd.from: retro-script -->

## R11

- **R11.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-all-dropped`.
  <!-- ail sdd.from: retro-skill -->

## R12

- **R12.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-propose-one`, `run-approve-record`.
  <!-- ail sdd.from: retro-skill -->

## R13

- **R13.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-propose-one`, `run-earlier-decision`.
  <!-- ail sdd.from: retro-skill -->

## R14

- **R14.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1).
  <!-- ail sdd.from: retro-skill -->
- **R14.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R14`.
  <!-- ail sdd.from: retro-script -->

## R15

- **R15.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-propose-one`, `run-earlier-decision`.
  <!-- ail sdd.from: retro-skill -->

## R16

- **R16.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-waiting`.
  <!-- ail sdd.from: retro-skill -->

## R17

- **R17.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-approve-record`, `run-installed-skill`, `run-knowledge-add`.
  <!-- ail sdd.from: retro-skill -->

## R18

- **R18.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-approve-record`.
  <!-- ail sdd.from: retro-skill -->
- **R18.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E18`.
  <!-- ail sdd.from: retro-script -->
- **R18.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E52`.
  <!-- ail sdd.from: retro-script -->

## R19

- **R19.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-decline`.
  <!-- ail sdd.from: retro-skill -->

## R20

- **R20.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-propose-one`.
  <!-- ail sdd.from: retro-skill -->
- **R20.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E30`.
  <!-- ail sdd.from: retro-script -->
- **R20.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E55`.
  <!-- ail sdd.from: retro-script -->
- **R20.4** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E62`.
  <!-- ail sdd.from: retro-script -->
- **R20.5** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R20`.
  <!-- ail sdd.from: retro-script -->

## R23

- **R23.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-nothing-new`.
  <!-- ail sdd.from: retro-skill -->
- **R23.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E31`.
  <!-- ail sdd.from: retro-script -->

## R42

- **R42.1** (derived) scheduler -> retro: [retro UC2](../../../../skills/retro/retro.spec.md#uc2-assumed--run-a-retrospective-with-no-user-a1). Tests: retro cases `unattended-all-kinds`.
  <!-- ail sdd.from: retro-skill -->

## R43

- **R43.1** (derived) scheduler -> retro: [retro UC2](../../../../skills/retro/retro.spec.md#uc2-assumed--run-a-retrospective-with-no-user-a1).
  <!-- ail sdd.from: retro-skill -->
- **R43.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R43`.
  <!-- ail sdd.from: retro-script -->
- **R43.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E54`.
  <!-- ail sdd.from: retro-script -->

## R46

- **R46.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`.
  <!-- ail sdd.from: retro-skill -->

## R47

- **R47.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`, `run-direction`.
  <!-- ail sdd.from: retro-skill -->

## R48

- **R48.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-all-sources`.
  <!-- ail sdd.from: retro-skill -->

## R50

- **R50.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-eval-gate`, `run-eval-worse`, `run-eval-unrunnable`.
  <!-- ail sdd.from: retro-skill -->
- **R50.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E54`.
  <!-- ail sdd.from: retro-script -->

## R54

- **R54.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-decline`, `run-approve-record`.
  <!-- ail sdd.from: retro-skill -->
- **R54.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E52`.
  <!-- ail sdd.from: retro-script -->

## R55

- **R55.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-route-skill`, `run-customization`.
  <!-- ail sdd.from: retro-skill -->

## R56

- **R56.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-route-skill`, `run-installed-skill`, `run-wire-customization`, `run-customization`.
  <!-- ail sdd.from: retro-skill -->

## R57

- **R57.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-installed-skill`, `run-wire-customization`.
  <!-- ail sdd.from: retro-skill -->

## R58

- **R58.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-propose-one`, `run-scope-handover`, `run-user-scope`.
  <!-- ail sdd.from: retro-skill -->
- **R58.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E21`.
  <!-- ail sdd.from: retro-script -->
- **R58.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E33`.
  <!-- ail sdd.from: retro-script -->
- **R58.4** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E51`.
  <!-- ail sdd.from: retro-script -->

## R59

- **R59.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-approve-record`, `run-knowledge-add`.
  <!-- ail sdd.from: retro-skill -->

## R60

- **R60.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-personal-here`.
  <!-- ail sdd.from: retro-skill -->

## R61

- **R61.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-scope-handover`, `run-user-scope`.
  <!-- ail sdd.from: retro-skill -->

## R62

- **R62.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-scope-handover`.
  <!-- ail sdd.from: retro-skill -->

## R63

- **R63.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-scope-handover`, `run-handover-repeat`.
  <!-- ail sdd.from: retro-skill -->

## R64

- **R64.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-knowledge-add`.
  <!-- ail sdd.from: retro-skill -->

## R65

- **R65.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-knowledge`, `run-knowledge-add`.
  <!-- ail sdd.from: retro-skill -->

## R66

- **R66.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`, `run-grade-all`.
  <!-- ail sdd.from: retro-skill -->

## R67

- **R67.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-check-proven`.
  <!-- ail sdd.from: retro-skill -->

## R68

- **R68.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-grade-all`, `run-grade-narrow`.
  <!-- ail sdd.from: retro-skill -->
- **R68.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R68`.
  <!-- ail sdd.from: retro-script -->

## R76

- **R76.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-eval-worse`, `run-eval-unrunnable`.
  <!-- ail sdd.from: retro-skill -->
- **R76.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E54`.
  <!-- ail sdd.from: retro-script -->

## R77

- **R77.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-eval-unrunnable`, `run-owner-readonly`.
  <!-- ail sdd.from: retro-skill -->

## R78

- **R78.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-corrupt-record`.
  <!-- ail sdd.from: retro-skill -->
- **R78.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E19`.
  <!-- ail sdd.from: retro-script -->
- **R78.3** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#R78`.
  <!-- ail sdd.from: retro-script -->

## R79

- **R79.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-challenge`, `run-singles`.
  <!-- ail sdd.from: retro-skill -->
- **R79.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E32`.
  <!-- ail sdd.from: retro-script -->

## R80

- **R80.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-declined-revert`.
  <!-- ail sdd.from: retro-skill -->
- **R80.2** (derived) retro -> retro: [retro UC3](../../../../skills/retro/retro.spec.md#uc3-assumed--prune-outgrown-guidance-a1). Tests: retro cases `prune-declined`.
  <!-- ail sdd.from: retro-skill -->

## R81

- **R81.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-corrupt-record`, `run-sources-fail`, `run-eval-unrunnable`, `run-record-readonly`, `run-owner-readonly`.
  <!-- ail sdd.from: retro-skill -->

## R82

- **R82.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-record-readonly`.
  <!-- ail sdd.from: retro-skill -->

## R83

- **R83.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-owner-record`.
  <!-- ail sdd.from: retro-skill -->

## R84

- **R84.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-failures`.
  <!-- ail sdd.from: retro-skill -->

## R85

- **R85.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-check-form`.
  <!-- ail sdd.from: retro-skill -->

## R88

- **R88.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-owner-readonly`.
  <!-- ail sdd.from: retro-skill -->

## R90

- **R90.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-sources-fail`.
  <!-- ail sdd.from: retro-skill -->

## R99

- **R99.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-join-waiting`.
  <!-- ail sdd.from: retro-skill -->
- **R99.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E34`.
  <!-- ail sdd.from: retro-script -->

## R100

- **R100.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-record-readonly`.
  <!-- ail sdd.from: retro-skill -->
- **R100.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E35`.
  <!-- ail sdd.from: retro-script -->

## R101

- **R101.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-high-impact`.
  <!-- ail sdd.from: retro-skill -->
- **R101.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E39`.
  <!-- ail sdd.from: retro-script -->
- **R101.3** (derived) scheduler -> retro: [retro UC2](../../../../skills/retro/retro.spec.md#uc2-assumed--run-a-retrospective-with-no-user-a1). Tests: retro cases `unattended-high-impact`.
  <!-- ail sdd.from: retro-skill -->

## R102

- **R102.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-high-impact`.
  <!-- ail sdd.from: retro-skill -->
- **R102.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E38`.
  <!-- ail sdd.from: retro-script -->
- **R102.3** (derived) scheduler -> retro: [retro UC2](../../../../skills/retro/retro.spec.md#uc2-assumed--run-a-retrospective-with-no-user-a1). Tests: retro cases `unattended-high-impact`.
  <!-- ail sdd.from: retro-skill -->

## R103

- **R103.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-direction`, `run-direction-customized`, `run-direction-widened`.
  <!-- ail sdd.from: retro-skill -->

## R104

- **R104.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1).
  <!-- ail sdd.from: retro-skill -->
- **R104.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E48`.
  <!-- ail sdd.from: retro-script -->

## R105

- **R105.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-offer-declined`, `run-declined-offer-kept`, `run-asked-after-decline`.
  <!-- ail sdd.from: retro-skill -->
- **R105.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E49`.
  <!-- ail sdd.from: retro-script -->

## R106

- **R106.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-one-lesson`, `run-one-covered`.
  <!-- ail sdd.from: retro-skill -->
- **R106.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E50`.
  <!-- ail sdd.from: retro-script -->

## R107

- **R107.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1).
  <!-- ail sdd.from: retro-skill -->
- **R107.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E50`.
  <!-- ail sdd.from: retro-script -->

## R108

- **R108.1** (derived) owner -> retro: [retro UC1](../../../../skills/retro/retro.spec.md#uc1-assumed--run-a-retrospective-a1). Tests: retro cases `run-retelling`.
  <!-- ail sdd.from: retro-skill -->
- **R108.2** (derived) retro -> script `skills/retro/scripts`: [script UC4](../../../../skills/retro/script.spec.md#uc4-assumed--keep-the-records-a1). Tests: vitest tests `tests/retro-script.test.ts#E56`.
  <!-- ail sdd.from: retro-script -->
- **R108.3** (derived) retro -> script `skills/retro/scripts`: [script UC5](../../../../skills/retro/script.spec.md#uc5-assumed--list-unread-sessions-a1). Tests: vitest tests `tests/retro-script.test.ts#E56`.
  <!-- ail sdd.from: retro-script -->
- **R108.4** (derived) retro -> script `skills/retro/scripts`: [script UC3](../../../../skills/retro/script.spec.md#uc3-assumed--keep-the-inbox-a1). Tests: vitest tests `tests/retro-script.test.ts#E56`.
  <!-- ail sdd.from: retro-script -->
