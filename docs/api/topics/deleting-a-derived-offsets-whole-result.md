# Deleting a derived offset's whole result

GitHub mitcad/. A derived offset (one of a chain with a spline or an ellipse, whose curves the sketch computes from the source after every solve, `derived` in the record) could not be deleted from its sketch: `sketch.remove` refused each of its curves and points on its own, also when the request named all of them, so that after reopening the sketch the only ways out were deleting the offset by its id or Convert to Unlinked Sketch Geometry.

`sketch.remove` now has two paths for an offset's curves:

- The points picked with them go with the curves, unless a curve outside the result still uses one, which then stays. What goes with deleted curves goes as for any curve (`drop_entities`): their constraints and dimensions (a point held on a result with a Coincident, stays where it is, free), their helper lines. The source, the sketch's other geometry and the other side of a Two Sides or Symmetric offset stay; that side is an offset to one side from then on (its `pair` goes, as when its other side is removed another way).
- **A part of it picked** (some of its curves, or only points it computes): refused, nothing changes, in words that say how to delete it: `… follows offset k6; select all of the offset's curves to delete them together, or use Convert to Unlinked Sketch Geometry` (the app shows `A curve follows an offset; …`).

Unchanged: `sketch.remove` of the offset by its id (`k6`) leaves its curves as plain sketch geometry; Convert to Unlinked Sketch Geometry frees them; an exact offset's (lines, arcs and circles) curves are deleted one by one as before, the record going with its last result. The app's Delete (the key, the sketch's context menu, the sketch item list) and Cut send the selection in one `sketch.remove`, so each takes the whole result; Cut copies it first.
