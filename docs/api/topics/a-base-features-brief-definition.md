# A base feature's brief definition

The `feature` query with `"brief": true` answers a [base feature](../topics/feature-definitions.md#base) with a `def` without the geometry of its bodies: each body's `brep` has its `format`, `compression` and `size` (of the uncompressed data, in bytes) and no `data`, and a body's control `cage` is left out. Everything else is as in the full definition: `source`, `operation` and the other fields, and each body's `name`, `color`, `mesh`, `number`, `first_face`, materials and appearances. The rest of the answer is the same. An imported body's stored geometry can be many megabytes of text, which a reader that needs only names and sizes, such as the application's selection card and timeline tooltip, then does not get. A brief definition is for reading only: `add_feature` and `edit_feature` refuse a `brep` without its data. Ask without `brief` for the geometry, or to learn whether a body has a `cage`.

```json
{"query": "feature", "uid": "F1", "brief": true}
```

```json
{"type": "base", "source": "bracket.step",
 "bodies": [{"name": "Bracket", "color": [0.8, 0.8, 0.8],
             "brep": {"format": "occt", "compression": "zlib", "size": 6146}}]}
```
