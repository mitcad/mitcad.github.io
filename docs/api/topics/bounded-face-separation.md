# Bounded face separation

The `measure` query accepts optional `"face_range": true` with two face selections `a` and `b`. Without it the existing result is unchanged. With it, `between.maximum_distance` is either the exact **symmetric Hausdorff distance**, in mm, or `null` when that maximum is unavailable. This is the largest nearest-face gap in either direction: `max(max(p in A) min(q in B) |p-q|, max(q in B) min(p in A) |p-q|)`. It is not the largest distance between an arbitrary pair of points. Matching parallel plates therefore have the same minimum and maximum, without including a plate's diagonal.

The maximum is currently supported for two bounded convex planar polygon faces, each having one closed wire of straight edges and no holes. Distance to a convex face is convex, so a polygon's vertices contain its maximum. Curved, concave, holed or unresolved/multi-piece faces return `null` for this optional maximum; no sampled or supporting- plane substitute is used. The ordinary exact `between.distance` and closest points remain available even when the maximum is unavailable. Missing `b` and non-face selections are refused.

Both faces are resolved with their occurrence placements, just as the ordinary measure query. Supporting planes that intersect outside the selected faces do not turn the bounded minimum into zero; touching or intersecting bounded faces do have minimum zero. Existing `offset` still means perpendicular separation of parallel supporting planes. The idle selection card requests this query automatically for exactly two faces.

The selection UI test covers both Qt layouts, unchanged picks after a placement edit, document units, unavailable maxima, one-face selection and clearing.
