# `drawing_corners`

Lists the points a click picks on the views of a drawing sheet: the ends of their edges.

A query of [Drawing picks asked again, and a build a cancel stopped](../topics/drawing-picks-asked-again-and-a-build-a-cancel-stopped.md). Asked as `{"query": "drawing_corners", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## In the reference

On a view of 70 bodies with modelled threads a hover asked again took up to 2.35 s with nothing projected: the trace put it in the check of what the view draws near the click. The grids that find lines near a point (`NearLines`) measured every line whose box spans more than 64 cells for every point asked: a thread's line seen from the side, hundreds of them of thousands of points each. Such a line is now kept in the cells its pieces pass through (an arc's chords with their bulge), so a point is offered only the lines that pass near it; what is found near a point is unchanged. A polyline's (a spline's points) is kept there with the segments that pass through the cell, and only those are measured: a hover asked again (bundle check) still took 1.4 s on 2648 edges near the click, each measuring thousands of points of the thread lines near it. The view's hidden lines, which each such edge measured every one of, have a grid of their own, kept with the view's picks. And what a pick works out from the view alone is kept:

- the hidden and tangent lines near a pick are kept in the drawing cache with their grid (`near_lines` now holds the api's own type), not only their projection, whose grid every pick made again;
- with the view's picks (`PickCandidates`): its visible lines' grid, the parts of its automatic centre marks (worked out from every body two or three times on each pick near a centre) and the outlines' extreme points along the view's axes (a pick without a first pick, a held press or a quadrant snap).

A build of a view's picks that a cancel stops (the job preparing them gives way to a snap) keeps what it worked out (by the view's picks' key), and the next build goes on from there. A section's cut lines' ends are matched to the points by where they lie, not each against every candidate.

`MITCAD_DRAWING_TRACE` prints the build's phases (`picks' build:` the bodies' geometry, edges, bend lines, round faces, the curved faces' silhouettes and their outlines, section cuts and their ends, and the five slowest bodies) and the parts of the check of what is drawn near a click (`pick's drawn lines:`). Picks are unchanged.

Dense polylines also index their segments when they span just a few cells. A query for an undrawn edge stops as soon as it finds a visible non-tangent line there, since that line is enough to keep the pick.

## Also described in

- [Edges a detail view's circle cuts](../topics/edges-a-detail-views-circle-cuts.md)
- [Corners and centre lines on drawing views](../topics/corners-and-centre-lines-on-drawing-views.md)
