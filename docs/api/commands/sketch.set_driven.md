# `sketch.set_driven`

Makes a dimension driven or driving.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_driven", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `driven` | boolean |  | `true` | no | Driven (true) or driving |

## Example

```json
{
  "cmd": "sketch.set_driven",
  "dimension": "k3",
  "sketch": "F1"
}
```

## Result

Notes: driven: it only measures, and its own parameter becomes its reference parameter under the same name; driving again: it takes the value it measures, and a driving dimension that would over-constrain the sketch is refused in words and stays driven; asking for the state it has changes nothing; undo step `Make Driven in Sketch1` (with `driven` true) or `Make Driving in Sketch1` (see [Make Driven and Make Driving on a sketch dimension](../topics/sketch-commands.md#make-driven-and-make-driving-on-a-sketch-dimension))

## Refusals and errors

- driven: it only measures, and its own parameter becomes its reference parameter under the same name; driving again: it takes the value it measures, and a driving dimension that would over-constrain the sketch is refused in words and stays driven; asking for the state it has changes nothing; undo step `Make Driven in Sketch1` (with `driven` true) or `Make Driving in Sketch1` (see [Make Driven and Make Driving on a sketch dimension](../topics/sketch-commands.md#make-driven-and-make-driving-on-a-sketch-dimension))

## Also described in

- [Values](../topics/values.md)
- [Sketch commands › Make Driven and Make Driving on a sketch dimension](../topics/sketch-commands.md#make-driven-and-make-driving-on-a-sketch-dimension)
- [Sketch commands › Partly implied and redundant constraints](../topics/sketch-commands.md#partly-implied-and-redundant-constraints)
- [Kinds of sketch dimensions › Tangent distance from a line that cuts the circle](../topics/kinds-of-sketch-dimensions.md#tangent-distance-from-a-line-that-cuts-the-circle)
