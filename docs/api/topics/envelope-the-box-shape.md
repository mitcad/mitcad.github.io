# Envelope: the Box shape

GitHub mitcad/. An `envelope` with `shape` `box` makes the smallest box holding its source instead of the wrapped skin; the source (`occurrence`, `bodies`) is the same:

```json
{"type": "envelope", "shape": "box", "offset": 5}
{"type": "envelope", "shape": "box", "bodies": ["F2.b0"], "orientation": "F7",
 "offset": 5, "offset_z_min": 0, "round": 10}
```

- **`shape`**: `wrap` (the default, left out when written: saved designs read and write as before) or `box`.
- **The box** holds the source's bodies, each where its occurrences put it: the tight box of their trimmed faces, not a tessellation's or a loose one. Square to the feature's component's axes, or with **`orientation`** (a reference to a plane: an origin plane, a construction plane or coordinate system, a planar face or a fixed plane) to that plane's frame: its x and y axes and its normal. A body whose placement into that frame turns it is boxed as a turned copy (the bodies are only read), so a turned body still gets its tight box.
- **`offset`** (mm, default 0; negative: inside the source) on every side; **`offset_x_min`**, `offset_x_max`, `offset_y_min`, `offset_y_max`, `offset_z_min`, `offset_z_max` (mm, in the box's frame) each override it on its side. Together the negative offsets must leave something across each axis: less than the source's size there.
- **`round`** (mm, default 0: off): each size rounded up to a multiple of it, grown evenly on both sides (a size already a multiple, within rounding of its value, stays).
- All of them are values like other features' lengths: expressions, a parameter each, edited with `set_parameter`.
- **Result:** one solid body `<feature>.b0`, named after the feature as a wrapped envelope is, with its source's appearance; a box primitive whose faces are named by side: `<feature>:bottom` at the frame's lowest z, `top` at its highest, `side0` at the lowest y, `side1` at the highest x, `side2` at the highest y, `side3` at the lowest x. The feature's information (`infos`) tells its sizes along the frame's x, y and z (`box 116.603 × 94.641 × 70 mm`). Built again on every recompute, so it follows the source's edits.
- **Refused:** `detail` with `box` (`a detail size is for the Wrap shape; a box holds the source whole and has none`); `orientation`, an offset or `round` with `wrap`; an orientation that is not a plane; a negative or infinite rounding, an infinite offset. **Fails:** no bodies to hold, negative offsets that leave no box (`the negative offsets leave no box: …`).
- Left out (for the approver): the smallest box at any angle (not square to a given frame), rounding the box's position, a cylinder shape.
