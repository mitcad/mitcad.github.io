# `sketch.convert_projected`

Makes projected curves and points ordinary free sketch geometry; of profiles, the projected curves of their boundaries and the face's edges that bound them.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.convert_projected", …}`.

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

Notes: the projected ones become ordinary free sketch geometry, and a curve an offset made frees all of that offset's curves from its source; as other edits, and `converted` (the entities converted, an offset's curves too), `kept` (their points that stay projected), `offsets` (the offsets freed, when any; a note says `the offset is no longer linked to its source`) and `warnings`; undo step `Convert to Unlinked Sketch Geometry in Sketch1`; see [Convert to Unlinked Sketch Geometry](../topics/sketch-commands.md#convert-to-unlinked-sketch-geometry)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch commands › Convert to Unlinked Sketch Geometry](../topics/sketch-commands.md#convert-to-unlinked-sketch-geometry)
- [Sketch commands › The face's outline in a sketch on a face](../topics/sketch-commands.md#the-faces-outline-in-a-sketch-on-a-face)
- [Offset's Constrain to Source and Geometry Type](../topics/offsets-constrain-to-source-and-geometry-type.md)
