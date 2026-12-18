# Offset's refusal at an inactive Coincident

Follow-up of [Offset across a Coincident at a projected end](../topics/offset-across-a-coincident-at-a-projected-end.md): ends that an inactive point-to-point `coincident` holds still join nothing, and `sketch.offset` still refuses such curves as no chain, but its reason no longer suggests adding a Coincident that is already there.

- When an end of a curve the chain could not reach and an end of a curve it took are held by an existing, inactive point-to-point `coincident` (each as Offset takes it, through `offset_point_aliases`), the refusal reads "the curves are not one connected chain: a curve's end is held at another curve's end by a Coincident constraint that is inactive; turn the constraint on to join them". Its detail for agents names the two points, the two curves and the constraint. This holds wherever the ends lie, as an inactive constraint may let them drift apart.
- Ends without such a constraint keep the reasons of before: a branch, two ends at one place (or within 0.01 mm) on points of their own (a Coincident constraint joins them), or the distance of the nearest end.
