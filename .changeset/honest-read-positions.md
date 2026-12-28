---
"@cyber-uni/self-improve": patch
---

`reflect` no longer records session lines as read that a run did not read. A run reads its sessions through `sessions read`, `run report` marks them no further than that printed, and it lists what stays unread. To read sessions again, run `reflect.mjs sessions reset`, or `sessions reset --since YYYY-MM-DD`; decisions and waiting proposals stay. A run reads merged merge requests from a GitLab remote with `glab`.
