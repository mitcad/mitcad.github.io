# Kinds of sketch dimensions

## Angle dimensions

An `angle` dimension between the lines `a` and `b` measures one of the four sectors the two lines' extensions make where they meet, from 0 to 180 degrees. `reverse_a` and `reverse_b` say which: the sector between the rays `a.end - a.start` and `b.end - b.start`, each reversed where its field is true. The sector's angle is what the dimension measures and the solver holds: a new value keeps the side, also one closer to the other angle. Reversing both rays gives the opposite sector (the same angle); reversing one, a neighbouring sector (the supplement).

- Sketch Dimension sends both fields, from the sector the value is placed in: `cursor - corner = s (a.end - a.start) + t (b.end - b.start)`, `reverse_a` = `s < 0`, `reverse_b` = `t < 0`.
- Without either field (a sketch that has neither, `sketch.chamfer`'s angle, commands that give neither), the dimension measures the angle between the directions when driven, and a driving one the angle between the directions or its supplement, whichever is closer to its value where the lines are when the sketch is solved. One field alone counts as the other false. The `sketch` query and saved files give the fields only when the dimension has them.
- Clean Up Projections keeps the side when a line is replaced by one running the other way (the replaced line's field is flipped).
- The `.f3d` and `.ipt` imports set both from the file: the sector its value is shown in (`textPosition`) when that sector's angle is the file's value (within 0.001 rad), else the neighbouring sector nearer to the text when the supplement is (without a text position, the sector between the directions or a neighbour of it); without a value, or with neither angle being it, neither field.
- Any value is taken modulo a whole turn, and one over 180 degrees as the rest of the turn: 270 degrees holds 90, 315 holds 45, -60 holds 60, 400 holds 40. The same holds for a `handle_angle` and a `segment_angle`; the value itself stays as written.

## Arc sweep dimensions

A dimension of type `arc_angle` (`arc`: an arc) holds the arc's sweep: the angle from its start to its end as the arc runs, counter-clockwise, in radians (a person's value in degrees, `"270 deg"`). Unlike an `angle` between two lines, which measures 0 to 180 degrees, it takes any value more than 0 and less than 360 degrees. A value outside that is taken modulo a whole turn (400 degrees holds 40, -30 holds 330); one that comes to 0 (0, 360, 720 degrees) is refused (`… must be more than 0 and less than 360 degrees, got 0°`). It takes one degree of freedom away (an arc with a fixed centre and start and its sweep is fully constrained), measures the sweep in the sketch query's `dimensions`, and a changed value moves the arc's end round its circle, across 180 degrees in either direction (the solver's `ArcSweep`: the turn from the start's direction to the end's minus the value, wrapped, as an angle between lines; a large change goes in steps of at most 22.5 degrees). Scaling the sketch keeps it, as it keeps angles. Trimming, extending or splitting the arc removes it, as an arc length.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "arc_angle", "arc": "c1"}, "value": "270 deg"}
```

Center Point Arc (`sketch.arc_center` in the app) keeps a typed Angle as this dimension, below 180 degrees and at 180 degrees and more, in the arc's one undo step. A sketch whose arc is held instead by an angle dimension between construction lines from the arc's centre keeps it; that one measures up to 180 degrees.

## Signed point dimensions

A `horizontal_distance` or `vertical_distance` holds the coordinate offset `b.x - a.x` (`b.y - a.y`) in sketch axes at its value, or `a.x - b.x` (`a.y - b.y`) with `"reversed": true`. Its direction is stored, not read from the geometry at each solve, so that no value is refused for its sign and a value below zero puts `b` on the other side of `a`. A point `p3` dimensioned from a centre `p1` with

```json
{"cmd": "sketch.add_dimension", "sketch": "F1", "value": "r * cos(angle)",
 "dimension": {"type": "horizontal_distance", "a": "p1", "b": "p3"}}
{"cmd": "sketch.add_dimension", "sketch": "F1", "value": "r * sin(angle)",
 "dimension": {"type": "vertical_distance", "a": "p1", "b": "p3"}}
```

follows the parameter `angle` through all four quadrants, its x with the sign of `cos(angle)`, its y with the sign of `sin(angle)` (drawn there first, at a small `angle`). To dimension a point from the sketch origin, use a fixed point at [0, 0] (`sketch.add_point` with `"fixed": true`) as `a`.

- The direction of a new dimension: toward where `b` is when it is added (`reversed` where `b` lies on `a`'s negative side, level points measuring toward `b`), so that it measures a positive value there. `"signed": true` (the form of earlier versions) or `"reversed"` given in the command sets it instead: `signed` alone is `b - a`.
- A plain negative number (`-20`, `"-20 mm"`), given to `sketch.add_dimension` or `sketch.set_dimension`, is stored as its size with the direction turned around: the point goes to the other side and the value reads 20. An expression keeps its sign inside it (`-w`, `r * cos(a)`): below zero, the point lies on the other side.
- A driving dimension's `measured` in the `sketch` query is its value; a driven one measures in its direction (`b - a`, or `a - b` when `reversed`), as does a driving one added without a value (then the size). The app shows every horizontal and vertical distance as its size.
- The `sketch` query and saved files give `"signed": true` on every one (its direction is stored) and `"reversed": true` on one that measures `a - b`.
- Older designs: a dimension saved with `"signed": true` keeps `b - a`; one saved without it (the size, on the side where `b` was solved) takes its direction once, from the saved positions, as the sketch is read, so that it opens in place. A signed one saved with a plain negative number is turned into its size the other way round at the sketch's next edit.
- Sketch Move and Sketch Scale's Angle by a half or quarter turn turn the direction around where the turn changes the offset's sign, a quarter turn also making it the other axis's distance; Mirror makes no dimensions for its copies and leaves the originals' as they are.
- Solver: `HorizontalDistance { signed: true }` keeps side 1 and holds `dx - d`, with `d` the value negated for a reversed one.

`sketch.set_signed` is kept for older scripts: there is no signed or unsigned to switch between, so it leaves a horizontal or vertical distance, its value and its point as they are; other dimension types are refused (`dimension k3 is not a horizontal or vertical distance`).

```json
{"cmd": "sketch.set_signed", "sketch": "F1", "dimension": "k4", "signed": true}
```

## Tangent dimensions between circles

A sketch dimension can measure from a circle's or arc's tangent side instead of its centre: the gap between two circles, or from one circle's side to a point. Each is the nearest gap, measured along the line through the centres; its value is a length that must not be negative.

- `tangent_circle_distance` (`a`, `b`: circles or arcs, two different ones; optional `side`): with `side` `outside` (the default, not written) the gap between two circles outside each other, the distance of their centres minus both radii; with `inside`, one within the other, the gap between the inner circle's far side and the outer circle: the larger radius minus the smaller one minus the distance of the centres. Which one is the outer is taken from the radii when the dimension is added; `a` and `b` may come in either order.
- `tangent_point_distance` (`circle`: a circle or arc, `point`; optional `side`): with `outside` (the default) the point's distance from the centre minus the radius, for a point outside the circle; with `inside` the radius minus that distance. The point may be another circle's centre: the distance from one circle's tangent side to the other's centre.
- From a circle's side to a line: `tangent_distance` (`circle`, `line`); between centres, the usual `distance` and `point_line_distance` of the centre points.
- The far side of each, and `tangent_distance`'s sides, are in [Tangent dimensions to the far side](../topics/kinds-of-sketch-dimensions.md#tangent-dimensions-to-the-far-side) and [Tangent distance from a cutting line](../topics/kinds-of-sketch-dimensions.md#tangent-distance-from-a-cutting-line).

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_circle_distance", "a": "c3", "b": "c5"}, "value": 12}
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_point_distance", "circle": "c3", "point": "p4", "side": "inside"},
 "driven": true}
```

The Sketch Dimension tool makes them from its right-click menu: Center or Tangent for each circle or arc picked, and Driving or Driven for the dimension (Sketch Dimension).

## Tangent dimensions to the far side

A tangent dimension can measure to a circle's or arc's far side, the side away from the other item, instead of its near side: from a line to the top of an arc above it. `side` takes `far` on each tangent dimension:

- `tangent_distance` (`circle`, `line`): `far` measures the centre's distance from the line plus the radius. It takes `outside` (the near side, the default, not written), `far` and `inside` (the depth of a circle the line cuts, see [Tangent distance from a cutting line](../topics/kinds-of-sketch-dimensions.md#tangent-distance-from-a-cutting-line)); `near_far` is refused (`k5: a tangent distance to a line takes side outside, inside or far`).
- `tangent_point_distance` (`circle`, `point`): `far` measures the point's distance from the centre plus the radius, for a point inside the circle or outside it. It takes `outside`, `inside` and `far`; `near_far` is refused (`k5: a tangent distance to a point takes side outside, inside or far`).
- `tangent_circle_distance` (`a`, `b`): `far` measures between the outer tangents, the distance of the centres plus both radii; `near_far` from `a`'s near side to `b`'s far side, the distance minus `a`'s radius plus `b`'s.

As with the near side the value must not be negative, the measurement is along the line through the centre (and the other centre, or the point, or the line's foot), and an arc counts as its whole circle: the far side of an arc is where its circle's far side is.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_distance", "circle": "c5", "line": "c1", "side": "far"},
 "value": 30}
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_circle_distance", "a": "c3", "b": "c5", "side": "far"},
 "driven": true}
```

The Sketch Dimension tool makes them from its right-click menu's **Tangent Far** (Sketch Dimension).

## Tangent distance from a cutting line

A `tangent_distance` from a line that cuts the circle (or an arc's whole circle) takes `"side": "inside"`: the depth the circle reaches across the line, its radius minus the centre's distance from the line. An arc over a chord, its ends held on a line, gets its radius from that depth and the span: 10 deep over 50 is a radius of 36.25, and nothing is left free once the ends are held symmetric about a centerline.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_distance", "circle": "c3", "line": "c1", "side": "inside"},
 "value": 10}
```

- **Which side of the line.** An arc's depth is measured on the side of the line its middle is on; a circle's on the side its `cap` names (see [A full circle's cap past the radius](../topics/kinds-of-sketch-dimensions.md#a-full-circles-cap-past-the-radius)).
- **Measured.** The same depth in the sketch query's `measured`, in the solver and in the Sketch Dimension preview. The value must not be negative; 0 is a line touching the circle.
- **The Sketch Dimension tool** writes `inside` for a newly placed **Tangent Near** from a circle or arc to a line (a sketch line or a body edge it projects, linked) when the line cuts the circle; the preview logs `Sketch Dimension preview: tangent_distance inside 3.00`. A line clear of the circle keeps the gap, without a side.
- **Without a side.** A `tangent_distance` without a side measures the centre's distance minus the radius, also across a line that cuts the circle (a negative value, driven).
- **Made driving.** `sketch.set_driven` with `driven: false`, or `sketch.set_dimension` with a value, on such a driven dimension whose value is negative makes it `inside` first: it then drives the depth, starting from the depth it measures. Its reference parameter becomes its parameter, reading the positive depth; when other parameters use it, the result's `notes` say so ("the dimension now measures how far the circle reaches across the line, a positive value: what uses its value reads that from now on"), with the parameters in the note's detail.

## A full circle's cap past the radius

A `tangent_distance` with `"side": "inside"` on a full circle (not an arc) stores the side of the line its cap is on, `"cap": "left"` or `"right"`, looking along the line from its start to its end. A depth past the radius takes the centre across the line onto that side; the cap stays where it was placed through value edits, undo, redo, a recompute and saving and opening again, where the sketch is set up again from its stored positions and the centre alone does not tell the side.

```json
{"type": "tangent_distance", "circle": "c3", "line": "c1", "side": "inside", "cap": "left"}
```

- **Written** by `sketch.add_dimension` for a new one (the side away from the centre, where it measures when placed; a `cap` given is kept), and by `sketch.set_dimension` or Make Driving for one stored without it: the side whose depth matches the value it holds, so a depth already past the radius keeps the centre where it is. An arc gets none: its middle tells its side.
- **Without `cap`** a full circle's `inside` depth keeps its value and formula and measures on the side away from the centre until its value is next set.
- **A line that comes to run the other way** (a projection made again from an edge that runs the other way, two lines joined into one) turns `cap` over, so the cap stays where it is.

## Tolerances of dimensions

Any sketch dimension, driving or driven, may have a `tolerance` of its own, an annotation's ([Annotations](../topics/annotations.md)), in mm, or in degrees for an angle:

- `{"type": "symmetric", "value": 0.1}`;
- `{"type": "deviations", "upper": 0.1, "lower": -0.05}`;
- `{"type": "limits", "upper": 0.1, "lower": -0.05}`: the same deviations, written as the largest and the smallest size;
- `{"type": "fit", "code": "h6"}`, an ISO 286 fit code; an angle takes none (`a fit code is a length's tolerance`).

`sketch.add_dimension` and `sketch.set_dimension` take it; `null` in the second takes it off. It never moves the sketch, and the distance label of an offset has none. Copies, pasted dimensions and blocks keep it, a radius and diameter switch scales it with the value ([Radius and diameter switched in place](../topics/kinds-of-sketch-dimensions.md#radius-and-diameter-switched-in-place)), and a conversion to a 3D sketch leaves it out and says so. The `sketch` query gives it with `tolerance_text`, its words in the design's length unit, and a drawing view that retrieves the dimension writes it ([The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)). A view retrieves `distance`, `horizontal_distance`, `vertical_distance`, `length`, `radius` and `diameter`, and, only with a tolerance, `linear_diameter` (`Ø`, to the mirror image across the axis), `line_distance` and `point_line_distance`. It retrieves no other kind, with a tolerance or without (angles, `arc_length`, `tangent_distance` and the other tangent distances, `concentric_distance`, `major_radius`, `minor_radius`, `spacing`, those of spline handles and polygon segments).

## Radius and diameter switched in place

`sketch.set_diameter` makes a placed `radius` dimension a `diameter` (`"diameter": true`, the default) or a `diameter` a `radius` (`false`):

```json
{"cmd": "sketch.set_diameter", "sketch": "F1", "dimension": "k3", "diameter": false}
```

The dimension keeps its id, its curve (a circle or an arc), its `text` position and whether it drives; the sketch keeps its size. One undo step, `Make Diameter in Sketch1` or `Make Radius in Sketch1`; switching to what it is already changes nothing; any other kind of dimension is refused ("the dimension is not a radius or a diameter").

- A driving dimension's value is scaled: a plain number by 2 or 0.5 (`10 mm` becomes `20 mm`), an expression wrapped as `2 * (…)` or `0.5 * (…)` (`base + 2 mm` becomes `2 * (base + 2 mm)`), a bare parameter name as `2 * name`. The definition's `"switched": true` says the switch put the factor there: switching back takes off only that factor (`2 * (base + 2 mm)` back to `base + 2 mm`), never one of the user's own (`2 * (w)` typed for a radius becomes `2 * (2 * (w))` and back `2 * (w)`), and never two stacked. A new value set for the dimension (`sketch.set_dimension`) or Make Driven clears it.
- Its `tolerance` is scaled by 2 or 0.5 as the value is, driven or not; a fit code stays.
- What uses the dimension's parameter keeps the value it had, at its own scale. When anything else uses the parameter (another parameter's expression, another dimension or feature, a binding, the form, CAM, a drawing's sketch dimension or dimensional constraint, the configurations), the dimension takes a new parameter of its own with the new value (result `parameters`), and the old one becomes `0.5 * d2` (or `2 * d2`) of it, so that it follows the dimension: with `d1 = base + 2 mm` (10 mm) and `dep = d1 + 5 mm`, the diameter is `d2 = 2 * (base + 2 mm)` (20 mm), `d1 = 0.5 * d2` and `dep` stays 15 mm, and after `base` changes to 10 mm the diameter is 24 mm and `dep` 17 mm. Switching back finds that parameter (the sketch's, not in a slot, its expression exactly `0.5 * d2`), gives it the expression again (`d1 = base + 2 mm`) and makes it the dimension's; the new one goes when nothing uses it. Otherwise the dimension keeps its parameter and name, and a comment such as `Sketch1 radius` follows the kind.
- A parameter that is not the sketch's (a user parameter the dimension uses by name) is never changed, so its other users keep its value: the dimension takes an expression of it of its own (`2 * r`), and switching back uses `r` itself again.
- A driven dimension stays driven and measures the other size; its reference parameter takes the new measure. When something uses the reference, the dimension gets a new reference and the old one becomes `0.5 * d3` of it (a model parameter of the sketch), so that its users keep their scale as the curve changes; switching back makes it the reference again.

In the application: Make Diameter / Make Radius in a placed dimension's context menu, the value editor's R/Ø switch and Preferences › Sketch › Circle and arc dimensions ("Circle and arc dimensions: radius or diameter").

## Placed values follow translated geometry

A dimension's placed value (`text`, set by `sketch.add_dimension` or `sketch.set_dimension_text`) moves with its geometry in every `sketch.drag` and `sketch.move`:

- When every point of the geometry a dimension measures (a point itself, a curve's ends, centre and control points; an equal spacing's dimension, its constraint's) moves by the same offset, within 1e-5 mm, the value moves by that offset. It is the offset the solve made, not the one asked for: a move the constraints hold back carries the value as far as the geometry went, a blocked one leaves it in place.
- A dimension to geometry that stays (a fixed point, projected geometry, a point outside the moved set), or whose geometry changes shape (one end of a line dragged), keeps its value where it is; it goes on measuring and spanning its own references.
- A drag in many steps carries the value by each step's offset. The value is part of the sketch, so the same undo step takes back the geometry and the value, and a saved sketch keeps where it is.
- A rotation (`sketch.move` with `rotate`) turns placed values too: when the geometry a dimension measures turns and moves as one rigid motion (its points keep their places among themselves within 1e-5 mm), the value goes with that motion, about the same centre by the same angle, so it keeps its place beside the geometry, also a value dragged by hand. As with an offset, the motion is the one the solve made. A dimension of a single point (a circle's diameter or radius) turns its value by the rotation when its point is among the moved ones and went where the rotation puts it, also when the circle turns about its own centre; held elsewhere, the value moves by the point's offset. A dimension to geometry that stays, or whose geometry changes shape, keeps its value where it is, as for an offset. `copy` leaves the original geometry and its values as they are; the copies get no dimensions.
- Other drags and moves only translate placed values: a drag that happens to turn a line about one of its ends leaves its value in place.
- A linear diameter to a point (a circle's centre) follows the span it draws its arrows on instead of its points: the point and its mirror image across the axis. When that span moves by one offset (or, in a rotation, as one rigid motion), the value goes with it, also when the axis and the point moved by different offsets: a circle slid along its centre line, a centre line pulled aslant while the dimension holds the circle's centre at its distance. A centre line slid along itself leaves the span, and so the value, in place. A linear diameter to a parallel line goes by its points as above.
