# `add_measurement`

Keeps a measurement (a dimension annotation) of one or two picks, measured at the timeline marker whenever asked.

A command of [Measurement objects](../topics/measurement-objects.md). Run as `{"cmd": "add_measurement", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | object |  |  | yes | The first pick: a body ("F2.b0") with an optional face, edge or vertex by its name, or a datum ("F5", "xy"), or, for a note's first pick only, a sketch ("F3", planar or 3D) with one curve ("c4") or point ("p2") of it, construction geometry too, with the occurrence that places it ("O1/O4"; left out in the root) |
| `b` | object |  |  | no | The second pick: a body ("F2.b0") with an optional face, edge or vertex by its name, or a datum ("F5", "xy"), or, for a note's first pick only, a sketch ("F3", planar or 3D) with one curve ("c4") or point ("p2") of it, construction geometry too, with the occurrence that places it ("O1/O4"; left out in the root) |
| `color` | string |  |  | no | #rrggbb, or auto (the automatic colour) |
| `kind` | one of `distance`, `angle`, `offset`, `axis_distance`, `center_distance`, `radius`, `diameter` |  |  | no | What it measures; left out: what the picks give first |
| `name` | string |  |  | no | Its name; default the next free <Kind><n> (Distance1) |

## Example

```json
{
  "a": {
    "datum": "xy"
  },
  "b": {
    "datum": "yz"
  },
  "cmd": "add_measurement",
  "kind": "angle"
}
```

```json
{
  "a": {
    "body": "F2.b0",
    "face": "F2:top"
  },
  "b": {
    "body": "F2.b0",
    "face": "F2:bottom"
  },
  "cmd": "add_measurement",
  "color": "#ff8000",
  "kind": "offset"
}
```

## Result

name, kind.

`name`, `kind`; undo step `Add Distance1`

## Refusals and errors

- **Kept.** `add_measurement` measures the picks first and refuses those that are not there (`the measurement's picks: …`) and a kind they do not have (`the picks have no offset; they have distance, angle`).
- `set_measurement_kind` refuses a kind the picks do not have now.
- The picks are placed and refused as the `measure` query's ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)).

## In the reference

The kinds (`kind`) and the picks they take:

- **Kept.** `add_measurement` measures the picks first and refuses those that are not there (`the measurement's picks: …`) and a kind they do not have (`the picks have no offset; they have distance, angle`). Without a `kind` it takes the first the picks have of: a circle's `diameter` (an arc's `radius`); of two picks `offset`, then `axis_distance`, then `center_distance`, then `distance` (each when longer than 1e-6 mm), then `angle` (two picks that touch), else `distance`. One pick without a circle has nothing to keep. Names are the measurements' own (an analysis or a body may have the same). `set_measurement_kind` refuses a kind the picks do not have now. The picks are placed and refused as the `measure` query's ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)).

## Also described in

- [Measurement objects](../topics/measurement-objects.md)
- [Annotations](../topics/annotations.md)
- [Annotations › `add_annotation`](../topics/annotations.md#add_annotation)
- [Annotations' look: text height, Auto colour and placement](../topics/annotations-look-text-height-auto-colour-and-placement.md)
