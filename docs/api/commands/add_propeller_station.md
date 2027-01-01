# `add_propeller_station`

Puts a station into a Propeller's blade, in its place from the hub outward, as one undo step; the other stations keep their ids and parameters. What the station leaves out of section and blade_angle is what the blade has at its radius (the chord there, with the kind and the profile of the nearest station, and with the section its sweep and lean), or with like what that station has, as values of its own.

A command of [Propeller: a hub and equal blades › Station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands). Run as `{"cmd": "add_propeller_station", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `station` | object | mm |  | yes | The station as the definition lists it: radius (mm from the axis) or radius_ratio (of the outer radius), and optionally id, name, section, blade_angle, sweep and lean |
| `uid` | string |  |  | yes | The Propeller feature (F1) |
| `like` | string |  |  | no | The id of a station to copy: a duplicate at the new radius |

## Example

```json
{
  "cmd": "add_propeller_station",
  "station": {
    "name": "Outer",
    "radius_ratio": "75 %"
  },
  "uid": "F1"
}
```

```json
{
  "cmd": "add_propeller_station",
  "like": "s3",
  "station": {
    "radius": "100 mm"
  },
  "uid": "F1"
}
```

## Result

station (its id), index, parameters.

`station` (its id), `index`, `parameters`

## In the reference

```json
{"cmd": "add_propeller_station", "uid": "F1", "station": {"radius_ratio": "70 %", "name": "Outer"}}
{"cmd": "add_propeller_station", "uid": "F1", "station": {"radius": "90 mm"}, "like": "s4"}
{"cmd": "edit_propeller_station", "uid": "F1", "station": "s4", "changes": {"section": {"chord": "36 mm"}}}
{"cmd": "remove_propeller_stations", "uid": "F1", "stations": ["s7"]}
```

## Also described in

- [Propeller: a hub and equal blades › Station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands)
