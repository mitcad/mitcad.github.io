# `edit_propeller_station`

Changes fields of one station of a Propeller's blade as one undo step. changes takes the station's fields: name, radius or radius_ratio (one takes the other's place), section (its own fields that change, or a whole one of another type), blade_angle, sweep and lean; null takes a field away. The id stays.

A command of [Propeller: a hub and equal blades › Station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands). Run as `{"cmd": "edit_propeller_station", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | object |  |  | yes | The fields that change |
| `station` | string |  |  | yes | The station's id (s2) |
| `uid` | string |  |  | yes | The Propeller feature (F1) |

## Example

```json
{
  "changes": {
    "section": {
      "chord": "38 mm"
    }
  },
  "cmd": "edit_propeller_station",
  "station": "s3",
  "uid": "F1"
}
```

```json
{
  "changes": {
    "name": null,
    "radius_ratio": "30 %"
  },
  "cmd": "edit_propeller_station",
  "station": "s2",
  "uid": "F1"
}
```

## Result

parameters.

`parameters`

## In the reference

```json
{"cmd": "add_propeller_station", "uid": "F1", "station": {"radius_ratio": "70 %", "name": "Outer"}}
{"cmd": "add_propeller_station", "uid": "F1", "station": {"radius": "90 mm"}, "like": "s4"}
{"cmd": "edit_propeller_station", "uid": "F1", "station": "s4", "changes": {"section": {"chord": "36 mm"}}}
{"cmd": "remove_propeller_stations", "uid": "F1", "stations": ["s7"]}
```

## Also described in

- [Propeller: a hub and equal blades › Station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands)
