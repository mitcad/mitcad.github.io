# `remove_propeller_stations`

Takes stations out of a Propeller's blade as one undo step; two or more must stay, the last one an airfoil or a curved plate. The others keep their ids and parameters.

A command of [Propeller: a hub and equal blades › Station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands). Run as `{"cmd": "remove_propeller_stations", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `stations` | array of string |  |  | yes | The stations' ids |
| `uid` | string |  |  | yes | The Propeller feature (F1) |

## Example

```json
{
  "cmd": "remove_propeller_stations",
  "stations": [
    "s4"
  ],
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
