# Holes that end on their object

A hole up to an object takes `"follow": true` in its extent:

```json
{"type": "hole", "…": "…", "flat": true,
 "extent": {"type": "to_object", "object": {"type": "face", "body": "F2.b0",
            "face": "F7:side(…)"}, "follow": true}}
```

The hole then ends on the object, a plane or a planar face continued past its edges, instead of flat where its axis meets it: it runs past the object and is cut off by it, its end face (`hole<i>.tip`) lying on the object even where the object is not square to the hole (a drafted wall), so no wedge is left under it. There is no drill point. Only round, straight holes (simple, counterbore, countersink, counterdrill) end so: "a hole that ends on its object is round and straight: no press fit, taper, print shape, nut pocket or print bridging", and "a hole ends on its target only where the target is a plane or a planar face".

The `.ipt` import writes a flat hole up to a planar face so.
