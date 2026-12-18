# `sketch.set_fixed`

Fixes points and curves where they are, or frees them.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_fixed", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `entities` | array of string |  |  | yes | The points and curves (p<n>, c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `fixed` | boolean |  | `true` | no | Fixed |

## Example

```json
{
  "cmd": "sketch.set_fixed",
  "entities": [
    "p1"
  ],
  "sketch": "F1"
}
```

## Result

Notes: fixes them where they are, or frees them

## Also described in

- [Kinds of sketch constraints › A line's or an arc's midpoint as a constraint's point](../topics/kinds-of-sketch-constraints.md#a-lines-or-an-arcs-midpoint-as-a-constraints-point)
