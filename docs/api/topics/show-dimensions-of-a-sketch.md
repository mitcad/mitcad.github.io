# Show Dimensions of a sketch

| Command | Fields | Result |
|---|---|---|
| `set_sketch_dimensions_shown` | `sketch` (a planar sketch, `F3`), `shown` | undo step `Show Dimensions of Sketch1` / `Hide Dimensions of Sketch1` unless nothing changes; nothing recomputed; a feature that is not there, or one that is not a planar sketch (a 3D sketch, a plane), is refused |

```json
{"cmd": "set_sketch_dimensions_shown", "sketch": "F1", "shown": true}
```

- The sketch row's **Show Dimensions**: the application draws the sketch's dimensions in the view while the sketch is shown and not edited. Display state as View › Show's ("View › Show of the whole design" in app-and-agents.md): the sketch's definition and light bulb stay as they are. Kept in the design file as `"display": {"sketch_dimensions": ["F1", "F4"]}` (left out while none has it), per user in a project, an undo step that the project's versions leave out. A design without the entry opens with none. The application allows it in read-only documents.
- The `document` query's `display` has `"sketch_dimensions": ["F1"]`, the planar sketches in the design that have it on, in uid order (left out while there are none; a deleted sketch is left out, and back with its undo).
