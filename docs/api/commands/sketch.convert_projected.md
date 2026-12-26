# `sketch.convert_projected`

Makes projected curves and points ordinary free sketch geometry, and an airfoil one of whose curves is given (whole, without its values); of profiles, the projected curves of their boundaries and the face's edges that bound them.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.convert_projected", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `entities` | array of string |  |  | no | The curves and points (c<n>, p<n>) |
| `profiles` | array of string |  |  | no | Region keys of the sketch's profiles (r{...}) |

## Example

```json
{
  "cmd": "sketch.convert_projected",
  "entities": [
    "c4"
  ],
  "sketch": "F2"
}
```

```json
{
  "cmd": "sketch.convert_projected",
  "profiles": [
    "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"
  ],
  "sketch": "F2"
}
```

## Result

Notes: Convert to Unlinked Sketch Geometry: the projected ones become ordinary free sketch geometry; a curve an offset made frees all of that offset's curves from its source; a spline that follows its original pieces drops its record; an [airfoil](../topics/airfoils-in-a-sketch.md) drops its values; as other edits, and `converted` (the entities converted, an offset's curves and a record's splines too), `kept` (their points that stay projected), `offsets` (the offsets freed, when any; a note says `the offset is no longer linked to its source`), `curve_fits` (the records dropped), `airfoils` (the airfoils made ordinary) and `warnings`; undo step `Convert to Unlinked Sketch Geometry in Sketch1`; see [Convert to Unlinked Sketch Geometry](../topics/sketch-commands.md#convert-to-unlinked-sketch-geometry)

## Also described in

- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Trim, Extend and Break › Break and Split at Point](../topics/sketch-commands.md#break-and-split-at-point)
- [Sketch commands › Sketch offsets › Offset's Constrain to Source and Geometry Type](../topics/sketch-commands.md#offsets-constrain-to-source-and-geometry-type)
- [Sketch commands › Sketch offsets › Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)
- [Sketch commands › Linked Convert to Curve and Edit Convert to Curve](../topics/sketch-commands.md#linked-convert-to-curve-and-edit-convert-to-curve)
- [Sketch commands › Convert to Unlinked Sketch Geometry](../topics/sketch-commands.md#convert-to-unlinked-sketch-geometry)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md)
- [Projections › The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)
