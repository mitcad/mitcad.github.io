# `patch`

Fills sketch regions or a closed loop of a body's edges with new surface bodies.

A feature definition of type `patch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › patch](../topics/feature-definitions.md#patch).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profiles` |  |  |  |  | regions of one sketch, as an extrusion's (a set); each is a new surface body of one planar face `<feature>:patch(<region>)`, its normal the sketch's. |
| `boundary` |  |  |  |  | a closed loop of a body's edges, one new surface body of one face `<feature>:patch`. |
| `sketch_curves` | value | mm |  |  | sketch curves in the loop beside `edges` and `openings`, each entry `{"sketch", "curves"}` (curves of a planar or a 3D sketch, projected ones too, as a boundary surface takes them; `chain` adds the… |
| `stitch` | boolean | mm | `false` | no | (default false): the loop's patch is sewn onto the body of the loop, as a stitch of the two within 0.01 mm, instead of a new body: the body keeps its uid and becomes a solid where the patch closes it… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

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

## In the reference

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

Fills sketch regions or a closed loop of a body's edges with new surface bodies. Patch, [stitch](../topics/feature-definitions.md#stitch) and [thicken](../topics/feature-definitions.md#thicken) are the three features of surface (sheet) bodies beside the [surface modelling](../topics/surface-modelling.md) families, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. Their inputs are any surface bodies: patches, a loft's `surface`, a `delete_face` that leaves the gap open, imported surfaces; mesh bodies are refused ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)). None of the three changes the bodies it reads, but those a stitch sews or a thicken joins, cuts or intersects.

