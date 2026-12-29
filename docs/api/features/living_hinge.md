# `living_hinge`

Rows of staggered slits cut through a flat plate inside the closed profiles of a sketch, so that the plate bends there.

A feature definition of type `living_hinge` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Living Hinge](../topics/living-hinge.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "living_hinge", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "slit_length": "20 mm", "gap": "3 mm", "pitch": "1.5 mm", "slit_width": "0.2 mm",
 "through_all": true, "angle": "90 deg"}
{"type": "living_hinge", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "slit_length": 20, "gap": 3, "pitch": 2, "slit_width": 0.8, "depth": 2, "direction": "symmetric",
 "anchor": {"sketch": "F2", "point": "p9"}, "edge_slits": "shorten", "margin": 1, "targets": ["F1.b0"]}
```

## In the reference

```json
{"type": "living_hinge", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "slit_length": "20 mm", "gap": "3 mm", "pitch": "1.5 mm", "slit_width": "0.2 mm",
 "through_all": true, "angle": "90 deg"}
{"type": "living_hinge", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "slit_length": 20, "gap": 3, "pitch": 2, "slit_width": 0.8, "depth": 2, "direction": "symmetric",
 "anchor": {"sketch": "F2", "point": "p9"}, "edge_slits": "shorten", "margin": 1, "targets": ["F1.b0"]}
```

Rows of staggered slits cut through a flat plate inside the closed profiles of a sketch, so that the plate bends there. The slits are in the body, which stays flat: a part to print, or to cut as it is. A [kerf bend](../topics/sheet-process-profiles.md#kerf-bends-living-hinges) bends a laser sheet's plate instead and has its slits in the Flat Pattern only, and Kerf Cuts (manufacturing.md) cuts grooves part of the way into a board. The application's command is Living Hinge in Solid › Modify, after Bend Again (app/command-notes/living-hinge.md).

| Field |  |
|---|---|
| `profiles` | The area: regions of one planar sketch, read as [Cell Grid](../topics/cell-grid.md)'s field: a loop inside a profile is kept clear, profiles side by side are one area. |
| `slit_length`, `slit_width` | A slit from tip to tip, and its width, > 0; its ends are round. |
| `gap` | The material between two slits of a row, > 0. |
| `pitch` | Between the centre lines of two rows, more than `slit_width`. |
| `through_all`, `depth` | Through every target, both ways from the sketch, or a depth > 0. |
| `direction` | Which way a depth goes: `negative` (default, into the face a sketch lies on), `positive` (along the sketch's normal) or `symmetric` (the depth to each side). |
| `angle` | The slits' direction from the sketch's x axis; default 0. The plate bends about lines along the slits. (The panel gives the direction of the area's longer side.) |
| `anchor` | A point (as Cell Grid's `anchor`) a slit's middle sits on, projected onto the sketch's plane; none: the slits are centred on the area. |
| `edge_slits` | What happens at the plate's own edge, below: `run_out` (default), `shorten`, `whole`. |
| `margin` | The least material between a slit and the area's edges, the loops kept clear and the plate's edge where no slit runs out, mm, from 0 (default). |
| `targets` | The bodies cut; none: every body the slits reach. A target they do not reach is a warning. |

- **The lattice.** Rows lie `pitch` apart, as many as fit across the area with half a slit's width and the margin at either side, `floor((V - slit_width - 2 margin) / pitch) + 1` over an area `V` wide, centred on it. Along a row the slits' middles lie `slit_length + gap` apart, and each row is shifted half of that from its neighbours.
- **The edges.** An edge of the area inside the plate and a loop kept clear end a slit half its width and the margin before them. At the plate's own edge, of two neighbouring rows the one whose slit's middle is nearer the edge runs out through it (`run_out`), and the other keeps `min(gap / 2, pitch - slit_width)`, or the margin where that is more, so that no strip hangs by one end. `shorten` runs no slit out and `whole` keeps the slits that need no change only; both leave a solid border along the edge, which keeps the plate from bending: a warning. A piece shorter than the gap is left out. No slit runs out through an edge at a flat slant to it.
- **The plate's edge** is its outline halfway between its two flat faces parallel to the sketch; of a body of several levels, or of several bodies, the outline of all of them together.
- **One operation.** The slits are swept as one tool and cut once. The bodies keep their ids; the input shapes are not changed. The plate has to stay as many pieces as it was: a hinge that would cut one off is refused.
- **Names.** A slit's faces are named by its row and its place along it, counted from the area's middle (or the anchor), as `cell_grid`'s cells are, so that a longer or wider area keeps the names of the slits it had.
- **What it says.** The remarks (`remarks` of the preview, the `timeline` and the `feature` query): `95 slits (rows: 27, whole: 41, shortened: 26, run out: 28)` (`1 slit (rows: 1, …)` for one), and where the slits go through a plate of one thickness `t`, `the slits close at an inside radius of 9.75 mm and an angle of 206.3°`: the radius `t pitch / (2 slit_width) - t / 2` at which the two sides of a slit meet, and the angle `2 rows slit_width / t` they all close at. That is the slits' geometry, not what the material takes.
- **The most slits** in one feature is 1000, as Cell Grid's cells (`MAX_SLITS`); more are refused with their number before anything is cut.
- **Sheet metal.** In a sheet metal part the slits are an ordinary cut's openings: they are in its Flat Pattern. Slits that a Flat Pattern cannot hold (a depth that does not go through) are refused with the reason.
- **Refused in words**: a slit length, width or gap of 0 or less, a pitch not over the slit width, a slit not longer than wide, a negative margin, an area with no room for one slit, a sketch on a curved face, a body without flat faces parallel to the sketch. Slits not longer than the gap are a warning: the rows do not overlap and the plate hardly bends.

**On a cut sheet** a slit no wider than the sheet's `kerf` is cut in one pass: [Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets).

The `.solidcraft` import maps the file's `living_hinge` to it (solidcraft.md).
