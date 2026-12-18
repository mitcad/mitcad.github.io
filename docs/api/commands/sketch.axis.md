# `sketch.axis`

The sketch's own axis or origin as an entity: the one there is, or a new one.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.axis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` | one of `x`, `y`, `origin` |  |  | yes | Which |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "axis": "x",
  "cmd": "sketch.axis",
  "sketch": "F1"
}
```

## Result

Notes: the entity that stands for the sketch's own axis or origin, made on demand: `entity` (its id) and `new`; one that is there is returned with `"new": false` and nothing changes (no undo step); a new one is one undo step `Axis in Sketch1` and the result also has the editing commands' fields (`entities`, `status`, …); see [The sketch's axes and origin as entities](../topics/sketch-wide-behaviour.md#the-sketchs-axes-and-origin-as-entities)

## Refusals and errors

- `axis`: `"x"`, `"y"` or `"origin"` (anything else is refused: `unknown axis “z” (x, y or origin)`)

## Also described in

- [Sketch-wide behaviour › The sketch's axes and origin as entities](../topics/sketch-wide-behaviour.md#the-sketchs-axes-and-origin-as-entities)
- [Sketch commands › Scaling a sketch](../topics/sketch-commands.md#scaling-a-sketch)
- [Sketch commands › Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)
- [Kinds of sketch constraints › Symmetry about a center point](../topics/kinds-of-sketch-constraints.md#symmetry-about-a-center-point)
