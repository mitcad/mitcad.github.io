# View › Show of the whole design

| Command | Fields | Result |
|---|---|---|
| `set_view_show` | `origins`, `construction`, `sketches` (each optional: true shows that kind, false hides it, left out keeps it; at least one) | undo step `Hide All Construction` / `Show All Sketches` (several joined by `, `) unless nothing changes; nothing recomputed |

- Display state as the Origin folder's light bulb is (Visibility and display): kept in the design file as `"display": {"hidden": {"origins": true, "construction": true, "sketches": true}}` (each left out while shown, the whole object while nothing is hidden), per user in a project, an undo step that the project's versions leave out. The application allows it in read-only documents, as the Origin folder's light bulb.
- A hidden kind is left out of the view in every component, linked ones included: `origins` the design's origin planes, axes and point and the joint origins, `construction` the construction planes, axes and points, `sketches` the sketches. No feature's own light bulb (`set_feature_visible`, `set_origin_visible`) changes: showing the kind again shows what the light bulbs show.
- The `document` query's `display` has `"show": {"origins": bool, "construction": bool, "sketches": bool}` while a kind is hidden (left out while everything is shown).
