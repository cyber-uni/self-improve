---
'@cyber-uni/self-improve': patch
---

Fix three defects in `reflect`:

- Wording you give for a proposal now passes the same checks as any proposal before it is written. An always-loaded line with no reason beside it is not written as is: `reflect` offers it with a reason and asks you.
- An accepted change is recorded with the lines it replaced and wrote. The script refuses a decision that names a file instead.
- A lesson with no evidence is not kept, including one whose "evidence" only says there is none or repeats the lesson.
