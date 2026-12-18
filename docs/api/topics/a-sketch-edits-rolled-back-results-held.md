# A sketch edit's rolled-back results held

`set_marker` takes `hold_results` (default false): the results of the features before the move stay held while the marker is before where it was, and are released once a recompute brings the marker back there or past it (a `set_marker`, or the undo of the marker's move), with the memory cache trimmed to its budget at once. Held results are not dropped for the budget (nor by `clear_cache`), so the move back takes every feature nothing changed for from them: nothing is evaluated after an unchanged edit, whatever the budget, and the bodies keep their display meshes. A move forward or to where the marker is holds nothing; a failed or cancelled move keeps what was held before; Recompute All releases them. The answer is that of any `set_marker` (`recomputed`: the number of features evaluated, 0 for the move back after an unchanged edit; `error`); the undo step is the same "Move Timeline Marker". Edit Sketch (2D and 3D sketches, also a sketch of a component's occurrence) sends it when it rolls the timeline back; a marker moved by hand holds nothing, so the budget works as before outside a sketch edit.

```json
{"cmd": "set_marker", "position": 1, "hold_results": true}
→ {"recomputed": 0, "error": null, …}
{"cmd": "set_marker", "position": 4}
→ {"recomputed": 0, "error": null, …}
```
