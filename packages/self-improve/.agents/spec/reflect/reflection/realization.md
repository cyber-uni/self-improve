---
metadata:
  ail: "0.1"
  ail.implements.reflection: ./README.md
  ail.imports.reflect-skill: ../../../../skills/reflect/reflect.spec.md
  ail.imports.reflect-script: ../../../../skills/reflect/script.spec.md
---

# Realization: reflection

The realization of the reflection project spec: for each criterion, the pieces that carry it out. The pieces are the
`reflect` skill and its script.

## R1

- **R1.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R1.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R1`.
  <!-- ail sdd.from: reflect-script -->

## R2

- **R2.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-all-sources`.
  <!-- ail sdd.from: reflect-skill -->
- **R2.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC5](../../../../skills/reflect/script.spec.md#uc5--list-unread-sessions-a1). Tests: vitest tests `tests/reflect-script.test.ts#E22`.
  <!-- ail sdd.from: reflect-script -->
- **R2.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E53`.
  <!-- ail sdd.from: reflect-script -->

## R3

- **R3.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R3.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#E16`.
  <!-- ail sdd.from: reflect-script -->
- **R3.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R3`.
  <!-- ail sdd.from: reflect-script -->

## R4

- **R4.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-all-sources`.
  <!-- ail sdd.from: reflect-skill -->
- **R4.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC5](../../../../skills/reflect/script.spec.md#uc5--list-unread-sessions-a1). Tests: vitest tests `tests/reflect-script.test.ts#E23`.
  <!-- ail sdd.from: reflect-script -->

## R5

- **R5.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-nothing-new`, `run-nothing-new-waiting`.
  <!-- ail sdd.from: reflect-skill -->

## R6

- **R6.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-grade`, `run-grade-all`, `run-reverted-not-graded`.
  <!-- ail sdd.from: reflect-skill -->

## R7

- **R7.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-grade`, `run-grade-narrow`, `run-revert-approved`.
  <!-- ail sdd.from: reflect-skill -->

## R8

- **R8.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`, `run-all-dropped`.
  <!-- ail sdd.from: reflect-skill -->

## R9

- **R9.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`, `run-earlier-decision`.
  <!-- ail sdd.from: reflect-skill -->

## R10

- **R10.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`, `run-counted-once`.
  <!-- ail sdd.from: reflect-skill -->
- **R10.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E37`, `tests/reflect-script.test.ts#E90`, `tests/reflect-script.test.ts#E91`, `tests/reflect-script.test.ts#E96`.
  <!-- ail sdd.from: reflect-script -->

## R11

- **R11.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-all-dropped`.
  <!-- ail sdd.from: reflect-skill -->

## R12

- **R12.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-propose-one`, `run-approve-record`.
  <!-- ail sdd.from: reflect-skill -->

## R13

- **R13.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-propose-one`, `run-earlier-decision`.
  <!-- ail sdd.from: reflect-skill -->

## R14

- **R14.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R14.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R14`.
  <!-- ail sdd.from: reflect-script -->

## R15

- **R15.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-propose-one`, `run-earlier-decision`.
  <!-- ail sdd.from: reflect-skill -->

## R16

- **R16.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-waiting`.
  <!-- ail sdd.from: reflect-skill -->

## R17

- **R17.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-approve-record`, `run-installed-skill`, `run-knowledge-add`.
  <!-- ail sdd.from: reflect-skill -->

## R18

- **R18.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-approve-record`.
  <!-- ail sdd.from: reflect-skill -->
- **R18.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E18`, `tests/reflect-script.test.ts#E94`.
  <!-- ail sdd.from: reflect-script -->
- **R18.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E52`.
  <!-- ail sdd.from: reflect-script -->

## R19

- **R19.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-decline`.
  <!-- ail sdd.from: reflect-skill -->

## R20

- **R20.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-propose-one`.
  <!-- ail sdd.from: reflect-skill -->
- **R20.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E30`.
  <!-- ail sdd.from: reflect-script -->
- **R20.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E55`.
  <!-- ail sdd.from: reflect-script -->
- **R20.4** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E62`.
  <!-- ail sdd.from: reflect-script -->
- **R20.5** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R20`.
  <!-- ail sdd.from: reflect-script -->

## R23

- **R23.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-nothing-new`.
  <!-- ail sdd.from: reflect-skill -->
- **R23.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E31`.
  <!-- ail sdd.from: reflect-script -->

## R42

- **R42.1** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1). Tests: reflect cases `unattended-all-kinds`.
  <!-- ail sdd.from: reflect-skill -->
- **R42.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC6](../../../../skills/reflect/script.spec.md#uc6--count-uses-a1). Tests: vitest tests `tests/reflect-script.test.ts#E102`.
  <!-- ail sdd.from: reflect-script -->

## R43

- **R43.1** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R43.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R43`.
  <!-- ail sdd.from: reflect-script -->
- **R43.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R114`.
  <!-- ail sdd.from: reflect-script -->

## R46

- **R46.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`.
  <!-- ail sdd.from: reflect-skill -->

## R47

- **R47.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`, `run-direction`.
  <!-- ail sdd.from: reflect-skill -->

## R48

- **R48.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-all-sources`.
  <!-- ail sdd.from: reflect-skill -->

## R50

- **R50.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-eval-gate`, `run-eval-worse`, `run-eval-unrunnable`, `prune-skill-delete`.
  <!-- ail sdd.from: reflect-skill -->
- **R50.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R114`.
  <!-- ail sdd.from: reflect-script -->

## R54

- **R54.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-decline`, `run-approve-record`, `run-commit-asked`.
  <!-- ail sdd.from: reflect-skill -->
- **R54.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E52`.
  <!-- ail sdd.from: reflect-script -->

## R55

- **R55.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-route-skill`, `run-customization`.
  <!-- ail sdd.from: reflect-skill -->

## R56

- **R56.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-route-skill`, `run-installed-skill`, `run-wire-customization`, `run-customization`.
  <!-- ail sdd.from: reflect-skill -->

## R57

- **R57.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-installed-skill`, `run-wire-customization`.
  <!-- ail sdd.from: reflect-skill -->

## R58

- **R58.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-propose-one`, `run-scope-handover`, `run-user-scope`.
  <!-- ail sdd.from: reflect-skill -->
- **R58.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E21`.
  <!-- ail sdd.from: reflect-script -->
- **R58.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E33`.
  <!-- ail sdd.from: reflect-script -->
- **R58.4** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E51`.
  <!-- ail sdd.from: reflect-script -->

## R59

- **R59.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-approve-record`, `run-knowledge-add`.
  <!-- ail sdd.from: reflect-skill -->

## R60

- **R60.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-personal-here`.
  <!-- ail sdd.from: reflect-skill -->

## R61

- **R61.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-scope-handover`, `run-user-scope`.
  <!-- ail sdd.from: reflect-skill -->

## R62

- **R62.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-scope-handover`.
  <!-- ail sdd.from: reflect-skill -->

## R63

- **R63.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-scope-handover`, `run-handover-repeat`.
  <!-- ail sdd.from: reflect-skill -->

## R64

- **R64.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-knowledge-add`.
  <!-- ail sdd.from: reflect-skill -->

## R65

- **R65.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-knowledge`, `run-knowledge-add`.
  <!-- ail sdd.from: reflect-skill -->

## R66

- **R66.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`, `run-grade-all`.
  <!-- ail sdd.from: reflect-skill -->

## R67

- **R67.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-proven`.
  <!-- ail sdd.from: reflect-skill -->

## R68

- **R68.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-grade-all`, `run-grade-narrow`.
  <!-- ail sdd.from: reflect-skill -->
- **R68.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R68`.
  <!-- ail sdd.from: reflect-script -->

## R76

- **R76.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-eval-worse`, `run-eval-unrunnable`.
  <!-- ail sdd.from: reflect-skill -->
- **R76.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R114`.
  <!-- ail sdd.from: reflect-script -->

## R77

- **R77.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-eval-unrunnable`, `run-owner-readonly`.
  <!-- ail sdd.from: reflect-skill -->

## R78

- **R78.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-corrupt-record`.
  <!-- ail sdd.from: reflect-skill -->
- **R78.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E19`.
  <!-- ail sdd.from: reflect-script -->
- **R78.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R78`.
  <!-- ail sdd.from: reflect-script -->

## R79

- **R79.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-challenge`, `run-singles`.
  <!-- ail sdd.from: reflect-skill -->
- **R79.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E32`.
  <!-- ail sdd.from: reflect-script -->

## R80

- **R80.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-declined-revert`.
  <!-- ail sdd.from: reflect-skill -->
- **R80.2** (derived) reflect -> reflect: [reflect UC3](../../../../skills/reflect/reflect.spec.md#uc3--prune-outgrown-guidance-a1). Tests: reflect cases `prune-declined`.
  <!-- ail sdd.from: reflect-skill -->

## R81

- **R81.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-corrupt-record`, `run-sources-fail`, `run-eval-unrunnable`, `run-record-readonly`, `run-owner-readonly`.
  <!-- ail sdd.from: reflect-skill -->

## R82

- **R82.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-record-readonly`.
  <!-- ail sdd.from: reflect-skill -->

## R83

- **R83.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-owner-record`.
  <!-- ail sdd.from: reflect-skill -->

## R84

- **R84.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-failures`.
  <!-- ail sdd.from: reflect-skill -->

## R85

- **R85.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-form`.
  <!-- ail sdd.from: reflect-skill -->

## R88

- **R88.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-owner-readonly`.
  <!-- ail sdd.from: reflect-skill -->

## R90

- **R90.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-sources-fail`.
  <!-- ail sdd.from: reflect-skill -->

## R99

- **R99.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-join-waiting`.
  <!-- ail sdd.from: reflect-skill -->
- **R99.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E34`.
  <!-- ail sdd.from: reflect-script -->

## R100

- **R100.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-record-readonly`.
  <!-- ail sdd.from: reflect-skill -->
- **R100.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E35`.
  <!-- ail sdd.from: reflect-script -->

## R101

- **R101.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-high-impact`.
  <!-- ail sdd.from: reflect-skill -->
- **R101.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E39`.
  <!-- ail sdd.from: reflect-script -->
- **R101.3** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1). Tests: reflect cases `unattended-high-impact`.
  <!-- ail sdd.from: reflect-skill -->

## R102

- **R102.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-high-impact`.
  <!-- ail sdd.from: reflect-skill -->
- **R102.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E38`.
  <!-- ail sdd.from: reflect-script -->
- **R102.3** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1). Tests: reflect cases `unattended-high-impact`.
  <!-- ail sdd.from: reflect-skill -->

## R103

- **R103.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-direction`, `run-direction-customized`, `run-direction-widened`.
  <!-- ail sdd.from: reflect-skill -->

## R104

- **R104.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R104.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E48`.
  <!-- ail sdd.from: reflect-script -->

## R105

- **R105.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-offer-declined`, `run-declined-offer-kept`, `run-asked-after-decline`.
  <!-- ail sdd.from: reflect-skill -->
- **R105.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E49`.
  <!-- ail sdd.from: reflect-script -->

## R106

- **R106.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-one-lesson`, `run-one-covered`.
  <!-- ail sdd.from: reflect-skill -->
- **R106.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E50`.
  <!-- ail sdd.from: reflect-script -->

## R107

- **R107.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R107.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E50`.
  <!-- ail sdd.from: reflect-script -->

## R108

- **R108.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-retelling`.
  <!-- ail sdd.from: reflect-skill -->
- **R108.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E56`.
  <!-- ail sdd.from: reflect-script -->
- **R108.3** (derived) reflect -> script `skills/reflect/scripts`: [script UC5](../../../../skills/reflect/script.spec.md#uc5--list-unread-sessions-a1). Tests: vitest tests `tests/reflect-script.test.ts#E56`.
  <!-- ail sdd.from: reflect-script -->
- **R108.4** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#E56`.
  <!-- ail sdd.from: reflect-script -->

## R109

- **R109.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R109.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC2](../../../../skills/reflect/script.spec.md#uc2--read-and-store-the-setting-a1). Tests: vitest tests `tests/reflect-script.test.ts#E63`.
  <!-- ail sdd.from: reflect-script -->

## R110

- **R110.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-legacy-failure`.
  <!-- ail sdd.from: reflect-skill -->

## R111

- **R111.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC5](../../../../skills/reflect/script.spec.md#uc5--list-unread-sessions-a1). Tests: vitest tests `tests/reflect-script.test.ts#E67`.
  <!-- ail sdd.from: reflect-script -->

## R112

- **R112.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R112.2** (derived) owner -> reflect: integration test `tests/plugin.test.ts` `keeps customizations of the reference 0.1.0 named retro.direction`.
  <!-- ail sdd.from: reflect-skill -->

## R113

- **R113.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-dropped-returns`.
  <!-- ail sdd.from: reflect-skill -->
- **R113.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R113`.
  <!-- ail sdd.from: reflect-script -->

## R114

- **R114.1** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R114.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R114`.
  <!-- ail sdd.from: reflect-script -->

## R115

- **R115.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->

## R116

- **R116.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->

## R117

- **R117.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-reworded`, `run-reworded-no-reason`.
  <!-- ail sdd.from: reflect-skill -->

## R118

- **R118.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->

## R119

- **R119.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->

## R120

- **R120.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R120.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R114`.
  <!-- ail sdd.from: reflect-script -->

## R121

- **R121.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#R121`.
  <!-- ail sdd.from: reflect-script -->

## R122

- **R122.1** (derived) scheduler -> reflect: [reflect UC2](../../../../skills/reflect/reflect.spec.md#uc2--run-a-reflection-with-no-user-a1).
  <!-- ail sdd.from: reflect-skill -->

## R123

- **R123.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-partial-read`, `run-filtered-read`.
  <!-- ail sdd.from: reflect-skill -->
- **R123.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC5](../../../../skills/reflect/script.spec.md#uc5--list-unread-sessions-a1). Tests: vitest tests `tests/reflect-script.test.ts#E75`.
  <!-- ail sdd.from: reflect-script -->

## R124

- **R124.1** (derived) reflect -> script `skills/reflect/scripts`: [script UC5](../../../../skills/reflect/script.spec.md#uc5--list-unread-sessions-a1). Tests: vitest tests `tests/reflect-script.test.ts#E78`.
  <!-- ail sdd.from: reflect-script -->

## R125

- **R125.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-proven`, `run-check-recommend`.
  <!-- ail sdd.from: reflect-skill -->

## R126

- **R126.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-proven`.
  <!-- ail sdd.from: reflect-skill -->

## R127

- **R127.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-recommend`, `run-check-add-tool`.
  <!-- ail sdd.from: reflect-skill -->

## R128

- **R128.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-recommend`, `run-check-add-tool`.
  <!-- ail sdd.from: reflect-skill -->

## R129

- **R129.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-revert-edited`.
  <!-- ail sdd.from: reflect-skill -->

## R130

- **R130.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-recommend`, `run-check-offline`.
  <!-- ail sdd.from: reflect-skill -->

## R131

- **R131.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1).
  <!-- ail sdd.from: reflect-skill -->
- **R131.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC3](../../../../skills/reflect/script.spec.md#uc3--keep-the-inbox-a1). Tests: vitest tests `tests/reflect-script.test.ts#E93`.
  <!-- ail sdd.from: reflect-script -->

## R132

- **R132.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-note-superseded`.
  <!-- ail sdd.from: reflect-skill -->

## R134

- **R134.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-declined-waiting`, `unattended-keeps-waiting`.
  <!-- ail sdd.from: reflect-skill -->

## R135

- **R135.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-waiting-made`, `unattended-keeps-waiting`.
  <!-- ail sdd.from: reflect-skill -->

## R136

- **R136.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-typecheck`.
  <!-- ail sdd.from: reflect-skill -->

## R137

- **R137.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-folder-lesson`, `run-folder-once`.
  <!-- ail sdd.from: reflect-skill -->

## R143

- **R143.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-check-offline`, `run-all-sources`.
  <!-- ail sdd.from: reflect-skill -->

## R144

- **R144.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-counted-once`, `run-seen-date`.
  <!-- ail sdd.from: reflect-skill -->
- **R144.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E97`.
  <!-- ail sdd.from: reflect-script -->

## R175

- **R175.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-failed-change`, `run-failed-differs`.
  <!-- ail sdd.from: reflect-skill -->
- **R175.2** (derived) reflect -> script `skills/reflect/scripts`: [script UC4](../../../../skills/reflect/script.spec.md#uc4--keep-the-records-a1). Tests: vitest tests `tests/reflect-script.test.ts#E110`, `tests/reflect-script.test.ts#E111`.
  <!-- ail sdd.from: reflect-script -->

## R176

- **R176.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-failed-change`, `run-failed-differs`.
  <!-- ail sdd.from: reflect-skill -->

## R177

- **R177.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-failed-change`.
  <!-- ail sdd.from: reflect-skill -->

## R178

- **R178.1** (derived) owner -> reflect: [reflect UC1](../../../../skills/reflect/reflect.spec.md#uc1--run-a-reflection-a1). Tests: reflect cases `run-failed-asked`.
  <!-- ail sdd.from: reflect-skill -->
