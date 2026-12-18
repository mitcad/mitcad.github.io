# A hole's number of holes

The `feature` query of a hole gives `"holes"`: the number of holes it makes. A hole on every point of its sketch (`sketch_points` with `all`, "A hole's placement sketch") counts the points of that sketch it takes (`placement_points`: its points no curve uses, without construction, projected and axis points), so that a point added in Edit Sketch counts at once; listed points count themselves; a hole at one place counts one. Other features have no `holes`. The Hole panel's describe line gives it for such a hole (app/COMMANDS.md).

```json
{"query": "feature", "uid": "F4"}
→ {"uid": "F4", "type": "hole", …, "holes": 4}
```
