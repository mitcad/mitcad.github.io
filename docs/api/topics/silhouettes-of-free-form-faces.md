# Silhouettes of free-form faces

An outline the face hides in part is one curve, not its seen and hidden pieces.

See also [Drawing picks asked again](../topics/picks-on-drawing-views.md#picks-kept-between-picks).

## What a drawing view draws near a click

A pick asked again on a view spends nearly all of its time in what the view draws near the click (the trace's `drawn`):

- Each edge and edge point near a click is asked whether it lies there on a hidden or tangent line the view does not draw. What is asked of an edge's point depends on that point alone, and the ends of the edges that meet at a corner are one point: each place is asked once per click, its answer kept for the others there (a round face's, which depends on its outlines, is asked for each). The trace's `pick's drawn lines` line gives the edges and the places.
- A plain click keeps only what the view draws: the lists that decide it (the edges seen end on, the rims, the seams on a drawn line, and those edges on a line not drawn, grouped so) are looked up by a pick's body, edge and face, so a candidate is compared only with the picks it can equal. The trace's `pick among` line gives that part of the `drawn` time.
