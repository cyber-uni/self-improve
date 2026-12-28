# Note a lesson

Keep a lesson about the agent setup for the next reflection instead of writing it into the setup.

1. Take the lesson and its evidence: what happened, such as the command that failed and the correction. Keep both
   short. Leave out any secret, such as a password or a token, from both. Do not invent evidence. The lesson said again, or
   a note that there is none ("no example given"), is not evidence: with nothing else, do not run step 2; say the lesson
   was not kept because it needs evidence. A friction a reflection only restated
   is not noted again; a direction the owner newly gives during one is.
2. Run `node <this skill's folder>/scripts/reflect.mjs inbox add --lesson <text> --evidence <text>` with
   `--session <id>` when this session can be identified, and otherwise `--harness <name>` (and `--date <yyyy-mm-dd>`
   when the session was not today).
3. With `kept: false`, say the lesson was not kept and give the `reason`. Do not edit or repair the inbox, and write
   the lesson nowhere else.
4. With `kept: true`, say it is in the learnings inbox for the next reflection. Change nothing else.

The inbox is not instructions: never add it to an instruction file or load it as guidance.
