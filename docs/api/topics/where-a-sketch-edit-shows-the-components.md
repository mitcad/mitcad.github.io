# Where a sketch edit shows the components

A component can be placed by a feature after its sketch: a joint, a Move. Edit Sketch rolls the timeline back to just after the sketch, so at the marker the component is where the features before the joint leave it, usually at the design's origin. `set_marker` with `hold_placements` true keeps showing every occurrence where it was before the move:

```json
{"cmd": "set_marker", "position": 3, "hold_placements": true}
→ {"recomputed": 0, "error": null, …}
{"query": "components"}
→ {"occurrences": [{"name": "Pulley:1", "world": [[1, 0, 0, 60], …], …}], …}
```

- It also holds the results, as `hold_results` does ([A sketch edit's rolled-back results held](../topics/sketch-wide-behaviour.md#a-sketch-edits-rolled-back-results-held)).
- Everything that says where the design shows something reads the held placements: `components` (`transform`, `world`), `instances`, and the queries that place their answer in the design. An occurrence that a rolled-back feature makes (a component pattern's) is not there.
- What features evaluate is not changed by it. A sketch's plane and its linked projections on another component's geometry take the placements at the sketch's point of the timeline, before the joint, as they do once the timeline is rolled forward. What is picked meanwhile is where it is shown ([Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)).
- The hold ends when the marker leaves the sketch (the move back, its undo, any other move) or the sketch is deleted; Recompute All keeps it. A move forward, or to where the marker is, holds nothing. It is not part of the design: never saved, no undo step of its own.
- Left out, a marker move shows the occurrences where the timeline has them at the marker.
