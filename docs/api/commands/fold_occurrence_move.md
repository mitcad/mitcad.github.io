# `fold_occurrence_move`

Keep as Placement: deletes a Move of components (move_occurrence) and keeps the place it gives each of them as the component's own placement, all in one undo step; nothing moves.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "fold_occurrence_move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` | string |  |  | yes | The Move (move_occurrence) |

- Refused, naming it, while another feature places a component too or a feature before the Move uses where one is (a joint, a constraint, a rigid group, a cut or geometry linked across components), and for a grounded component.

## Example

```json
{
  "cmd": "fold_occurrence_move",
  "feature": "F7"
}
```

## Result

deleted (the Move), occurrences (occurrence, name, transform).

`deleted`: the Move; `occurrences`: each component it moved, `occurrence`, `name`, `transform` (its own placement now, rows); undo step `Keep as Placement: Move1`

## Also described in

- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
