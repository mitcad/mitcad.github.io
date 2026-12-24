# A sketch's plane, read alone

The `sketch_plane_def` query gives what a 2D sketch's definition stores of where it lies, and nothing of its geometry: what the selection card, the Timeline's and the Browser's tooltips and the Sketch Palette need to say what the sketch lies on. The `feature` query gives the same fields inside its `def`, with every entity, constraint and dimension of the sketch: for a dense drawing that is written out and read again at each selection of the sketch and each entry into sketch mode.

```json
{"query": "sketch_plane_def", "uid": "F3"}
```

| Query | Fields | Result |
|---|---|---|
| `sketch_plane_def` | `uid` (a 2D sketch) | `uid`, `type` (`"sketch"`), `plane` (an origin plane, a construction plane, a face), and where the definition has them `plane_link` (a plane of another component), `frame` (the sketch's own frame), `origin` (the origin chosen on the plane) and `placement` (`offset`, `x`, `y`, `angle`, `flip`, as Redefine Sketch Plane stores them; a value that follows a parameter by the parameter's name): each as the `feature` query's `def` has it. A 3D sketch, which lies on no plane, and any other feature are refused |

- Read from the definition alone: nothing is evaluated or solved.
- The application reads it for a sketch's "On: …" line once after each change of the design. The card's summary of a sketch reads no definition (no command edits a sketch from a panel), and a double-click on a sketch's row takes its type from the window's snapshot.
