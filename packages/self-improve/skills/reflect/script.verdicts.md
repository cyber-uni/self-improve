# Verdicts: script

| Criterion | Case | Verdict | Commit | Date | Judge | Unsettled | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| skills/reflect/script.spec.md | judge: scripts/reflect.mjs | strained | 4b99350 | 2026-12-30 | claude-opus-5-6 |  | J1 some dependency and preload declarations are missed; J2 the usage line counts sessions older than the span it names; J3 some file-read loads are not counted; J4 reads by a reflection's subagent count as uses; J5 a removal path can be null; J6 a one-lesson save skips the eligibility refusal; J7 some kept reasons are wrong; J8 several thresholds and load forms have no test that fails without them | skills/reflect/script.spec.md@11d29b276bf2; skills/reflect/scripts/reflect.mjs@480fe3d01f88; tests/reflect-script.test.ts@afaedbeff223 |
