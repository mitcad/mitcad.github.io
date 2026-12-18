# A Combine cut's clearance

```json
{"type": "combine", "target": "F1.b0", "tools": ["F2.b0"], "operation": "cut",
 "keep_tools": true, "clearance": 0.15}
```

The cut then uses temporary copies of the tools grown by the clearance on every side (each face moved along its normal out of the material, the faces beside it extended along their own surfaces, so the edges stay sharp; each solid of a tool on its own), each where the tool is read (in its occurrence, moved into the combine's coordinates first), so a 10 mm pin with a 0.15 mm clearance cuts a 10.3 mm cavity whose end lies 0.15 mm past the pin's. The tools themselves are not changed: with `keep_tools` they stay as they were, without it they are removed as before. The cavity's faces keep the names of the tool faces they come from, as without a clearance. Left out or 0, the tools cut as they are, so definitions without it and edits that leave it out keep their results. Refused in words: a `clearance` on a `join` or an `intersect` (*a clearance applies only when the operation is Cut*), a negative one (*the clearance must not be negative*, also when a parameter change brings it in), and a tool without a solid (*a clearance needs solid tool bodies: a surface body cannot be grown*); a tool the kernel cannot grow fails the combine (*a tool body cannot be grown by the clearance: …* with the kernel's reason), the target and the tools as they were. Preview, `add_feature`, `edit_feature` and recompute work alike. The Combine panel's **Clearance** writes it (app/COMMANDS.md, *Combine*).
