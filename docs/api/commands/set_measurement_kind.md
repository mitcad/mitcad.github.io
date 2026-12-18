# `set_measurement_kind`

Changes what a measurement shows of its picks.

A command of [Measurement objects](../topics/measurement-objects.md). Run as `{"cmd": "set_measurement_kind", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kind` | one of `distance`, `angle`, `offset`, `axis_distance`, `center_distance`, `radius`, `diameter`, `note`, `datum`, `frame`, `hole_callout`, `material`, `process_note` |  |  | yes | What it shows; a dimension stays a dimension, a note a note |
| `name` | string |  |  | yes | The annotation (measurement) by its name (Distance1) |

## Example

```json
{
  "cmd": "set_measurement_kind",
  "kind": "offset",
  "name": "Distance1"
}
```

## Result

undo step `Kind of Distance1` unless nothing changes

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
