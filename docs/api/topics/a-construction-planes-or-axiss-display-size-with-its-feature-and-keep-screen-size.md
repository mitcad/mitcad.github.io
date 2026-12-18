# A construction plane's or axis's display size with its feature, and Keep Screen Size

The display size of a construction plane or axis (Display size of construction planes and axes) can be given with the feature, in the same undo step, and a plane or axis can be drawn at a size on the screen instead of in millimetres.

| Command | Fields | Result |
|---|---|---|
| `add_feature` | also `display_size` (mm; a `construction_plane` or `construction_axis` only, greater than 0 and at most 1 000 000; left out or null: none) | the feature and its display size in one undo step (the add's label) |
| `edit_feature` | also `display_size` (mm, as above; null clears it; left out keeps it as it is) | the edit and the size in one undo step (the edit's label; `Resize Plane1` when the definition stays as it was) |
| `set_datum_screen_size` | `uid` (a construction plane or axis), `on` (true: drawn at a size on the screen; false: in millimetres) | undo step `Keep Screen Size Plane1` / `Model Size Plane1` unless nothing changes; nothing recomputed |

- A `display_size` on another feature type is refused before anything is added (`only construction planes and axes have a display size`), so is one out of range (`the display size of the plane must be greater than 0 and at most 1000000 mm, got 0`); an edit refuses them before it changes the feature.
- A preview (`preview` of `add_feature` or `edit_feature`) takes the same `display_size`: its `datum` `drawn` is at that size (`source` `display_size`); null draws it fitted, left out an edited feature's own size.
- The `feature` query lists a construction plane's or axis's `display_size` (left out when none) and `"screen_size": true` (left out when off): an edit panel reads them while the timeline is rolled back. The `datums` and `datum` queries list `"screen_size": true` too.
- `set_datum_screen_size` changes only the drawing: the datum, what sketches and features use, and its `display_size` (the size it is drawn at when the switch goes off again) stay as they are; the `drawn` extent is still the size in millimetres. It starts off for every feature. The design file keeps it on the feature (`"screen_size": true`, left out when off; another value is refused, one on another feature type reads without it), a copy of the feature keeps it, deleting the feature forgets it, a design comparison lists it as a `screen_size` change and an exported script sets it with `set_datum_screen_size`.
- How the application draws it: app/COMMANDS.md, "Display Size and Keep Screen Size of construction planes and axes".
