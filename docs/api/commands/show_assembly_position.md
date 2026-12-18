# `show_assembly_position`

Show Position: drives the design's joints to a Position's values and sets its parameters, as one undo step. Projections made in Positions stay where their own Positions put their sources.

A command of [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly). Run as `{"cmd": "show_assembly_position", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `position` | string |  |  | yes | The saved Position: its name, or its id |

## Example

```json
{
  "cmd": "show_assembly_position",
  "position": "Low"
}
```

## Result

as capture_assembly_position.

the Position; Show Position: the design's joints driven to the Position's values (within their limits, the motions linked to them following, as Play Study keeps a step) and its parameters set; one undo step `Show Low`. Projections made in Positions do not move

## Also described in

- [Assembly poses and positions › Positions of an assembly › Positions with flexible occurrences](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)
