# `capture_assembly_position`

Capture Position: keeps the values of the joints' free motions (but those a motion link or an expression of other parameters drives) and of chosen parameters as a named Position of the assembly. A projection made in it (sketch.project with position) sees its source where the Position puts it, while the design moves on. One undo step.

A command of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Run as `{"cmd": "capture_assembly_position", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | no | Its name; Position1, Position2, ... when left out |
| `parameters` | array of string |  |  | no | The parameters it keeps, by name (a configuration's options when left out; [] for none) |

## Example

```json
{
  "cmd": "capture_assembly_position",
  "name": "Low",
  "parameters": [
    "travel"
  ]
}
```

## Result

id, name, joints {joint, name, motion, value; occurrence and occurrence_name for a flexible occurrence's own value}, parameters {name, value or text}, users (sketches).

the Position (below); Capture Position (the Assemble group): a new Position of the joints' values and the parameters; one undo step `Capture Low` that recomputes nothing

## Refusals and errors

- `name` (`Position1`, `Position2`, … when left out; a name another Position has is refused), `parameters` (the parameters it keeps, by name; the configuration's options when left out; `[]` for none)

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
- [Assembly poses and positions › Positions of an assembly › Positions with flexible occurrences](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)
