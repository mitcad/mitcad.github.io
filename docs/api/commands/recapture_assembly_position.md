# `recapture_assembly_position`

Captures a Position again where the design is now, keeping its id and name, so that the projections made in it follow. One undo step.

A command of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Run as `{"cmd": "recapture_assembly_position", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `position` | string |  |  | yes | The saved Position: its name, or its id |
| `parameters` | array of string |  |  | no | The parameters it keeps, by name; those it kept when left out |

## Example

```json
{
  "cmd": "recapture_assembly_position",
  "position": "Low"
}
```

## Result

as capture_assembly_position.

the Position; captured again where the design stands, its id and name kept, so the projections made in it follow; one undo step `Capture Low Again`

## Also described in

- [Assembly poses and positions › Positions of an assembly › Positions with flexible occurrences](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)
