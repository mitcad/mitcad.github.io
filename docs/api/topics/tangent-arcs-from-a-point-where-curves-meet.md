# Tangent arcs from a point where curves meet

`sketch.arc` with `"mode": "tangent"` or `"normal"` continues a curve that ends at `from`. Where two or more curves end there (a joint of a profile, curves drawn from the same point), `curve` names the one to continue:

```json
{"cmd": "sketch.arc", "sketch": "F1", "mode": "tangent", "from": "p3", "curve": "c5", "end": [20, 15]}
```

Without `curve`, the arc continues the curve whose direction out of `from` (the way the curve would go on past its end) is nearest the way from `from` to `end`, so an arc drawn to either side of a joint leaves along the curve on that side; the first such curve in the sketch on a tie. A point where one curve ends keeps that curve whatever the end, also an end behind it. Construction curves count only for a construction arc, as before. The `tangent` constraint (for `normal`, the centre's hold) goes to the chosen curve. A `curve` that does not end at `from` (for `tangent`: nor passes through it, see [Tangent arcs from partway along a curve](../topics/tangent-arcs-from-partway-along-a-curve.md)), or a construction curve for an arc that is not construction geometry, refuses the command.

The sketch's Tangent Arc tool, the Line tool's drag from a curve's end and the 3D sketch's Tangent Arc choose the same curve as the pointer moves, so the preview and the made arc agree, and send it as `curve`.
