# Drafts about fixed edges, holes that end on their object

A draft takes `fixed_edges`, one straight edge per drafted face in the order of `faces`, each an edge of its face:

```json
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(…)", "F2:side(…)"],
 "plane": "xy", "angle": 0.0524,
 "fixed_edges": ["E{F2:side(…)|F2:end(…)}", "E{F5:end(…)|F2:side(…)}"]}
```

Each face then turns about its own fixed edge, not about the plane, until it makes `angle` with the pull direction, so the edges may lie at several heights along the pull direction or lean out of the plane square to it; the plane (and `flip`) give only the pull direction. Such a draft has one angle: not `symmetric`, no `angle2`, no `offset`. Errors: "a draft about fixed edges needs one fixed edge for each drafted face", "a fixed edge of the draft does not lie on its drafted face", "… must be straight", "… runs along the pull direction". Without `fixed_edges` the draft is as before.

A hole up to an object takes `"follow": true` in its extent:

```json
{"type": "hole", "…": "…", "flat": true,
 "extent": {"type": "to_object", "object": {"type": "face", "body": "F2.b0",
            "face": "F7:side(…)"}, "follow": true}}
```

The hole then ends on the object, a plane or a planar face continued past its edges, instead of flat where its axis meets it: it runs past the object and is cut off by it, its end face (`hole<i>.tip`) lying on the object even where the object is not square to the hole (a drafted wall), so no wedge is left under it. There is no drill point. Only round, straight holes (simple, counterbore, countersink, counterdrill) end so: "a hole that ends on its object is round and straight: no press fit, taper, print shape, nut pocket or print bridging", and "a hole ends on its target only where the target is a plane or a planar face".

The `.ipt` import uses both: a face draft whose fixed edges lie at several heights, and a flat hole up to a planar face.
