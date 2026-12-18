# Extrude To Next

. An extrusion's side may end at the first face it meets without a pick: `"extent": {"type": "to_next"}` (one side, with an optional `"taper"`), or a side `{"type": "to_next"}` of `two_sides`. To Object stays for a stopping surface of the user's choice.

```json
{"type": "extrude",
 "profiles": [{"sketch": "F5", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "start": {"type": "offset", "offset": 40}, "flip": true,
 "extent": {"type": "to_next"}, "operation": "new_body"}
```

- **The bodies it ends at**: the participant bodies (all solid and surface bodies of the feature's component when none are listed, mesh bodies left out), a scoped cut's (`cut_scope`) the bodies its scope finds, as a side through all goes past them; at a pattern's copy (Adjust) the bodies as the pattern has made them. Of these only the bodies that reach ahead of the start along the side's direction count: a body that lies wholly behind the profile's plane (the body whose face the sketch lies on, when the extrusion goes out of it) is no target, and To Next never turns round to reach one (a `to_object` side does).
- A part of the profile that starts inside a body runs to where it leaves it. Where the outside of the bodies wraps round one (a body that lies higher than its neighbour, or overhangs), the sweep is parted along the bodies' edges and the outlines of their cylindrical faces seen along the extrusion, so that each part ends at its own first face; the outlines of other curved faces (spheres, cones, splines) are not used for that, and such a body's outside wrapping round it can still read as a part without an end.
- **Recomputed with the bodies**: the feature reads all bodies it may end at; an edit of one (a block made higher) recomputes the extrusion up to the new faces. It is saved as `{"type": "to_next"}`; nothing of the faces it found is stored.
- **Errors**: a part of the profile that meets no face ahead fails the feature with `To Next finds no face ahead of a part of the profile: each part of the profile must meet a face of the bodies in the extrusion direction; flip the direction, leave that part out of the profiles or choose another extent`; no bodies, `To Next needs a body to end at: there are no bodies`; bodies only behind the start, `To Next finds no body ahead of the profile in the extrusion direction; flip the direction or choose another extent`. A start object is refused (`an extrusion To Next starts at the profile plane or an offset from it, not at an object`); `symmetric` has no To Next, and `wrap` and a sketch on a curved face go a distance only, as before.
- **A body face as the profile** (`profile_face`) takes To Next alike, along the face's outward normal or its `direction`.

The Extrude panel offers it as **To Next**, the last of **Extent** and **Extent 2** (not with **Symmetric** or a **Start** of **Object**).
