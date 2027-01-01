# The material a preview removes

An `add_feature` or `edit_feature` command given to [`preview`](../topics/preview.md) with `"removed_material": true` also has the model work out what the feature removes from each body it changes: the body before the feature minus what the feature left of it. The report gets

```json
{"removed_material": [{"body": "F1.b0", "shown": ["F1.b0"], "amount": 320.0},
                      {"body": "F3.b0", "shown": ["F7.b1000000"], "amount": 320.0, "occurrence": "O2"}],
 "removed_material_unknown": ["F9.b0"]}
```

- One entry for each body that loses material; a body the tool passes through that the feature leaves alone (left out of a `cut_scope`, not among the `participants`) has none, and neither has a tool body a `combine` takes away.
- `shown`: the bodies whose occurrences lose it: what the feature leaves of the body, or the body itself when nothing is left. With `occurrence` (uids from the root) it was machined in that occurrence only, else every occurrence that shows one of them loses it.
- `amount`: its volume in mm³, of a surface body the area in mm².
- `preview_removed_shape(index)` returns the material of entry `index`, in the coordinates of the body's component.
- `removed_material_unknown` (when there are any): bodies the feature changed whose removed material the kernel could not work out, or whose amounts before, after and removed do not agree. The preview's `status` stays as it is.

Without the flag, or when the feature fails, the report has neither key. A cancelled preview gives no report; a cancel while the material is worked out gives up the kernel's call as one inside an evaluation does. The shapes are the preview's and go with it; nothing of them is stored.

An Extrude's or Revolve's cut of its own component's bodies, or a Hole's (but not one with a modelled or tapering thread or an undercut), removes what each body shares with the feature's tool, so that is worked out first, but not for a sheet metal body, whose walls may be cut square; else the kernel's `removed_material` around the faces that differ, else a cut of the whole bodies, each checked by the amounts before, after and removed. With `MITCAD_LOG_TIMING` its time is a line on standard error with its parts (`Timing removed material: 84.20 ms, Extrude2, 1 bodies: amounts 3.10 ms, share of the tool 80.90 ms (gave 1 of 1), …`).
