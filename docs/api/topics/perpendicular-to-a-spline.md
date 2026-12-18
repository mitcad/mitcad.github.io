# Perpendicular to a spline

Where they meet:

- at a place the line meets already: an end of the spline (clamped knots) or a fit point where an end of the line, or a point held on the line, is; or a point of the line held on the spline by a `coincident`, also between fit points. The relation shares that place (the point's parameter on the spline), so the line turns about it and keeps it through edits of the spline;
- else at a contact of its own: a spline parameter, starting where the spline is nearest to crossing the line at right angles, which the solve keeps on the line too; it follows that crossing as the geometry changes. A relation picked at a place starts at the crossing nearest that place instead (see [Perpendicular to a spline at the picked place](../topics/perpendicular-to-a-spline-at-the-picked-place.md)).

A spline with a circle, an arc or another spline is refused in words ("Perpendicular takes a spline only with a line"); an ellipse, an elliptical arc, a conic and a point are refused as before, their messages now naming splines among what Perpendicular takes. Two lines, a line and a circle or arc, and two circles or arcs are unchanged. Removing the relation removes only it (a `coincident` that holds the contact stays); one undo step adds or removes it whole.

A line of the sketch at right angles to a curve that a derived offset computes (an offset of a chain with a spline or an ellipse, whose curves are not solver unknowns, for instance an offset of a projected spline) runs along the source curve's normal where it meets the exact offset: the offset's tangent there is the source's. A `coincident` of a point of the line on the same result curve gives the place (the solver's `PointOnOffset` parameter); without one the place is free along the part of the source the result comes from, starting where the offset is nearest to crossing the line at right angles, and kept on the line. A round corner arc of such an offset, and a curve other than a line with a result curve, are refused in words. The relation follows the offset's distance and its source.

The sketch overlay draws the symbol at the contact (`perpendicularAt`), and the Perpendicular tool takes a spline with a line (`refusal`).
