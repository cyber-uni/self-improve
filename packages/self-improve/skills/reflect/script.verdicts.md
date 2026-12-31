# Verdicts: script

| Criterion | Case | Verdict | Commit | Date | Judge | Unsettled | Reason | Inputs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| skills/reflect/script.spec.md | judge: scripts/reflect.mjs | strained | f9d41b3 | 2026-12-30 | claude-opus-5-6 |  | S1 an unreported reflection hides later uses; S2 skills count as available to harnesses that cannot load them; S3 plugin skills in other layouts are missed and do not protect the install; S4 a use under another link name does not protect the target; S5 a use of a skill absent from the run is lost; S6 user skills and some dependency forms are not read; S7 one old session covers a gap; S8 experimental components are missed; S9 a restored skill keeps its first-seen date; S10 to S12 lesser | skills/reflect/script.spec.md@11d29b276bf2; skills/reflect/scripts/reflect.mjs@c51fa81b87cd; tests/reflect-script.test.ts@ee8d74f733a1 |
