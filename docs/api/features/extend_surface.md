# `extend_surface`

The surface body's faces extended past free edges (`edges` by name, or `openings`), by `distance` (mm, along the surface) or up to an object (`to`); a negative `distance` sets the boundary back…

A feature definition of type `extend_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › extend_surface](../topics/feature-definitions.md#extend_surface).

## Fields

The section below describes its fields.

## Example

```json
{"type": "extend_surface", "body": "F3.b0", "openings": [{"faces": ["F3:side(c1)"]}],
 "distance": 2, "mode": "natural"}
{"type": "extend_surface", "body": "F3.b0", "edges": ["E{…}"], "distance": -2}
{"type": "extend_surface", "body": "F3.b0", "openings": [{"faces": ["F3:side(c1)"]}],
 "to": {"sketch": "F5", "curves": ["c1"]}, "mode": "tangent"}
```

## In the reference

```json
{"type": "extend_surface", "body": "F3.b0", "openings": [{"faces": ["F3:side(c1)"]}],
 "distance": 2, "mode": "natural"}
{"type": "extend_surface", "body": "F3.b0", "edges": ["E{…}"], "distance": -2}
{"type": "extend_surface", "body": "F3.b0", "openings": [{"faces": ["F3:side(c1)"]}],
 "to": {"sketch": "F5", "curves": ["c1"]}, "mode": "tangent"}
```

The surface body's faces extended past free edges (`edges` by name, or `openings`), by `distance` (mm, along the surface) or up to an object (`to`); a negative `distance` sets the boundary back instead ([Extend: a setback and To Object](../topics/feature-definitions.md#extend-a-setback-and-to-object)). The body keeps its id and its faces their names: each extended face stays one face; the faces are sewn again where they meet.

- A face is extended where it is bounded by its surface's parameter range only (four sides, no holes), and each edge must run along a side of that range (`unsupported: …` otherwise), except a planar face trimmed inside its plane and, with `natural`, a curved face trimmed inside its surface's range (below). `tangent` and `curvature` refuse a curved face trimmed inside its range or an edge that does not run along a side of it. Extending a whole periodic surface onto itself fails.
- Refused: no edges (`no edges selected`); both `distance` and `to` (`Extend takes a distance or an object to extend up to, not both`) or neither (`Extend needs a distance or an object to extend up to`); a distance of 0 (`the extension must not be zero (a negative one sets the boundary back), got 0`); the body itself as the object (`a surface cannot be extended up to itself`); a solid (`body … is a solid; Extend extends surface bodies`).

Inputs and the family's tests: [Surface modelling](../topics/surface-modelling.md).

#### Extending a trimmed plane

A planar face trimmed inside its plane (any outline, e.g. a wall cut at a slant) is extended past straight edges of any direction: the plane continued away from the face up to the line `distance` from each edge and parallel to it, joined to the face as one face (every mode alike); past a curved edge of such a face it takes the path past trimmed boundaries (below). The extension's sides continue the face's neighbouring edges (their tangents at the shared vertices, as straight lines), so a face cut at a slant keeps its outline; where the neighbour is picked too, the two end lines meet in a mitre and the corner is filled. A side is square to its edge where the neighbour cannot be continued: it turns back into the face (a reflex corner) or meets the end line at less than 15 degrees, or the strip's two sides would cross before the end line.

#### Extending past trimmed boundaries

With `natural`, a curved face trimmed inside its surface's parameter range (the rounded corners of an offset shell's outer rim), or an edge that does not run along a side of that range, is extended so: the surface is continued as it runs (an analytic surface is itself, a B-spline or Bezier its end spans' polynomials carried on exactly, an offset surface the offset of its basis continued; a sphere stops at its poles, `unsupported: extend past where the face's surface ends`), and from each point of a picked edge a geodesic of the surface runs square to the edge for `distance`: the new end edge goes through their ends. The face keeps its other edges, so its trims elsewhere stay; the sides of a run of picked edges continue the face's neighbouring edges along the surface (square to the edge where the planar path's sides are square), and picked edges of one face that meet at a corner meet in a mitre (an inner corner, or one of less than 30 degrees, is `unsupported`). A planar face trimmed inside its plane takes this path past a curved edge, in every mode (the plane continues as itself). Faces extended along their sides and faces extended this way are sewn together; where the far corners of two neighbouring faces' extensions lie apart by up to 0.01 mm (two surfaces tangent along their shared edge, each continued its own way), the sewing takes that gap.

#### Extend: a setback and To Object

- **Setback** (`distance` < 0): a strip as wide is taken off each face along its picked edges, measured along the face's own surface (the surface is kept, so `mode` does not matter). From each point of a run of picked edges a geodesic square to the edge, into the face, ends on the strip's inner boundary. Two picked edges that meet have their inner boundaries meet at the mitre (a corner sharper than 15 degrees each way is refused). At a run's end, where the face's neighbouring edge comes into the strip at 15 degrees or more, the inner boundary runs on until it leaves the face (the strip ends along the neighbour); where the neighbour runs on beside the edge's line or turns away, the strip ends square to the edge. The face is split along those curves (`BRepAlgoAPI_Splitter`) and the pieces bordering the picked edges are left out; the body keeps its id, its faces their names, and its faces are sewn again. Refused in words: a strip as wide as the face or wider (`nothing of the face would be left`), one that would cut the face into separate pieces, an inner boundary that would fold over itself (wider than a curved edge allows), strips along neighbouring picked edges that overlap past one of them, and an inner boundary that does not reach the face's boundary beside the edges.
- **To Object** (`to`, without `distance`): a reference ([`GeomRef`]): sketch curves of a planar sketch (`{"sketch", "curves"}` or `{"sketch", "curve"}`), an edge (`{"body", "edge"}`), a face (`{"body", "face"}`), a body (`{"body"}`, its faces; not the extended body itself) or a plane (an origin or construction plane, a fixed plane). Each face is extended as a positive distance extends it, in `mode`, far enough to pass the object (the farthest a point of the picked edges lies from it, a quarter more and 1 mm, doubled up to three times while it does not bound every face's continuation), then cut where the object meets the extended face, and the piece holding the face kept.
  - Curves and edges cut it where they fall onto it along its normals (`BRepOffsetAPI_NormalProjection`, within the face). A curve or edge that lies on the face's surface already (within the tolerances) cuts it as it is, the splitter using its parts within the face, as the projection follows a curve within the face's parameters only from where it finds it and does not carry it across a periodic surface's seam. A closed curve off a cylinder that runs across the seam is projected, and may be refused so.
  - Faces and planes cut it where they cross it.
  - Refused in words: an object that does not meet a face's continuation, one that meets only part of it (the surface would run on past it beside it) and one that crosses the face itself; an edge that gives no curve (`the edge … to extend up to gives no curve on body …`).
  - The kernel's `extend_surface_to` (`ExtendTarget`: curves in model space, the named faces of a body, or a plane). The object is a reference of the feature, so moving it recomputes the extend, and a face or edge that is gone fails it as any missing reference does.
