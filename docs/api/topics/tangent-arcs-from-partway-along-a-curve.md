# Tangent arcs from partway along a curve

`sketch.arc` with `"mode": "tangent"` also starts partway along a line, a circle, an arc, an ellipse or an elliptical arc named by `curve`: `from` is then a position [x, y] of numbers on the curve, or an existing point on it that ends no curve there:

```json
{"cmd": "sketch.arc", "sketch": "F1", "mode": "tangent", "from": [5, 0], "curve": "c3", "end": [15, 10]}
```

- **The start**: a position becomes a new point on the curve (the nearest place of the curve; within 0.01 mm, else "the arc's start is not on the curve it leaves"); the result's `inputs.from` is that point. A position at an end of an open curve is that end's point, as a `from` point id that ends the curve is: the arc continues the curve as above. An existing point is used as it is.
- **What holds it**: the start is held on the curve by a `coincident` (none is added when the start is held there already: by a `coincident` with the curve or its midpoint, by a `midpoint` of the curve, or as the end of the ellipse's own major axis) and the arc is held tangent to the curve with a `tangent` whose `at` is the start, so it stays on the curve and tangent there when the curve or the arc's end is dragged. The curve is not split. All in one undo step.
- **Which way**: the arc leaves along the curve's direction at the start in the sense toward `end` (the shorter of the two arcs from the start to the end), the curve's own sense when `end` lies square to it.
- **Refused**: without `curve` a position (only a point id that ends a curve finds its curve), a spline, conic or other curve partway along ("from another curve it starts at one of the curve's ends"), a construction curve for an arc that is not construction geometry, an existing point neither at an end of nor on the curve, and an end straight ahead along the curve's direction. `normal` still starts at a curve's end only.

The sketch's Tangent Arc tool takes a first click anywhere along such a curve (snapped onto it, its middle, a quadrant or a crossing) and sends its place with `curve`; its preview leaves the same way (`alongCurveLeaving`). A click on an existing point that lies on such a curve and ends no curve sends the point's id as `from` instead; of several curves through the point, the tool names the one running nearest the way to the arc's end (`nearestAlong`). A click at the sketch's origin on such a curve, where the sketch has no point yet, makes the origin's fixed point in the same undo step and sends that. The 3D sketch's Tangent Arc still starts at a curve's end.
