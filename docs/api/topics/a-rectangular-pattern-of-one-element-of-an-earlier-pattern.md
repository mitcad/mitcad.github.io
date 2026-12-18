# A rectangular pattern of one element of an earlier pattern

A `rectangular_pattern` takes the optional `inner_elements` list too, as a path pattern does (above). When the objects include a pattern or mirror of features, the list chooses which of its elements are copied: their numbers, 0 the originals, 1 the first copy and so on. Only the copies those elements placed are then repeated at each element of the rectangular pattern. Plain features among the objects are repeated as usual.

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F5"]},
 "direction1": {"axis": "y", "quantity": 2, "distance": 15},
 "distance_type": "spacing", "inner_elements": [1]}
```

- `inner_elements` (optional, default empty: every element): numbers of the elements of each pattern or mirror among the objects, each listed once.

The `.f3d` import uses it for designs that pattern an earlier pattern in a row and copy, at each copy, only the features of the inner pattern's second element. After the read definition and the inner pattern's originals, the import tries each other element of the inner pattern, at most eight, in their order, and the file's history picks the one the file made (f3d-components.md).

**Refused, in words:** as for a path pattern: a number listed twice; `inner_elements` without a pattern or mirror among the features it copies. An element number the inner pattern does not have fails the feature: the message says how many elements the pattern has.
