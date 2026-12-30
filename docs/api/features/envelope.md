# `envelope`

A new body that stands for bodies: a light outer skin wrapped round them (`shape` `wrap`, the default) or the smallest box that holds them (`shape` `box`).

A feature definition of type `envelope` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › envelope](../topics/feature-definitions.md#envelope).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `shape` |  |  |  | no | `wrap` (default, left out when written) or `box` ([Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)). |
| `occurrence` |  |  |  |  | an occurrence path from the feature's component (`"O1/O4"`; left out: the feature's own component): the component whose bodies it holds, with the bodies of the occurrences placed in it (and in… |
| `bodies` |  |  |  |  | only these bodies of that component (each listed once). |
| `geometry` |  |  |  |  | (`box` only): faces, edges, vertices, sketch curves and points of that component, alone or with `bodies` ([Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)). |
| `detail` | value | mm |  |  | (`wrap` only; mm, more than 0; left out: 1 % of the diagonal of the source's box, at least 5 mm): gaps, holes and features narrower than it are closed over; openings wider than it stay open; enclosed cavities fill. |
| `orientation`, `offset`, `offset_x_min`, `offset_x_max`, `offset_y_min`, `offset_y_max`, `offset_z_min`, `offset_z_max`, `round` |  |  |  |  | `box` only ([Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "envelope", "occurrence": "O1", "detail": 20}
{"type": "envelope", "bodies": ["F2.b0", "F4.b0"]}
{"type": "envelope"}
{"type": "envelope", "shape": "box", "offset": 5}
{"type": "envelope", "shape": "box", "bodies": ["F2.b0"], "orientation": "F7",
 "offset": 5, "offset_z_min": 0, "round": 10}
{"type": "envelope", "shape": "box", "offset": 5, "geometry": [
  {"body": "F1.b0", "face": "F2:fillet(E{F1:side0|F1:side1})"},
  {"body": "F1.b0", "vertex": "V{F1:side0|F1:side3|F1:top}"},
  {"sketch": "F3", "curves": ["c1"]}, {"sketch": "F3", "point": "p2"}, "F4"]}
```

## In the reference

A new body that stands for bodies: a light outer skin wrapped round them (`shape` `wrap`, the default) or the smallest box that holds them (`shape` `box`). With `add_feature` and `edit_feature`, preview, Undo and persistence as any feature.

```json
{"type": "envelope", "occurrence": "O1", "detail": 20}
{"type": "envelope", "bodies": ["F2.b0", "F4.b0"]}
{"type": "envelope"}
{"type": "envelope", "shape": "box", "offset": 5}
{"type": "envelope", "shape": "box", "bodies": ["F2.b0"], "orientation": "F7",
 "offset": 5, "offset_z_min": 0, "round": 10}
{"type": "envelope", "shape": "box", "offset": 5, "geometry": [
  {"body": "F1.b0", "face": "F2:fillet(E{F1:side0|F1:side1})"},
  {"body": "F1.b0", "vertex": "V{F1:side0|F1:side3|F1:top}"},
  {"sketch": "F3", "curves": ["c1"]}, {"sketch": "F3", "point": "p2"}, "F4"]}
```

- `shape`: `wrap` (default, left out when written) or `box` ([Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)).
- `occurrence`: an occurrence path from the feature's component (`"O1/O4"`; left out: the feature's own component): the component whose bodies it holds, with the bodies of the occurrences placed in it (and in those), each where its occurrences put it, at the feature's point of the timeline; a linked component's too. Hidden bodies and occurrences count: the source is what the timeline holds.
- `bodies`: only these bodies of that component (each listed once).
- `geometry` (`box` only): faces, edges, vertices, sketch curves and points of that component, alone or with `bodies` ([Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)).
- `detail` (`wrap` only; mm, more than 0; left out: 1 % of the diagonal of the source's box, at least 5 mm): gaps, holes and features narrower than it are closed over; openings wider than it stay open; enclosed cavities fill.
- `orientation`, `offset`, `offset_x_min`, `offset_x_max`, `offset_y_min`, `offset_y_max`, `offset_z_min`, `offset_z_max`, `round`: `box` only ([Envelope's box shape](../topics/feature-definitions.md#envelopes-box-shape)).

The wrapped body is `<feature>.b0`, a solid of each piece further apart than the detail size, its faces `<feature>:import(<n>)`, square to the component's axes and outside the source by at most about half the detail size. Its faces come from a grid of cells half the detail size: the cells the source's surface passes through, closed over gaps narrower than a cell and filled inside, taken in runs of flat faces.

- **The new body** is named after the feature (`Envelope1`) unless that name is taken, takes the appearance of the first source body that has one when the feature is added (the listed bodies in order, else the component's own bodies before its occurrences'; a copy's appearance is found through its source), and is marked `"envelope": true` in the `bodies` query. The feature's information (`infos`) tells the detail size, the faces and the grid (`detail size 20 mm: 10 faces wrapped on 27 × 27 × 27 cells of 10 mm`).
- **Follows its source**: built again on every recompute from the bodies and placements it reads; the bodies are only read.
- **Refused:** a body listed twice, a detail size of 0 or less. **Fails:** no bodies to wrap (`there are no bodies to wrap`), an occurrence path that does not exist, a detail size so small for the source that the grid would have more than 16 777 216 cells (the message names the smallest size that fits) or the surface more than 500 000 triangles.
- **Copies, moves and reparenting:** the `occurrence` path follows as other occurrence links do. Paste New of a component maps it to the copy's occurrences; Move to… of an occurrence rewrites it relative to the feature's component and is refused when the occurrence would leave that component (`Envelope1: Machine:1 would no longer be in the component it reads it in`); Move Features into a Component points an envelope of listed bodies or geometry that went at the new occurrence.
- Scripts (`mitcad-cli run`) can expect `"max_triangles"` of a body: the most triangles its mesh at 0.1 mm may have.

The application's command is Envelope in the SOLID tab's CREATE menu (`solid.envelope`, app/COMMANDS.md, "Envelope").

#### Envelope's box shape

With `shape` `box` the envelope is the smallest box holding its source (the same `occurrence` and `bodies`) instead of the wrapped skin.

- **The box** holds the source's bodies, each where its occurrences put it: the tight box of their trimmed faces, not a tessellation's or a loose one. Square to the feature's component's axes, or with **`orientation`** (a plane: an origin plane, a construction plane or coordinate system, a planar face or a fixed plane) to that plane's frame: its x and y axes and its normal. A body whose placement into that frame turns it is boxed as a turned copy, so a turned body still gets its tight box.
- **`geometry`**: what the box holds beside the listed `bodies`, or alone (then no body is held whole). A list of a body's faces, edges and vertices (`{"body", "face"}`, `{"body", "edge"}`, `{"body", "vertex"}`), a sketch's curves (`{"sketch", "curves"}`, a 3D sketch's and construction curves too) and points (`{"sketch", "point"}`), construction points (a feature's uid), `"origin"` and fixed points (`{"point": [x, y, z]}`), all of the component `occurrence` leads to and in its coordinates. A face counts by its trimmed part and an edge or a curve by its exact extent, in the box's frame; every piece of a face or an edge that a later feature split counts. The picks are followed on every recompute.
- **A flat source** has no size across an axis of the frame: a planar face square to it, a straight edge along another axis, a single point. That side needs an offset; one point with `offset` 5 gives a 10 mm cube.
- **`offset`** (mm, default 0; negative: inside the source) on every side; `offset_x_min`, `offset_x_max`, `offset_y_min`, `offset_y_max`, `offset_z_min`, `offset_z_max` (mm, in the box's frame) each override it on its side. Together the negative offsets must leave something across each axis: less than the source's size there.
- **`round`** (mm, default 0: off): each size rounded up to a multiple of it, grown evenly on both sides (a size already a multiple, within rounding of its value, stays).
- All of them are values like other features' lengths: expressions, a parameter each, edited with `set_parameter`.
- **Result:** one solid body `<feature>.b0`, named after the feature as a wrapped envelope is, with its source's appearance; a box whose faces are named by side: `<feature>:bottom` at the frame's lowest z, `top` at its highest, `side0` at the lowest y, `side1` at the highest x, `side2` at the highest y, `side3` at the lowest x. The feature's information (`infos`) tells its sizes along the frame's x, y and z (`box 116.603 × 94.641 × 70 mm`). Built again on every recompute, so it follows the source's edits.
- **Refused:** `detail` with `box` (`a detail size is for the Wrap shape; a box holds the source whole and has none`); `orientation`, an offset or `round` with `wrap`; `geometry` with `wrap` (`faces, edges and points are for the Box shape; a wrapped envelope takes a component or bodies`); a pick listed twice, of another component than the source's, or that is none of the kinds above (a plane, an axis, a body); an orientation that is not a plane; a negative or infinite rounding, an infinite offset. **Fails:** no bodies to hold; a flat source without an offset there (`the source is flat across Z: give that side an offset`); a pick that is gone (`… picked as the source is gone: pick it again`); negative offsets that leave no box (`the negative offsets leave no box: …`).
- The box is square to the component's axes or to the orientation's frame only; it is not turned to fit the source more tightly, its position is not rounded, and there is no cylinder shape.
