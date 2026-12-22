# Notes on sketch geometry

A note's pick (`a`, only a note's) may name a sketch's curve or point instead of a body or a datum: construction geometry too, of a planar or a 3D sketch.

| Field | Meaning |
|---|---|
| `sketch` | the sketch, its feature's uid (`"F3"`): a `sketch` or a `spatial_sketch` |
| `curve` / `point` | one of its curves (`"c4"`) or points (`"p2"`) |
| `occurrence` | the occurrence that places the sketch's component, as for a body |
| `along` | where on the curve the arrow points: the share of the way along the curve's parameter from its start (0) to its end (1; a closed circle once round from its start); its middle when left out. None for a point |
| `gone` | `true` once its curve or point was deleted (below); left out otherwise. Set by the model only |

```json
{"cmd": "add_annotation", "a": {"sketch": "F1", "curve": "c3"},
 "at": [20, 31, 0], "text": "Bar length less both clearances"}
→ {"name": "Note1", "kind": "note"}
{"query": "annotations"}
→ [{"name": "Note1", "kind": "note",
    "a": {"sketch": "F1", "curve": "c3", "along": 0.75},
    "features": ["F1"], "drawing": {"arrows": [{"tip": [20, 30, 0], …}], …}, …}]
```

- **The click becomes the place along the curve.** `add_annotation`'s and `edit_annotation`'s `at` (in the sketch's component's coordinates, as a body pick's) is turned into the `along` of the curve's point nearest it and not kept as `at` (an `at` with a sketch pick in a file is refused: *a note on a sketch's curve keeps its place along the curve, not a point*). An edit with `at` alone moves the arrow along the same curve; with a new `a`, onto another one. The preview (`"preview": true`) does the same.
- **Where the sketch solves it.** The arrow is worked out every time from the sketch as its last evaluation solved it, placed by its occurrence: it stays on the curve as the sketch's dimensions, their parameters and its drags change it. The `annotations` query's cache key holds the solved curve, so the note is laid out again when it changes.
- **Only a note's own pick.** A dimension, a datum label, a feature control frame, a hole callout and a material or process note on sketch geometry, a sketch pick as `b` or as a plane's pick are refused: *only a note points at a sketch's curve or point*. A sketch pick names one curve or point and nothing of a body or a datum (*a sketch pick is a sketch with one curve (c<n>) or point (p<n>), without a body or a datum*); a point has no `along` (*a sketch's point has no place along it*); `along` is from 0 to 1. A curve or point the sketch does not have is refused when added (*the sketch has no such curve for the note to point at*).
- **Nothing in the sketch.** Adding, editing and deleting the note change no sketch: no constraint, no dimension, no curve, no profile.
- **Shown with its sketch.** `features` holds the sketch; the entry has `geometry_hidden: true` while the sketch is not shown (its light bulb, or hidden by default while a feature uses it), its own `visible` kept.
- **Rolled back and broken.** With the timeline marker before the sketch the note is `rolled_back`, no warning. Its curve or point deleted by an edit of the sketch, the model marks the pick `gone` in that edit, and the note is broken (*the sketch's curve the note points at was deleted*) for good, also when a later curve takes the deleted one's id; undoing the deletion brings the pick back. A file read keeps `gone` as written.

The application: app/COMMANDS.md.
