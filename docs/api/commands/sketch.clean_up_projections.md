# `sketch.clean_up_projections`

Removes duplicate and overlapping projected curves.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.clean_up_projections", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `merge` | boolean |  | `true` | no | Also lines on or overlapping a collinear one |

## Example

```json
{
  "cmd": "sketch.clean_up_projections",
  "sketch": "F1"
}
```

## Result

Notes: as other edits, and `cleaned` (`[{"curve", "kept", "how", "link"}]`; `how`: `same`, `on` or `joined`; `link`: the source the removed curve followed when the kept one does not) and `warnings` (what it removed, links lost, regions later features use that change their names); undo step `Clean Up Projections in Sketch1`; see [Clean Up Projections](../topics/projections.md#clean-up-projections)

## Also described in

- [Projections › Clean Up Projections](../topics/projections.md#clean-up-projections)
