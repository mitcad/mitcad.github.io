# `sketch.break`

Break (crossings) or Split at Point (point): splits a curve into pieces that all stay, sharing their ends; a line's pieces collinear, an arc's equal; constraints and dimensions go to the piece they belong to.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.break", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array or string |  |  | yes | The pick [x, y]; with mode point also an existing point id (p<n>) that becomes the shared end |
| `curve` | string |  |  | yes | The curve (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `mode` | one of `crossings`, `point` |  |  | no | crossings (default): at the crossings around the pick; point: at the curve point nearest the pick |

## Example

```json
{
  "at": [
    5,
    0
  ],
  "cmd": "sketch.break",
  "curve": "c3",
  "sketch": "F1"
}
```

```json
{
  "at": [
    2,
    0
  ],
  "cmd": "sketch.break",
  "curve": "c3",
  "mode": "point",
  "sketch": "F1"
}
```

## Result

made (the pieces, the curve first), notes.

Notes: splits a curve into pieces that all stay: `crossings` (Break) at the cuts that bound the piece around `at`, on one side or both, found as `sketch.trim` finds them: crossing curves and sketch points lying on the curve (a crossing end on an existing point becomes that point, elsewhere a new point held on the crossing curve; a cut at a point lying on the curve splits there in that point, whose point-on-curve constraint goes); `point` (Split at Point) at the curve point nearest `at`, or at the existing point `at` names, which becomes the pieces' shared end (a projected or computed point holds a new end with a point-to-point `coincident`); the pieces share one point at each split; a line's pieces are `collinear`, each with the one before; an arc's or an elliptical arc's pieces keep the centre (and an ellipse's major point) and so stay on one circle or ellipse without an `equal`; a spline's pieces become splines by control points, `tangent` where they meet when the sketch still solves with it; a circle or an ellipse breaks between the two cuts around `at` into two arcs (the curve keeps the rest, a new curve the piece around `at`), a closed spline into two splines; constraints and dimensions of the curve go to the piece they belong to: one on an end point keeps naming it (on the piece that has it), a point-on-curve goes to the piece the point lies on, a `tangent` or `smooth` to the piece at its point or the piece that touches the other curve, the rest stay on the first piece, which the others follow (a radius, a horizontal, a parallel); a `midpoint` on the curve goes (no piece has the old middle), and so do a line's `equal`, a `symmetric` of the curve and an arc length, each counted in `notes` in words; a line's `length` becomes a driven `distance` between its old ends, with a note; refused in words for a split at an end of the curve, where nothing crosses it and no point lies on it (`crossings`), for a closed curve with fewer than two cuts or that `point` would open at one point, and for a projected curve (`sketch.convert_projected` first); an offset's or a pattern's curve is first freed with `sketch.trim`'s notes; result: `made` (the pieces in order along the curve, the curve first), `notes`; one undo step `Break` (`Split at Point` for `point`), and a work step `break` (`split`)

## Refusals and errors

- splits a curve into pieces that all stay: `crossings` (Break) at the cuts that bound the piece around `at`, on one side or both, found as `sketch.trim` finds them: crossing curves and sketch points lying on the curve (a crossing end on an existing point becomes that point, elsewhere a new point held on the crossing curve; a cut at a point lying on the curve splits there in that point, whose point-on-curve constraint goes); `point` (Split at Point) at the curve point nearest `at`, or at the existing point `at` names, which becomes the pieces' shared end (a projected or computed point holds a new end with a point-to-point `coincident`); the pieces share one point at each split; a line's pieces are `collinear`, each with the one before; an arc's or an elliptical arc's pieces keep the centre (and an ellipse's major point) and so stay on one circle or ellipse without an `equal`; a spline's pieces become splines by control points, `tangent` where they meet when the sketch still solves with it; a circle or an ellipse breaks between the two cuts around `at` into two arcs (the curve keeps the rest, a new curve the piece around `at`), a closed spline into two splines; constraints and dimensions of the curve go to the piece they belong to: one on an end point keeps naming it (on the piece that has it), a point-on-curve goes to the piece the point lies on, a `tangent` or `smooth` to the piece at its point or the piece that touches the other curve, the rest stay on the first piece, which the others follow (a radius, a horizontal, a parallel); a `midpoint` on the curve goes (no piece has the old middle), and so do a line's `equal`, a `symmetric` of the curve and an arc length, each counted in `notes` in words; a line's `length` becomes a driven `distance` between its old ends, with a note; refused in words for a split at an end of the curve, where nothing crosses it and no point lies on it (`crossings`), for a closed curve with fewer than two cuts or that `point` would open at one point, and for a projected curve (`sketch.convert_projected` first); an offset's or a pattern's curve is first freed with `sketch.trim`'s notes; result: `made` (the pieces in order along the curve, the curve first), `notes`; one undo step `Break` (`Split at Point` for `point`), and a work step `break` (`split`)

## Also described in

- [Trim, Extend and Break start from the sketch as shown](../topics/trim-extend-and-break-start-from-the-sketch-as-shown.md)
- [Extend to Meet starts from the sketch as shown](../topics/extend-to-meet-starts-from-the-sketch-as-shown.md)
- [Reported designs of four sheet, sketch and pattern fixes](../topics/reported-designs-of-four-sheet-sketch-and-pattern-fixes.md)
