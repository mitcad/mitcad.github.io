# Save as Component: a Move/Copy frame's own references stay parametric

Follow-up of "Move/Copy frames in other components, offset and angle". `save_component_as_design` (and its query) handles a frame of `frame_to_frame` that has a reference picked outside the saved component this way:

- **Nothing of it inside** (a `coordinate_system` picked outside, or a point and axes all outside, or a point outside with its axes left out): the frame is fixed whole where it is at the timeline marker, as before: a fixed plane with its X, its flips folded in, its `offset` and `angle` kept.
- **A point and axes partly inside**: only the references outside are fixed, in the feature's component's coordinates, without their occurrence paths: the `origin` as a fixed point (`{"point"}`) where it is now, a `z_axis` or `x_axis` as a fixed axis (`{"origin", "direction"}`) along the direction it gives the frame now (a straight edge pointing away from the frame's origin as it is now), before the flips. The references inside, the flips, the offset and the angle stay as they are, so the frame still turns and moves with the saved component's own geometry in the new design.
- **Listed** in `references`: each reference outside once, `kind` `point` for a coordinate system or an origin and `axis` for an axis, `frozen` true (false, and the reference left as it is, when it cannot be found at the timeline marker).

Code: `freeze_points`, `frame_now`, `frame_parts_now` and `transforms_into`.
