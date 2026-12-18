# A path pattern of one element of an earlier pattern

A `path_pattern` whose objects include a pattern or mirror of features copies, by default, the inner pattern's originals at every place the inner pattern put them. Its optional `inner_elements` list chooses some of the inner pattern's elements: their numbers, 0 the originals, 1 the first copy and so on. Only the copies those elements placed are then repeated along the path. Plain features among the objects are repeated as usual.

```json
{"type": "path_pattern", "objects": {"type": "features", "features": ["F5"]},
 "path": {"type": "sketch_curve", "sketch": "F1", "curve": "c1"},
 "quantity": 2, "distance": 15, "distance_type": "spacing", "inner_elements": [1]}
```

- `inner_elements` (optional, default empty: every element): numbers of the elements of each pattern or mirror among the objects, each listed once.

The `.f3d` import uses it for designs that pattern an earlier pattern along a path and copy only the features of the inner pattern's element at the path's start. After the read definition, the import tries each element of the inner pattern, at most eight. The element nearest the objects' centre stored in the file comes first, and the file's history picks the one the file made (f3d-components.md).

**Refused, in words:** a number listed twice; `inner_elements` without a pattern or mirror among the features it copies. An element number the inner pattern does not have fails the feature: the message says how many elements the pattern has.
