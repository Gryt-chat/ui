---
"@gryt/ui": minor
---

`gameIconUrl` and the member card load game icons from the reader's Gryt server: pass `serverBase` to `MemberCard`. Without it the card draws the empty icon slot instead of loading from jsdelivr.
