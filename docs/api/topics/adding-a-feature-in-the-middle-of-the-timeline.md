# Adding a feature in the middle of the timeline

`add_feature` with `"after": "F12"` (a feature's uid) or `"index": 3` (the number of features before the new one) inserts the feature there instead of at the marker:

```json
{"cmd": "add_feature", "after": "F1", "def": {"type": "extrude",
 "profiles": [{"sketch": "F1", "region": "r{c1}"}],
 "extent": {"type": "distance", "distance": 5}, "operation": "new_body"}}
```

- One undo step (`Add Extrude2`) and one recompute: the features before the place come from the cache, the new one and those after it are evaluated.
- The marker stays after the feature it was after (it counts one more); features after it stay rolled back. The place must be at or before the marker: `index` past it, `after` a rolled-back feature are refused.
- The new feature may refer only to features before it, as `reorder_feature` requires; a refused insert (that, an unknown `after`, both `after` and `index`) leaves the document as it was. A feature that is added but fails is in the result's `failed_features` with `edited`.
- Not with a Face's inline rules (`sheet_face` with a `rules` definition); the preview takes neither field.
