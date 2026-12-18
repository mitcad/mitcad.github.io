# `split_for_bed`

A `split_for_bed` feature cuts a body larger than the printer's bed into pieces with connectors (`connector`: `pins`, `dovetail` or `none`).

A feature definition of type `split_for_bed` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Split for the print bed: split_for_bed](../topics/split-for-the-print-bed-split_for_bed.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "connector": "pins",
    "plane": "F4",
    "points": [
      {
        "point": "p1",
        "sketch": "F5"
      }
    ],
    "type": "split_for_bed"
  }
}
```

## In the reference

A `split_for_bed` feature cuts a body larger than the printer's bed into pieces with connectors (`connector`: `pins`, `dovetail` or `none`). Its fields, defaults, cuts and messages are in split-for-bed.md.

```json
{"type": "split_for_bed", "body": "F2.b0", "plane": "F4", "points": [{"sketch": "F5", "point": "p1"}], "connector": "pins"}
```

- **At a plane.** With `plane` (a plane reference) it cuts the body once at that plane, also when the body fits the bed, and puts a connector of `connector` at each of `points` (point references, projected onto the plane); `flip` turns the connectors' direction, the plane's normal, round. A point without material around its connector is left out with a warning that marks it (a `point` place), never moved. Fields, defaults and messages: split-for-bed.md, By Plane.
- **The body's print orientation.** The split lays the body on the bed by its [print orientation](../topics/a-bodys-print-orientation.md) before it works out the cuts (the automatic ones and a cut at a `plane`), the bed's height and the connectors, and turns the pieces back into the body's place. A body without one splits as it lies in the design (−Z down). Each piece and pin without an orientation of its own takes the body's as a direction (a face by its outward normal in the body before the split), so the plates and the 3D print export lay them so; the `bodies` query lists it, and one set on a piece replaces it. Setting or clearing the body's orientation splits again.
