# Update Link's preview and Re-attach

**Update Link's preview.** `update_link` with `"hold_if_breaking": true` does not make an update that would leave items broken: the answer says `"held": true` with them in `broken`, found as the update itself finds them; the design and its undo history stay as they were. Either way the answer lists `broken`: each `{"kind", "name"}`, `kind` one of `joint`, `as_built_joint`, `constraint`, `motion_link`, `feature` (with `feature`, its uid), `annotation` (the model's) or `drawing_annotation` (with `drawing`, `sheet`, `annotation` (its number) and `type`). An item whose geometry may be on another body of the linked design now has `"reason": "owner_changed"` ([Picks on a linked body whose id changed](../topics/picks-on-a-linked-body-whose-id-changed.md)); without it the geometry is gone. An update asked to hold that breaks nothing is made.

```json
{"cmd": "update_link", "component": "Brace", "hold_if_breaking": true}
→ {"updated": ["C1"], "held": true, "messages": [], "layers_left_out": [],
   "broken": [{"kind": "drawing_annotation", "name": "Drawing1", "drawing": "D1",
               "sheet": "Sheet1", "annotation": 3, "type": "linear"}]}
```

**Re-attach.** A face gone with a proposal ([Linked faces followed on a reread](../topics/linked-faces-followed-on-a-reread.md)) is put into what used it only when asked:

| Command | Fields | Result |
|---|---|---|
| `reattach_feature` | `uid` (a feature) | puts the proposed faces into the feature's definition, everything else of it (its parameters, offsets, limits) as it was; one undo step `Re-attach <name>`. Refused with nothing changed when none of its faces has a proposal ("Joint1 uses no geometry of a linked design that another was proposed for; pick it again in its panel") |

| Query | Fields | Result |
|---|---|---|
| `reattach_proposal` | `pick` (any JSON: a drawing's pick, a joint's origin, a feature's definition, a face's name) | `pick` with each face marked gone replaced by the face proposed for it, also inside edges' and vertices' names, or `null` when none is proposed |
| `link_update_preview` | `component` and `base`, as `update_link` takes them | what `update_link` would do, without changing anything, made or not: `updated` (the components it would update), `messages` (with the lines of the faces it would mark as gone), `layers_left_out`, `unread_files` and `broken`. File IO, as `update_link` |

```json
{"query": "reattach_proposal", "pick": {"occurrence": "Brace:1", "geometry": "F3:replaced(F3:import(4))"}}
{"cmd": "reattach_feature", "uid": "F12"}
```

A drawing's annotation takes its new pick through `edit_drawing_annotation`'s `picks`, its format, tolerance, place and texts kept.
