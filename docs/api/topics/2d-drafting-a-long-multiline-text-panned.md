# 2D drafting: a long multiline text panned

A multiline text is laid out once per change, not per view: its layout is kept by what it depends on (its text and every field of it, its style's font metrics and look; `laid_mtext`), shared by the renderer and the text's box (picks, the spatial index). A view that asks again for a text it drew before (a pan past the window it holds, another pixel size, an edit of another entity of the text's chunk, another drawing's view of the same text) takes the kept layout; a text changed in any field is laid out once more. The kept layouts are bounded (about 32 MB, the least recently used half dropped past it).

`drafting_view` leaves a text's runs that lie wholly outside the window (their box grown by their height and slant) out of its tile, so a long text's tile holds what the window shows of it; a text that meets the window keeps every run that meets it.

- The `drafting_view` answer carries `laid_out`: how many multiline texts it laid out (those found kept not counted); a view that only draws texts drawn before answers 0. `layouts_made` counts them on the calling thread.

## 2D drafting: a dynamic block's parameters held but not read

Adds to "2D drafting: dynamic block values": `drafting_set_dynamic_value` (and **Dynamic Value**, Grip Edit) naming a parameter node the block holds but MitCad does not decode (by its name, any case) refuses it by that name instead of as a parameter the block has not, nothing changed: an aligned, linear, angular, radial or diametric constraint parameter as `The block's constraints drive “D1” in a form MitCad does not read: it is not set.`, any other (a rotation, point, polar or array parameter, a node whose data did not read in its layout) as `MitCad does not read the block's parameter “Turn”: it is not set.` A name no node has is refused as before (`The block has no parameter “Depth”.`). `drafting_dynamic_blocks` still lists such nodes in `nodes` and counts their classes in `kept`.

Only the horizontal and vertical constraint parameters are decoded and solved: no file MitCad may use holds a node of the other kinds or a block properties table ("Dynamic blocks").

## 2D drafting: Radius, Diameter and Arc Length on a polyline's arc segment

Adds to "Dimensions and dimension styles" and to a polyline's segments: **Radius** (`dim_radius`), **Diameter** (`dim_diameter`) and **Arc Length** (`dim_arc`) take a polyline's arc segment (a vertex's bulge) picked as they take an arc: the segment nearest to where it was picked. Their first prompts are `Arc, circle or polyline's arc segment` and `Arc or polyline's arc segment`; a straight segment picked is refused as `Pick an arc, a circle or a polyline's arc segment.` and `Pick an arc or a polyline's arc segment.`.

Each is tied to the segment (`links`, `at`):

- Radius: its center (10) `{"segment_center": i}`, its point on the arc (15) `{"segment_on_curve": [i, angle]}` (the angle from the arc's center, kept when the radius changes).
- Diameter: both its points on the arc (15 and 10) as `{"segment_on_curve": [i, angle]}`.
- Arc Length: its ends (13, 14) the segment's vertices `{"vertex": i}`, counter-clockwise (a segment of a negative bulge from its end vertex), its center (15) `{"segment_center": i}`.

The dimension follows the polyline moved, stretched or edited by its grips: a vertex moved with the bulge kept changes the arc's center and radius, and the dimension measures it again. A tie whose segment is no longer an arc (its bulge made 0) or no longer there is let go. A point snapped to an arc segment's center ties to it too. A radius or diameter on an arc segment converts into a dimensional constraint on that segment (`drafting_convert_dimensions`: a Radius or Diameter constraint on the polyline's `segment`).
