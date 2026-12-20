# `measurements`

Lists the measurements kept in the design with their definitions and their values measured at the timeline marker.

A query of [Measurement objects](../topics/measurement-objects.md). Asked as `{"query": "measurements", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "measurements"
}
```

## Refusals and errors

- **Kept.** `add_measurement` measures the picks first and refuses those that are not there (`the measurement's picks: …`) and a kind they do not have (`the picks have no offset; they have distance, angle`).
- `set_measurement_kind` refuses a kind the picks do not have now.
- The picks are placed and refused as the `measure` query's ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)).

## In the reference

Measurements kept in the design are [Annotations](../topics/annotations.md), and these commands are their short forms: the application's Annotations window. Each has a `name` (`Distance1`, `Angle1`, …), a `color` (`#rrggbb`, or `auto`: [Annotations' look](../topics/annotations-look-text-height-auto-colour-and-placement.md)), a light bulb (`visible`), the `kind` of value it shows and one or two picks `a` and `b`, given as the `measure` query's selections as fields (`{"body", "face" | "edge" | "vertex", "occurrence"}` or `{"datum", "occurrence"}`). The picks refer to geometry by topological names, so a measurement follows the model: it is measured at the timeline marker whenever it is asked for, as the `measure` query measures its picks (in the design's coordinates, [Measure in the design](../topics/measure.md#measure-in-the-design), [Measure with axes](../topics/measure.md#measure-with-axes)).

| Command | Fields | Result |
|---|---|---|
| `add_measurement` | `a`, `b` (optional), `kind` (optional), `name` (the next free `<Kind><n>` when left out), `color` (`auto` when left out) | `name`, `kind`; undo step `Add Distance1` |
| `rename_measurement` | `name`, `new_name` | undo step `Rename Distance1` |
| `set_measurement_color` | `name`, `color` (`#rrggbb` or `auto`, any case; stored in lower case) | undo step `Colour of Distance1` unless nothing changes |
| `set_measurement_visible` | `name`, `visible` | undo step `Show Distance1` / `Hide Distance1` unless nothing changes |
| `set_measurement_kind` | `name`, `kind` | undo step `Kind of Distance1` unless nothing changes |
| `delete_measurement` | `name` | undo step `Delete Distance1` |

The kinds (`kind`) and the picks they take:

| `kind` | Picks | Value | Default name |
|---|---|---|---|
| `distance` | two | the closest distance (`between.distance`), mm | `Distance<n>` |
| `angle` | two, each with a normal, a direction or an axis | `between.angle`, radians | `Angle<n>` |
| `offset` | two parallel planes (planar faces, datum planes) | `between.offset`, mm | `Offset<n>` |
| `axis_distance` | two, one with an axis at least | `between.axis_distance`, mm | `AxisDistance<n>` |
| `center_distance` | two circles or arcs | `between.center_distance`, mm | `CenterDistance<n>` |
| `radius` | one with a circle (a round edge or face) | the circle's radius, mm | `Radius<n>` |
| `diameter` | one with a circle | twice the radius, mm | `Diameter<n>` |

- **Kept.** `add_measurement` measures the picks first and refuses those that are not there (`the measurement's picks: …`) and a kind they do not have (`the picks have no offset; they have distance, angle`). Without a `kind` it takes the first the picks have of: a circle's `diameter` (an arc's `radius`); of two picks `offset`, then `axis_distance`, then `center_distance`, then `distance` (each when longer than 1e-6 mm), then `angle` (two picks that touch), else `distance`. One pick without a circle has nothing to keep. Names are the measurements' own (an analysis or a body may have the same). `set_measurement_kind` refuses a kind the picks do not have now. The picks are placed and refused as the `measure` query's ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)).
- **Nothing recomputed.** The commands are undo steps that change no geometry and recompute nothing. The measurements are saved in the design file (`"measurements": [{"name", "kind", "color", "visible" (only when false), "a", "b"}]`, left out when there are none; as `"annotations"` once one has a field of the annotations; their values are not stored), the comparison of versions lists them by name, and Move to another parent rewrites their picks' occurrence paths.

The `measurements` query (the same as `annotations`) lists them in the order added: the file form (`name`, `kind`, `color`, `visible`, `a`, `b`, and the annotations' fields) and, measured at the marker:

- `values`: every value the picks have now, by kind (`{"distance": 40, "angle": 0, "offset": 40}`);
- `value`: the one of its own `kind`;
- where its dimension is drawn, in the design's coordinates: `points` (`[p, q]`: a length's two ends — the closest points, for `offset` the closest point on `a` and its foot on `b`'s plane along the normal, for `axis_distance` the `axis_points`, for `center_distance` the two centres; a `radius` from the centre to a point of the circle, a `diameter` across it) with, for a circle, `center`, `axis` (its unit normal) and `radius`; for an `angle` `arc`: `{"center", "from", "to"}`, the corner and the unit rays that bound the sector measured (the angle between them is the value): where two lines come closest, where two planes meet nearest the closest points (the rays in the planes, square to where they meet), where a line meets a plane (the line and its shadow in the plane); parallel picks have the middle of the closest points and no sector;
- or `error` instead of `value` and the geometry: `a pick is not there: <why>` (a body or a face that is gone, rolled back or no longer named so) or `the picks have no <kind> now`. Such a measurement is broken: it stays in the design and is measured again when its picks come back (an undo, the marker rolled forward). A broken one is a warning about it (`level` `warning` and its `notices`), unless its picks (its plane's pick, a frame's dimension's picks) name a feature after the timeline marker (a sketch edited rolls the timeline back to it): then it is `"rolled_back": true`, with its `error` and without `level` or `notices`, rolled back as those features are (a body's maker, the features of a face's, an edge's or a vertex's name, a datum feature). With the marker at the end a pick that is gone is broken.

When the values are worked out:

- **Hidden ones only when asked.** A hidden one (`"visible": false`) is not drawn, so it is not measured: it is listed in its file form with `"measured": false` and without `values`, `value`, the geometry, `label` (a leader's `label` stays) and `deviations`; `error` only when a pick's body or datum is not there at the marker (known without measuring). `{"query": "annotations", "measure_hidden": true}` (or `measurements`) measures them too, answering every one as shown ones are answered; the application asks so for its Annotations window and the editor of one.
- **Measured again only when changed.** The model keeps what each pair of picks gave, keyed by the picks as named, each picked body's shape version (the recompute's, which changes whenever the shape does: the `bodies` query's `version`), its component and placement, and each picked datum as placed. A command that changes none of these — a rename, a colour, a light bulb, a change to other bodies, an annotation hidden or shown — answers from what was kept; an undo back to a shape measured before as well. Failures are measured again each time. The last 256 kept are held, in memory only, or twice as many as there are annotations when that is more, so that every annotation's picks and plane's pick stay kept.
- Two planar faces in parallel planes are measured as the `measure` query measures them (a few points of each whose foot lies in the other face, else the general distance).

The application (*Measurement objects*, *Annotations*) keeps a measurement from the Measure panel, lists them in its Annotations window, draws the shown ones in the view and in its snapshots.

## Also described in

- [Queries](../topics/queries.md)
- [Annotations](../topics/annotations.md)
- [Annotations › `annotations`](../topics/annotations.md#annotations-1)
