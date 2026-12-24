# `sketch.separate_point`

Separates a joint: the curves whose ends share the point get ends of their own at the same place (all but the first in the sketch's order, or only the curves named; the others keep the point), and the point-to-point Coincident constraints that hold other curves' ends at it are removed. Constraints and dimensions on the point go with the end of the first curve of the joint they name; the rest stay on the point. A point nothing is joined at is refused, as is a shared point of projected geometry, of an offset that follows its source, of a pattern or of a block. The sketch query lists the joints it separates (joints). One undo step.

A command of [Separating a joint](../topics/separating-a-joint.md). Run as `{"cmd": "sketch.separate_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `point` | string |  |  | yes | The shared point, or a curve end held at others by a Coincident (p<n>) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `curves` | array of string |  |  | no | Only these curves (c<n>) get ends of their own; all but the first when left out |

## Example

```json
{
  "cmd": "sketch.separate_point",
  "point": "p5",
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.separate_point",
  "curves": [
    "c9"
  ],
  "point": "p5",
  "sketch": "F1"
}
```

## Result

made (the new points), separated {point, freed [{curve, point}], released, moved, stayed}, notes.

Effect: each curve ending at `point` but the first (in the sketch's order) gets a new end point at the same place, and the point-to-point `coincident` constraints that hold other curves' ends at `point` are removed; with `curves`, only those curves are freed (the others keep the point; naming every curve there frees all but the first) and only the constraints that hold their ends go; result: `made` (the new points), `separated`, `notes`; one undo step (`Separate Joint in Sketch1`) and a work step `separate_point`

## Refusals and errors

- **Refused** in words for a point where nothing is joined (no other curve ends there and no `coincident` holds another curve's end there: "nothing is joined at this point"), for a curve in `curves` that does not end there, and for a shared point of projected geometry, of an offset that follows its source, of a pattern or of a block instance.
- At a free end it is refused: "the curve already ends there and nothing is joined there".
- A point nothing is joined at is refused, as is a shared point of projected geometry, of an offset that follows its source, of a pattern or of a block.

## In the reference

Where the ends of two or more curves are one point (a `coincident` between two curve ends merged them, a curve was drawn from another's end, `sketch.extend`, `sketch.trim` or `sketch.break` joined them), the curves share that point, and nothing but undo would part them. `sketch.separate_point` parts them again:

```json
{"cmd": "sketch.separate_point", "sketch": "F1", "point": "p3"}
```

- **What goes where.** A constraint or a dimension on the point goes with the end of the first curve of the joint it names (in the joint's order): a `tangent` of the second curve with another curve at the point goes to the second curve's new end. One that names no curve of the joint (a distance to another point, a point on another curve) stays on the point, the first curve's end. A `tangent` of two curves of the joint stays at the first one's end.
- **The answer.** `separated`: `point`, `freed` (`{curve, point}` for each curve that got an end of its own), `released` (the `coincident` constraints removed), `moved` and `stayed` (the constraints and dimensions on the point that went with a freed curve's end or stayed). `notes` say the same in words for the status line ("the joint was separated: a curve got an end of its own where the curves met", "a constraint or dimension went with the end of the curve it names").
- **Refused** in words for a point where nothing is joined (no other curve ends there and no `coincident` holds another curve's end there: "nothing is joined at this point"), for a curve in `curves` that does not end there, and for a shared point of projected geometry, of an offset that follows its source, of a pattern or of a block instance. The sketch's axis lines keep the origin and are never freed.
- **Split at Point.** `sketch.break` with `mode` `point` at an end of the curve does the same where curves are joined there: `made` is the curve and `separated` the answer above. At a free end it is refused: "the curve already ends there and nothing is joined there".
- **The joints.** The `sketch` query lists `joints`: each point where the ends of two or more curves meet that `sketch.separate_point` separates, `{point, curves}` with the curves in the sketch's order (not the points of projected geometry, offsets, patterns or blocks, and not the axes' origin alone). Sketch mode draws the Coincident symbol at each; its selection item is `joint:<point>`, and Delete (the key or the context menu) sends `sketch.separate_point`. Separate ends that a `coincident` holds show that constraint's own symbol, whose Delete removes it.

## Also described in

- [Separating a joint](../topics/separating-a-joint.md)
