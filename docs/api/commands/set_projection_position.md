# `set_projection_position`

Changes the Position a linked projection of another component's body sees its source in; position left out or null: the design as it is. One undo step; the projected geometry follows.

A command of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Run as `{"cmd": "set_projection_position", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `projection` | integer |  |  | yes | The projection's index in the sketch's projections |
| `sketch` | string |  |  | yes | The sketch (F<n>) |
| `position` | string or null |  |  | no | The saved Position: its name, or its id |

## Example

```json
{
  "cmd": "set_projection_position",
  "position": "Low",
  "projection": 0,
  "sketch": "F7"
}
```

## Result

sketch, projection, position, warnings.

`sketch`, `projection`, `position`, `warnings`; the Position a linked projection of another component's body sees its source in, picked again; one undo step, the projected curves follow

## In the reference

```json
{"cmd": "drive_joint", "joint": "Slide", "values": {"tz": 40}}
{"cmd": "capture_assembly_position", "name": "Low"}
{"cmd": "drive_joint", "joint": "Slide", "values": {"tz": 120}}
{"cmd": "capture_assembly_position", "name": "High"}
{"cmd": "sketch.project", "sketch": "F9", "source": "F4:side(c1)", "body": "F4.b0",
 "occurrence": "O2", "position": "Low"}
{"cmd": "sketch.project", "sketch": "F9", "source": "F4:side(c1)", "body": "F4.b0",
 "occurrence": "O2", "position": "High"}
{"cmd": "set_projection_position", "sketch": "F9", "projection": 0, "position": "High"}
```

## Also described in

- [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly)
- [Assembly poses and positions › Positions of an assembly › Projections in a Position](../topics/assembly-poses-and-positions.md#projections-in-a-position)
