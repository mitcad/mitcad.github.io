# Datum queries: datums and datum

| Query | Fields | Result |
|---|---|---|
| `datums` | `origin` (also the origin datums) | per datum: `uid`, `name`, `type` and its geometry; `display_size` and `display_offset` where set; `"screen_size": true` where Keep Screen Size is on; `folder` where it is in [a folder of the Construction folder](../topics/folders-of-sketches-and-construction.md); a construction plane's or axis's `drawn` (below) |
| `datum` | `uid` (`F3`, or an origin datum by id or name in any case: `"xy"`, `"XY"`, `"xz"`, `"yz"`, `"x"`, `"y"`, `"z"`, `"origin"`) | `type` `plane`: `origin`, `normal`, `x_axis`, `y_axis`; `axis`: `origin`, `direction`; `point`: `point`; `display_size`, `display_offset`, `screen_size` and `drawn` as `datums` gives them |

A coordinate system's or a joint origin's datum is a plane with its frame. Where a feature wants a line or a point, a joint origin also gives its z axis through its origin, and its origin; a coordinate system does not. `display_size` is set by `set_datum_display_size` ([Display size of planes and axes](../topics/visibility-and-display.md#display-size-of-planes-and-axes)) or with the feature, `screen_size` by `set_datum_screen_size` ([Display size and Keep Screen Size](../topics/feature-definitions.md#display-size-and-keep-screen-size)).

**Where a construction plane or axis is drawn (`drawn`).** Without a `display_size` a construction plane or axis is drawn at the size and shape of what it is made from, worked out with the feature, so it follows the model. The `datums` and `datum` queries (and a construction feature's preview, under `datum`) give it as `drawn`:

| Field | Meaning |
|---|---|
| `source` | `fitted` (what it is made from), `display_size` (its resize handles' size) or `default` (nothing to measure) |
| `rect` | a plane's: `center`, `x_axis`, `y_axis` (unit, in the plane), `width`, `height` (mm, the margin included) |
| `segment`, `length` | an axis's: `start`, `end` (along its direction), and the distance between them |
| `size` | with `display_size` and `default`: the square's side, a rectangle's `[width, height]` or the line's length |

- A plane through edges or points (and one on a face without an outline, and `perpendicular_at_point`, edge-on to its face): a square over where it cuts the boxes of the bodies its references are on, else over the referenced geometry.
- A plane made through a point (`three_points`, `edge_and_point`, `normal_to_line`, `normal_at_point`, `offset_through_point`, `tangent_at_point`, `perpendicular_at_point`) is drawn at the size above (or the default one), centred on its point as seen along its normal, the first one of three.
- An axis: along its edge's, faces', planes' or points' extent, else where it passes through their bodies' boxes.
- The margin all round: 5 % of the larger side, at least 3 mm. Nothing to measure (a `fixed` or `flange_wall` plane, an offset of an origin plane, a `fixed` axis): `default`, 100 mm about the datum's origin.
- A `display_size` draws a square of that side or a rectangle of that width and height (a line of that length) about the middle of the fitted extent (about the origin, or the point it is made through, without one); null brings the fitted extent back. Origin datums, points, joint origins and coordinate systems have no `drawn`.
- A plane's `display_offset` moves the `rect` from there and is in its `center`; `source` still says what sets the size.
- With Keep Screen Size on, `drawn` is still the size in millimetres.

`analysis_shape` with `{"shape": "datum", "uid": "F3", "size": 100}` gives a datum's shape for display: a square face, an edge or a vertex ([Section Analysis](../topics/section-analysis.md) lists the other shapes).
