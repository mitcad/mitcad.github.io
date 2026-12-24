# Holes of a sketch started on a face or plane

A hole's `sketch_points` placement takes `start`, the plane its holes start on instead of the sketch's: a planar face, an origin plane or a construction plane, as any plane reference. So a sketch below several bodies places the holes of each, one hole feature per face:

```json
{"type": "hole", "diameter": 6, "extent": {"type": "distance", "depth": 8},
 "placement": {"type": "sketch_points", "sketch": "F3", "points": ["p1", "p2"],
               "start": {"body": "F1.b0", "face": "F1:top"}},
 "participants": ["F1.b0"]}
```

- Each point (also with `"all": true`) is carried along the sketch's normal onto the start's plane, continued past a face's edges, and its hole starts there; the hole's depth and its recesses are measured from there. The holes stay linked to the sketch and to the start: a point moved in the sketch moves its hole, a face that moves takes the holes' starts with it.
- The holes stand square to the start. They go against a face's outward normal, into its body, whichever way the sketch faces. An origin or a construction plane has no material side: from it they go against its normal on the side of the sketch's, the way they go from the sketch's plane. `flip` turns them round.
- `start` does not choose the bodies cut: `participants` (or `cut_scope`) does, every body the holes reach when left out. The Hole panel puts the picked face's body there.
- A start that stands square to the sketch fails the hole: `the hole's start stands square to its sketch, so the sketch's points never meet it: pick a face or a plane that lies across the sketch's normal`. A reference that is no plane is refused (`… is not a plane or a planar face`).
- Without `start` (holes saved before) the holes start on the sketch's plane, and it is not written.

The application's side: app/COMMANDS.md "Hole From Sketch started on a face".
