# The natural law of a variable fillet

A `variable` fillet size takes a `law`: `level` (the default, left out when written) or `natural`.

```json
{"type": "variable", "start": 5, "end": 10, "start_vertex": "V{…}",
 "mid": [{"position": 0.25, "radius": 6}], "law": "natural"}
```

- `level`: MitCad's smooth law through the start, mid and end radii, level at both ends of the chain (as before; designs saved before keep their shape).
- `natural`: the natural cubic spline of the radii by arc length along the chain: C2, with no bend at the first and the last radius, straight from the start to the end radius where there are no mid radii. The geometry kernel gets it as one law of the whole chain.
- Around a closed chain the law is the periodic one whichever is chosen.

The `.f3d` import gives every variable set `"law": "natural"`: the variable roundings stored in the files run through their radii that way (a test design, a block's edge rounded 5 mm, 6 mm a quarter along and 10 mm: the stored rounding's edges lie within 2 µm of the natural spline, while the level law's rounding was up to 0.195 mm off, its volume 47239.9 mm³ against the stored 47287.7, so the fillet fell back to the stored bodies; its sibling without the mid radius, 5 mm to 10 mm, is straight in the file, where the level law of two radii along one edge removed 757.7 mm³ against the stored 749.4). Sets with mid radii are matched against the history within the plain 0.1 % now, no longer as MitCad's own convention. Where a set is one edge without a tangent chain, the import also gives its `start_vertex`: the vertex at the start point of the file's edge, where the file's start radius is; the set's inputs then count as read. The Fillet panel has no input for the law; editing a fillet keeps the law it was loaded with.
