# `trim_surface`

A surface body cut by `tool` and only the pieces kept that the `keep` points (mm, the component's coordinates; at least one) pick, the piece nearest each.

A feature definition of type `trim_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › trim_surface](../topics/feature-definitions.md#trim_surface).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `offset` |  |  |  |  | (`only a plane can be offset, not a curve feature's curve`) and `direction` (`a direction applies to sketch curves, not a curve feature's curve`) are refused with a curve, and a feature that makes no… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "trim_surface", "body": "F3.b0", "tool": "F4", "offset": 2, "extend": true,
 "keep": [[50, -1, 4]]}
{"type": "trim_surface", "body": "F3.b0", "tool": {"sketch": "F5", "curves": ["c1", "c4"]},
 "direction": [0, 0, 1], "keep": [[10, 5, 0]]}
{"type": "trim_surface", "body": "F3.b0", "tool": "F4", "keep_all": true}
```

## In the reference

```json
{"type": "trim_surface", "body": "F3.b0", "tool": "F4", "offset": 2, "extend": true,
 "keep": [[50, -1, 4]]}
{"type": "trim_surface", "body": "F3.b0", "tool": {"sketch": "F5", "curves": ["c1", "c4"]},
 "direction": [0, 0, 1], "keep": [[10, 5, 0]]}
{"type": "trim_surface", "body": "F3.b0", "tool": "F4", "keep_all": true}
```

A surface body cut by `tool` and only the pieces kept that the `keep` points (mm, the component's coordinates; at least one) pick, the piece nearest each. With `keep_all` (no `keep` then) every piece stays, two or more, each a sheet of its own in the same body: the pieces share no edge, so `keep_pieces` tells them apart. Faces joined at an edge inside a tool body stay joined, and the tool must cut at least one sheet of the body apart: sheets that were apart before do not count. The tool is `split_face`'s ([Face features](../topics/feature-definitions.md#face-features-in-common)): a plane (moved `offset` along its normal), a face of any body (continued along its surface with `extend`, the default), a body, or sketch curves, open or closed, swept both ways along `direction` (the sketch's normal when left out; with `extend`, open chains that do not reach across the body are lengthened first, as `split_body`'s: [Extend Splitting Tool lengthens open sketch curves](../topics/splits.md#extend-splitting-tool-lengthens-open-sketch-curves)). Pieces are the faces cut apart and joined again where their edges meet away from the tool. The body keeps its id and its faces their names (`#k` for the pieces of one face). A preview shows the extended tool ([The extended tool of a split or trim](../topics/splits.md#the-extended-tool-of-a-split-or-trim)).

```json
{"type": "trim_surface", "body": "F5.b0", "tool": {"feature": "F6"}, "keep": [[45, 40, 5]]}
```

The curve's pieces are its runs that join end to end.

- With `extend`, an open curve is lengthened at each free end that lies inside a face: along its tangent there in the face's parameters, to the boundary of the face it ends on (a face's whole period, a cylinder's side, counts half a turn each way). An end on a face's edge stays.
- The curve must lie on the body within 0.01 mm (the import's geometric tolerance): its edges are measured at 25 places each and given that distance as their tolerance. Farther, the feature fails with `the curve does not lie on the surface: pick a curve drawn on it` (the place farthest off painted, the distance in the detail); a curve that does not part the surface with `the curve does not cut the surface apart: it must run across it from boundary to boundary or close on itself`.
- `offset` (`only a plane can be offset, not a curve feature's curve`) and `direction` (`a direction applies to sketch curves, not a curve feature's curve`) are refused with a curve, and a feature that makes no curve as a surface extrusion's `curves` refuses it. The curve feature is a reference of the trim, read on every recompute: suppressed or failed, it has no curve and the trim says so. No extended tool preview is drawn for a curve.

Refused: a solid (`body … is a solid; Trim trims surface bodies (Split Body divides solids)`), the body as its own tool (`body … cannot trim itself`), no keep point (`no point picks the pieces to keep`), keep points beside `keep_all` (`keep_all keeps every piece: leave out the keep points`), a keep point that is not finite; the kernel fails a tool that does not cut the surface apart. Inputs, code and tests: [Surface modelling](../topics/surface-modelling.md).