- `profiles`: regions of one sketch, as an extrusion's (a set); each is a new surface body of one planar face `<feature>:patch(<region>)`, its normal the sketch's.
- `boundary`: a closed loop of a body's edges, one new surface body of one face `<feature>:patch`. The loop is one of:
  - `edges`: named edges (every edge a name without `#k` resolves to);
  - `opening`: a loop of the body's free edges (edges of one face only, the open boundary of a surface body, which have no names of their own), the `index`-th (default 0) in the kernel's geometric order of those whose edges bound exactly the faces named in `faces`. The `open_boundaries` of a body are the kernel's (each loop's faces and points along it);
  - `openings`, beside `edges` or alone: free edges as the surface features take them ([Free edges](../topics/surface-modelling.md#free-edges): an opening and the edge nearest each point of `at`, or the edges of `faces`), named and single free edges in one loop, so that a patch can close part of an opening (the fifth example: a wall of an open tube, its top and bottom free edges and its two corners).
- `sketch_curves`: sketch curves in the loop beside `edges` and `openings`, each entry `{"sketch", "curves"}` (curves of a planar or a 3D sketch, projected ones too, as a boundary surface takes them; `chain` adds the curves joined to them; not `reversed`), so that a line across an opening closes part of it with free edges (the last example: two top free edges of an open tube 20 x 10 and a sketch line from corner to corner across its top, a triangle). Their order does not matter; each curve's ends must meet the ends of the loop's edges or of another curve within 0.01 mm (the kernel joins them there). The patch only passes through them (G0, as `edge_continuity` cannot name them); `continuity` is for the edges.
- How the patch meets the face beside each edge: `continuity` `g0` (the default: through the edge), `g1` (tangent to the face) or `g2` (tangent and of the same curvature); `edge_continuity` sets single named edges of the loop otherwise. `g1` and `g2` need the one face beside the edge: an edge between two faces is refused with them (`unsupported: …`). `points` (mm, the component's coordinates) are points the patch passes through.
- Both `profiles` and `boundary` may be given: the regions' bodies first (`<feature>.b0`, …), then the loop's. The body of the loop is not changed.
- `stitch` (default false): the loop's patch is sewn onto the body of the loop, as a [stitch](../topics/feature-definitions.md#stitch) of the two within 0.01 mm, instead of a new body: the body keeps its uid and becomes a solid where the patch closes it (a solid's face taken out by `unstitch` and its body removed, then patched with `stitch`, is a solid again), else a surface body. The patch's face keeps its name `<feature>:patch`.
- Refused when added, in words: neither regions nor a loop (`a patch needs sketch regions or a loop of edges`); `opening` with `edges` or `openings` (`a patch fills its edges or an opening, not both`); a loop without `edges`, `openings` or `opening`, also `sketch_curves` alone (`no edges or opening to fill selected`); `sketch_curves` with `opening` (`a whole opening is a loop by itself; sketch curves close a loop with single edges`); `reversed` curves (`the sketch curves of a patch have no direction`); curves their sketch does not have; points `at` without an `opening`; a continuity of an edge not in `edges` (`edge … has a continuity of its own but is not an edge of the loop`) or two continuities of one edge; a point that is not finite.
- Refused when computed: an opening that is not there (`body F5.b0 (from Stitch1) has no opening along the faces …`, or fewer of them than `index`: `… has 1 openings along the faces …, not 2`); edges that do not close up into one loop; a closed sketch curve (a loop by itself), a curve that meets the loop at one point only, and edges and curves that do not close up into one loop (`the edges and sketch curves of the patch do not close up into one loop`).
- In the application, Patch with sketch curves alone (no edges) says: "Sketch curves alone do not make a patch.
- Patterns and mirrors copy a patch that sews nothing onto a body: [Patterns and mirrors of a Patch or a Boundary Surface](../topics/feature-definitions.md#patterns-and-mirrors-of-a-patch-or-a-boundary-surface).
- The `.solidcraft` import maps SolidCraft's patches onto it ([.solidcraft import](../topics/import-and-export.md#solidcraft-import)).

#### Patch and the corner patches keep their tangency at sharp turns

A `patch` whose loop meets faces at `g1` or `g2`, and the corner patches of fillets and chamfers (setback and blend corners, and the patches that close the pieces of a face a dressup leaves between its own faces), fill their loop with a plate surface that is approximated by a B-spline surface. Next to a sharp turn of a tangent boundary (two tangent edges meeting in line and bending opposite ways) that approximation can turn the face's normal away from the face beside the edge while the plate itself stays tangent. A filling that keeps its tangency is approximated once.

#### Patterns and mirrors of a Patch or a Boundary Surface

A mirror, a rectangular, circular or path pattern, a Pattern at Points or a Table Pattern of `features` that lists a `patch` that sews nothing onto a body (sketch `profiles`, or a `boundary` loop without `stitch`) or a [boundary_surface](../topics/feature-definitions.md#boundary_surface) copies every body the feature made, as it made it: at each copy, each of those bodies moved (or reflected) there is a surface body of its own, in the order the feature made them (a patch of two regions: two bodies per copy, element after element), its faces named after the copy (`F3:inst1(F2:patch(r{…}))`), its material and appearance taken from the body it copies. `compute` `adjust` and `identical` give the same copies: these features leave no tool to build again at a copy's place.

- A Table Pattern's row that changes values the feature takes warns `… cannot be built again with a row's values: its copies keep its own sizes`, as for other features that cannot rebuild their tool.
- Pattern at Points without an `anchor` takes the middle of the boxes of the bodies the feature made; a scaled pattern scales about the centre of its first body.
- A `patch` whose `boundary` has `stitch` changes the body it fills and is refused, in words that point to Bodies: `Patch2 sews its patch onto the body it fills, which a copy of the feature cannot repeat: to copy that body with its patch, choose Bodies as the type and select the body`. Other features that make bodies but leave no tool to repeat are refused with `… cannot be patterned or mirrored as a feature: a … has no tool body to repeat; to copy what it made, choose Bodies as the type and select its bodies`; a feature that makes no body is refused with `… has no tool body` (`a hole has no tool body`).
- `bodies`, `faces` and `components` objects, the copies of solid features and of a surface loft, and the body a stitched patch sews are copied as their own sections say.
