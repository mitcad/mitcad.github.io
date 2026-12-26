# One sketch per DXF layer

`sketch.import_dxf_layers` (Insert DXF's **One sketch per layer**) brings the chosen layers of a DXF drawing into new sketches, one sketch per layer, each named as its layer, in one command:

```json
{"cmd": "sketch.import_dxf_layers", "plane": "xy", "path": "/drawings/plate.dxf",
 "at": [10, 10], "layers": ["Outline", "Notes"]}
```

| Field | Meaning |
|---|---|
| `plane`, `occurrence`, `context` | the plane of every new sketch, as `sketch.create`'s: an origin plane, a construction plane, a planar face (`{"face", "body"}`), and where it was picked |
| `path` | the `.dxf` file |
| `unit` | the unit of a drawing that names none: `mm` (default), `cm`, `m`, `in`, `ft`; a drawing's own unit wins |
| `at` | where the drawing's origin goes, in sketch coordinates, the same for every sketch (default [0, 0]); the application works it out once from the box of all the checked layers (Lower left corner, Center) |
| `layers` | the layers, one sketch each, in this order (required; a layer named twice makes one sketch). The reader's layer `0` is the layer of an entity whose file names none |

- The file is read and converted to millimetres once and split by layer in one pass before any geometry goes in. Each layer's entities are inserted as `sketch.import_dxf` inserts a drawing, on their own: no end of one layer is joined to an end of another.
- A sketch is named as its layer; two sketches, or a sketch and an older feature, may share the name. A blank layer name gets the ordinary generated name (`Sketch3`). Address the sketches by the `uid`s the answer gives, not by name.
- One undo step `Insert plate.dxf` for all of them; Redo brings them all back. Nothing is made when the list is empty, when the drawing has nothing on a listed layer, or when a layer cannot be inserted, also one whose entities are all left out (nothing a sketch can take): the refusal names the layer, and every sketch made for the file before it goes again. The design, Undo and Redo are then as before the command, also when a cancel stopped it.
- The answer: `sketches`, one per layer in the order of `layers`, each `{"uid", "name", "layer", "curves", "points", "text_count", "region_count", "warnings"}` (`warnings` the entities left out of that layer), and the totals `curves`, `points`, `text_count` and `warnings` (the reader's warnings and every layer's).
- A file IO command: refused to external clients, as `sketch.import_dxf`. `sketch.import_dxf` stays as it was: one sketch, all the layers or the ones listed.
