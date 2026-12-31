# Take one lesson through

For one lesson: the owner asked for it, or answered an offer to turn it into a proposal. It is not a reflection. Read
no other source of lessons, grade no earlier change, run no prune pass, and put no other proposal.

This skill does not decide when to offer. Instructions outside it may, and they use the two commands below.

## An offer

Before offering, run `reflect.mjs offer check` (`--no-user` with no user). With `may: false`, offer nothing and say
nothing about it. With `may: true`, do not offer a lesson whose friction is one of the `declined` entries unless there is
evidence of it dated after that entry's `date`. The setting's frequency does not limit an offer.

When the owner says no, run `reflect.mjs offer decline` with this on stdin, and nothing else:

```json
{"friction": "", "session": "", "harness": "", "paraphrase": "what the owner said that gave the lesson"}
```

Say it was recorded and will not be offered again without new evidence. With `written: false`, say it was not, and why.
Say each line of its `notices`.

## Take it through

`reflect.mjs offer check` does not apply when the owner asks: take the lesson through whatever the setting or opt-out say.

1. Run `reflect.mjs run start --one`. With `stop: true`, report `say` and do nothing else.
2. Run `record read` and `owner read`. A corrupt owner record is handled as [run.md](run.md) step 1 says.
3. Challenge the lesson as run.md step 4 says, rating it as there. Its sightings are the message that gave it and any
   inbox entry that holds it, never a reflection's retelling of it. Where a waiting proposal has its friction, join that proposal. When a check drops it,
   say why, pass no candidate, and put nothing.
4. Choose form, scope, and route as [choose.md](choose.md) says.
5. When the owner asked for a lesson they had declined to have offered, that lifts the decline: name that decision's id
   in the candidate's `lifts`. A rejection of a proposal is not lifted this way, and needs no lifting: a change the owner
   asks for is proposed as [choose.md](choose.md) says, naming that decision.
6. Run `run save --run <id>` as run.md step 6 says, with that one candidate, or an empty list. Put only what `put`
   holds. Record the answer as run.md step 7 says.
7. Finish with `run report --run <id>` with `{}` on stdin. It records no reflection and marks nothing else read. Say each line of its
   `notices` in your report.
