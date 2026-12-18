# `rename_assembly_position`

Renames a Position; the projections made in it keep it. One undo step.

A command of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Run as `{"cmd": "rename_assembly_position", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `new_name` | string |  |  | yes | The new name |
| `position` | string |  |  | yes | The saved Position: its name, or its id |

## Example

```json
{
  "cmd": "rename_assembly_position",
  "new_name": "Parked",
  "position": "Low"
}
```

## Result

as capture_assembly_position.

the Position; the projections keep it (they name its id); one undo step `Rename Low`
