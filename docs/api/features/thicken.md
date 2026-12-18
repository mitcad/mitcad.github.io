# `thicken`

Three features of surface (sheet) bodies, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence: a patch fills sketch regions or a closed loop of a body's edges…

A feature definition of type `thicken` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Patch, Stitch and Thicken](../topics/patch-stitch-and-thicken.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F3.b0"
    ],
    "operation": "new_body",
    "participants": [],
    "symmetric": false,
    "thickness": 2,
    "type": "thicken"
  }
}
```

## In the reference

Three features of surface (sheet) bodies, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence: a patch fills sketch regions or a closed loop of a body's edges with new surface bodies, a stitch sews bodies' faces into one body, a thicken makes surface bodies solid. Their inputs are any surface bodies: patches, a loft's `surface`, a `delete_face` that leaves the gap open, imported surfaces; mesh bodies are refused (Mesh bodies in surface operations). None changes the bodies it reads but those a stitch sews or a thicken joins, cuts or intersects.

### patch

```json
{"type": "patch", "profiles": [{"sketch": "F1", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
{"type": "patch", "boundary": {"body": "F5.b0", "edges": ["E{F5:end(r{c1})|F5:side(c1)}", "..."],
 "continuity": "g1", "edge_continuity": [{"edge": "E{…}", "continuity": "g0"}],
 "points": [[10, 10, 24]]}}
{"type": "patch", "boundary": {"body": "F5.b0", "opening": {"faces": ["F3:patch(r{c1})", "F4:side(c2)"], "index": 0}}}
{"type": "patch", "boundary": {"body": "F2.b0", "opening": {"faces": ["F2:side(c1)", "F2:side(c2)", "F2:side(c3)", "F2:side(c4)"]}, "stitch": true}}
{"type": "patch", "boundary": {"body": "F2.b0", "edges": ["E{F2:side(c4)|F2:side(c1)}", "E{F2:side(c1)|F2:side(c2)}"],
 "openings": [{"opening": {"faces": ["F2:side(c1)", "F2:side(c2)", "F2:side(c3)", "F2:side(c4)"]}, "at": [[10, 0, 5]]},
              {"opening": {"faces": ["F2:side(c1)", "F2:side(c2)", "F2:side(c3)", "F2:side(c4)"], "index": 1}, "at": [[10, 0, 0]]}]}}
{"type": "patch", "boundary": {"body": "F2.b0",
 "openings": [{"opening": {"faces": ["F2:side(c1)", "F2:side(c2)", "F2:side(c3)", "F2:side(c4)"]}, "at": [[10, 0, 5], [20, 5, 5]]}],
 "sketch_curves": [{"sketch": "F3", "curves": ["c1"]}]}}
```

- `profiles`: regions of one sketch, as an extrusion's (a set); each is a new surface body of one planar face `<feature>:patch(<region>)`, its normal the sketch's.
- `boundary`: a closed loop of a body's edges, one new surface body of one face `<feature>:patch`. The loop is `edges` (named edges; every edge a name without `#k` resolves to) or `opening`: a loop of the body's free edges (edges of one face only, the open boundary of a surface body, which have no names of their own), the `index`-th (default 0) in the kernel's geometric order of those whose edges bound exactly the faces named in `faces`. The `open_boundaries` of a body are the kernel's (each loop's faces and points along it). Beside `edges` (or alone), `openings` adds free edges as the surface features take them ([Free edges](../topics/surface-modelling.md#free-edges): an opening and the edge nearest each point of `at`, or the edges of `faces`): named and single free edges in one loop, so that a patch can close part of an opening (the second example: a wall of an open tube, its top and bottom free edges and its two corners).
- `sketch_curves`: sketch curves in the loop beside `edges` and `openings`, each entry `{"sketch", "curves"}` (curves of a planar or a 3D sketch, projected ones too, as a boundary surface takes them; not `chain` or `reversed`), so that a line across an opening closes part of it with free edges (the third example: two top free edges of an open tube 20 x 10 and a sketch line from corner to corner across its top, a triangle). Their order does not matter; each curve's ends must meet the ends of the loop's edges or of another curve within 0.01 mm (the kernel joins them there). The patch only passes through them (G0, as `edge_continuity` cannot name them); `continuity` is for the edges.
- How the patch meets the face beside each edge: `continuity` `g0` (the default: through the edge), `g1` (tangent to the face) or `g2` (tangent and of the same curvature); `edge_continuity` sets single named edges of the loop otherwise. `g1` and `g2` need the one face beside the edge: an edge between two faces is refused with them (`unsupported: …`). `points` (mm, the component's coordinates) are points the patch passes through.
- Both may be given: the regions' bodies first (`<feature>.b0`, …), then the loop's. The body of the loop is not changed.
- `stitch` (default false): the loop's patch is sewn onto the body of the loop, as a `stitch` of the two within 0.01 mm, instead of a new body: the body keeps its uid and becomes a solid where the patch closes it (a solid's face taken out by `unstitch` and its body removed, then patched with `stitch`, is a solid again), else a surface body. The patch's face keeps its name `<feature>:patch`.
- Refused: neither regions nor a loop; `opening` with `edges` or `openings`; points `at` without an `opening`; a continuity of an edge not in `edges`; an opening that is not there (`body F5.b0 (from Stitch1) has no opening along the faces …`, or fewer of them than `index`); edges that do not close up into one loop; `sketch_curves` without `edges` or `openings` (`no edges or opening to fill selected`) or with `opening` (`a whole opening is a loop by itself; …`), `reversed` curves, curves their sketch does not have; when it is computed, a closed curve (a loop by itself), a curve that meets the loop at one point only, and edges and curves that do not close up into one loop (`the edges and sketch curves of the patch do not close up into one loop`).

### stitch

```json
{"type": "stitch", "bodies": ["F2.b0", "F4.b0", "F6.b0"], "tolerance": 0.01}
```

The bodies' faces sewn together where their edges meet within `tolerance` (mm; 0 for the kernel's own precision, 1e-6 mm). The first body keeps its uid and becomes the sewn body: a solid where the faces close up (a closed shell), else a surface body; the others are consumed. The faces keep their names. Faces that meet nothing stay as they are, in the same body. Refused: no bodies, a body twice, a negative tolerance. Several bodies none of which is sewn to another, one of them closed (a solid, or a surface without open edges), fail with `the bodies share no open edges to sew; to join solids use Combine`, and the bodies stay as they were: only open edges (a surface body's) are sewn, so solids that touch or overlap, or a solid and a surface body that meet nowhere, are refused, not given as one body of a solid and pieces it does not touch. Solids are joined by `combine` with `"operation": "join"`.

### thicken

```json
{"type": "thicken", "bodies": ["F3.b0"], "thickness": 2, "symmetric": false,
 "operation": "new_body", "participants": []}
```

Each surface body (a solid is refused: `body F2.b0 (from Extrude1) is a solid; Thicken makes surface bodies solid`) becomes solids by a wall `thickness` thick along its faces' normals (their orientations applied), against them when negative, or half of it to each side with `symmetric`. The surface bodies stay, hidden in the step that starts to thicken them (Thicken hides its surfaces). `operation` and `participants` are an extrusion's; a join, cut or intersection without `participants` works on every body but the thickened ones (and mesh bodies). New faces: `<feature>:front(<face>)` on the side the face's normal points to, `<feature>:back(<face>)` on the other, `<feature>:wall(<face>)` along the face's free edges (`#k` several). Refused: a thickness of 0, a body twice, a thickened body among the participants; the kernel fails where the wall does not close up into a solid (a face curved more tightly than the thickness, faces meeting at an inside corner the wall crosses). A surface lofted between two curves that start at one point has a degenerated edge there and thickens. A body whose faces make parts that touch only at points (two fans lofted from sections that meet at an inner joint of each) is thickened part by part, the kernel's offset taking one connected shell at a time, and the parts' solids are joined (parts touching at a point stay solids of their own). With `new_body` (or `new_component`) each surface body becomes one new body holding all its solids, so such a surface's parts stay one body, as the surface was. Symmetric offsets the faces by half the thickness first and thickens that; a face of the half-way offset whose surface is only C0 as a whole (the offset of a surface continuous in its first derivative only where faces meet, as a loft through two smooth sections makes it) is thickened on the part of its surface over the face itself, which the kernel's offset takes.

The `.solidcraft` import maps SolidCraft's patches, stitches and thickens onto these (.solidcraft import).
