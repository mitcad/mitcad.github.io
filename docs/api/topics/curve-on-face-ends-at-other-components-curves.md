# Curve on Face: ends at other components' curves

It is linked as the face of another component's body is (`links`), through the occurrence it was picked at:

```json
{"type": "curve_on_face", "face": {"body": "F2.b0", "face": "F2:end(...)"},
 "points": [[20, 10, 20], [40, 30, 20]],
 "start": {"condition": "tangent", "curve": {"spatial_sketch": "F1", "curves": ["c3"]}},
 "datum_links": {"F1": {"source": "O1"}}}
```

- `links` (by body, as before): the face's body, and now also the body of the edges (`{"body", "edges"}`) or of the vertex an end meets. Read in its component and moved into the curve's coordinates.
- `datum_links` (new, by feature, as a construction point's): the sketch, 3D sketch, construction point or curve feature (`{"feature": "F3"}`) whose curve or point an end meets. Its curves and points are moved into the curve's coordinates by the link's placements (a sketch's or 3D sketch's pieces moved whole, a curve feature's as a linked Intersection Curve's, a sketch point and a construction point as a construction feature's datum references).
- Each link is `{"source": <occurrence path>, "target": <where the curve's component is seen>}`, the root's empty path left out, as everywhere.
- Left out when empty, so a curve without such ends (every file of before) reads and writes as it did.

At each recompute the link's placements are read again, so the end follows the other component's curve when that curve changes and when its occurrence moves or turns (the place, the direction and the curvature vector moved together); the nearer end of the curve is chosen in the curve's coordinates. Without the link a sketch or curve feature of another component is refused as before (`… is in Rail; a feature of Root cannot use it`), and a body of another component fails as before.

Refused by the definition's check: a `links` body that is neither the face's nor that of an edge or a vertex an end meets (`the curve on a face links a body that is not the one of its face or of an edge or a vertex its ends meet`); a `datum_links` feature no end meets (`the curve on a face links F7, which none of its ends meets`). The document's component check takes `datum_links` as a construction feature's: the link must lead to the feature's component.

The links are carried wherever links are: copy and paste and patterns of components (the datum links mapped as a construction point's), Move to Component and reparenting, Replace Component's picks (the feature map `datum_links`), the occurrence and policy lists, the Browser's geometry links, and Save Component as Design: a body outside is frozen as the face's is; an end at a sketch, construction point or curve feature outside is let go, free at its fit point (listed as a cut reference), and replacing a component by a link is refused while an end meets a sketch or curve in it, as for a construction feature.
