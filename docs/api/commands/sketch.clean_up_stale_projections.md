# `sketch.clean_up_stale_projections`

Removes or trims projected curves that no longer match their source.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.clean_up_stale_projections", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.clean_up_stale_projections",
  "sketch": "F1"
}
```

## Result

Notes: as other edits, and `stale` (`{"removed": [curves], "trimmed": [lines], "unlinked": [sources], "kept": [{"curve", "why"}], "preview": {"removed": [{"curve", "type", "geometry"}], "cut": [{"line", "start", "end"}]}}`; `why`: `region`, `user_curve`, `constrained` or `used`; `preview`: the removed curves as they were, geometry as the `sketch` query gives it, and the pieces trimmed off lines, from the old end to the new one, for a preview to draw) and `warnings` (the same in words, and regions later features use that change their names); undo step `Clean Up Stale Projections in Sketch1`; see [Clean Up Stale Projections](../topics/projections.md#clean-up-stale-projections)

## Also described in

- [Projections › The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)
- [Projections › Clean Up Stale Projections](../topics/projections.md#clean-up-stale-projections)
