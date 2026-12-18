# `sketch.mirror`

Mirrored copies with symmetric constraints.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.mirror", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` | string |  |  | yes | A line (c<n>), or the sketch's own axis "x" or "y" |
| `entities` | array of string |  |  | yes | The points and curves (p<n>, c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "axis": "y",
  "cmd": "sketch.mirror",
  "entities": [
    "c1",
    "c2"
  ],
  "sketch": "F1"
}
```

## Result

Notes: copies with symmetric constraints (an ellipse copy also keeps an equal minor radius); points on the axis are shared; the axis line among `entities` is left out (refused only when nothing else is left), and a point whose curve is mirrored too (a circle's centre picked with the circle) gets no symmetry of its own, which would be redundant; lines, circles and arcs that share points hold each point once (see Mirror holds each point once)

## Refusals and errors

- copies with symmetric constraints (an ellipse copy also keeps an equal minor radius); points on the axis are shared; the axis line among `entities` is left out (refused only when nothing else is left), and a point whose curve is mirrored too (a circle's centre picked with the circle) gets no symmetry of its own, which would be redundant; lines, circles and arcs that share points hold each point once (see Mirror holds each point once)

## Also described in

- [Mirror holds each point once](../topics/mirror-holds-each-point-once.md)
- [The sketch's axes and origin as entities](../topics/the-sketchs-axes-and-origin-as-entities.md)
