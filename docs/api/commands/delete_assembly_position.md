# `delete_assembly_position`

Deletes a Position. The projections made in it keep their last geometry and say that it is gone. One undo step.

A command of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Run as `{"cmd": "delete_assembly_position", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `position` | string |  |  | yes | The saved Position: its name, or its id |

## Example

```json
{
  "cmd": "delete_assembly_position",
  "position": "Low"
}
```

## Result

deleted (its id), users (the sketches that still name it).

`deleted` (its id), `users` (the sketches that still name it); their projections keep their last geometry and warn that the saved position is gone; one undo step `Delete Low`
