# `sketch.mirror`

Mirrored copies with symmetric constraints.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.mirror", …}`.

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

Notes: copies tied to their originals by symmetric constraints, each point of the copies held once (see [Mirror holds each point once](../topics/sketch-commands.md#mirror-holds-each-point-once)); an ellipse copy also keeps an equal minor radius; points on the axis are not copied and are held on it; the axis line among `entities` is left out (refused only when nothing else is left), and a point whose curve is mirrored too (a circle's centre picked with the circle) gets no symmetry of its own

## Refusals and errors

- copies tied to their originals by symmetric constraints, each point of the copies held once (see [Mirror holds each point once](../topics/sketch-commands.md#mirror-holds-each-point-once)); an ellipse copy also keeps an equal minor radius; points on the axis are not copied and are held on it; the axis line among `entities` is left out (refused only when nothing else is left), and a point whose curve is mirrored too (a circle's centre picked with the circle) gets no symmetry of its own

## Also described in

- [Sketch-wide behaviour › The sketch's axes and origin as entities](../topics/sketch-wide-behaviour.md#the-sketchs-axes-and-origin-as-entities)
- [Sketch commands › Mirror holds each point once](../topics/sketch-commands.md#mirror-holds-each-point-once)
- [Sketch Fillet on a mirrored arc](../topics/sketch-fillet-on-a-mirrored-arc.md)
