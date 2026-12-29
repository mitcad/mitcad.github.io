# Trim, Extend, Break and Offset in a 3D sketch

`sketch3d.trim`, `sketch3d.extend`, `sketch3d.break` and `sketch3d.offset` edit the lines, arcs, circles, ellipses, elliptical arcs and splines of a 3D sketch as `sketch.trim`, `sketch.extend`, `sketch.break` and `sketch.offset` edit a planar one's. Each is one undo step. A refusal says why in words and changes nothing. Coordinates are the sketch's own, in millimetres.

```
{"cmd": "sketch3d.trim", "sketch": "F2", "curve": "c8", "at": [50, 0, 40]}
→ {"trimmed": [{"pieces": ["c8"], "ends": ["p26"]}], "entities": [...], "status": {...}, ...}
{"cmd": "sketch3d.trim", "sketch": "F2", "pieces": [
   {"curve": "c8", "at": [50, 0, 40]}, {"curve": "c3", "at": [5, 0, 0]}]}
{"cmd": "sketch3d.extend", "sketch": "F2", "curve": "c14", "at": [0, 50, 20], "to": {"construction": "F1"}}
→ {"extended": "c14", "end": "p13", ...}
{"cmd": "sketch3d.break", "sketch": "F2", "curve": "c14", "at": [0, 50, 10], "mode": "point"}
→ {"pieces": ["c14", "c31"], "ends": ["p30"], ...}
{"cmd": "sketch3d.offset", "sketch": "F2", "curves": ["c20", "c22"], "distance": 5, "toward": [115, -8, 0]}
→ {"made": ["c35", "c37"], "normal": [0, 0, 1], ...}
{"cmd": "sketch3d.trim", "sketch": "F2", "curve": "c8", "at": [50, 0, 40], "preview": true}
→ {"paths": [[[30, 0, 40], [60, 0, 40]]]}
```

| Edit | Result besides the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters`, `notes` and `status` | With `preview` |
|---|---|---|
| Trim | `trimmed`: for each pick `pieces` (the curves left, none for a deleted one) and `ends` (the points at its cuts) | `paths`: each piece that would go, as points along it |
| Extend | `extended`, `end` (the point it ends at now; null when an arc closed into its circle), `reached` (the curve it met) | `paths`: what would be added |
| Break | `pieces` in order along the curve, the curve itself first, and `ends` | `places`: where it would split |
| Offset | `made` and `normal` (the unit normal of the chain's plane) | `paths` of the copies, and `normal` |

- **What cuts a curve.** The places where another curve of the sketch, a reference curve too, comes within the sketch's tolerance of it in space, and the lone points and other curves' ends that lie on it. Curves that only seem to cross in a view do not cut.
- **Trim** removes the piece at the pick, up to the nearest cut on each side. A curve nothing cuts, and a closed one not cut twice, is deleted. The picks of `pieces` are trimmed one after another in one step.
- **The id.** The curve keeps its id on its first piece, so a later feature's path, section or profile that used it keeps working. A trim in its middle and a Break give the other pieces new ids. After a Break the paths and curve lists of later features that name the curve (a Pipe's, a Loft's or Extrude's sections, a Boundary Surface's curves) take every piece in the same step; a chain selection finds them itself.
- **Each piece lies exactly on the old curve.** A cut circle becomes an arc, a cut ellipse an elliptical arc, and a cut fit-point spline a spline by control points.
- **Relations and dimensions** of a piece that goes go with it, and those of a kept piece stay. A dimension of the whole curve goes, said in `notes`. An end made at a crossing is held on the curve that crosses there where the sketch still has a freedom for it. The pieces of a Break stay in line, on one circle, or smooth where they meet.
- **Extend** runs a line on along its line, an arc along its circle, an elliptical arc along its ellipse and a spline straight along its end's tangent, up to the first curve it meets, or up to `to`: a construction plane, a face of any shape, another sketch's plane or one of the sketch's own planes. The new end lies on the plane or face it reached (On Plane or On Face) and follows it.
- **Break** with `crossings` splits the curve at the nearest cuts on either side of `at`; with `point`, or at a named point that lies on the curve, it splits there. A closed curve is broken between two cuts only.
- **Offset** takes a chain of curves joined end to end, or one closed curve, that lies in one plane, and makes the copy in that plane as the planar Offset does. `distance` is read once: above zero it goes to the right of the chain's direction seen against `normal`, out of a circle or an ellipse, or with `toward` to the side of that place. The copy is plain curves, not linked to the source; construction curves give construction curves. A chain in no one plane is refused (`the curves do not lie in one plane, so there is no plane to offset them in: use Offset Curve for a curve on a face`), and so is a lone straight line parallel to none of the sketch's planes.
- **Mirrors and patterns.** A copy or an original that is cut or extended leaves its mirror or pattern, whose copies are plain geometry then, as in a planar sketch; `notes` says so.
- **Refused in words:** reference curves and texts, except as what cuts, and reference curves as Offset's source.

## silhouette_curve

`silhouette_curve` makes the curves on faces where they turn away from a direction (their normal is square to it), or, with an angle, where their draft along it is that angle (an isocline). It is the natural parting line of a body along its pull direction:

```json
{"type": "silhouette_curve", "bodies": ["F2.b0"], "direction": "z"}
{"type": "silhouette_curve", "faces": [{"body": "F1.b0", "face": "F1:side0"}],
 "direction": {"body": "F1.b0", "face": "F1:top"}, "flip": true, "angle": "3 deg"}
```

- `faces`: faces of bodies or surface bodies (`{"body", "face"}`), and `bodies`: whole bodies, every face of each. One of the two at least (`a silhouette curve needs faces or bodies`); a face or a body twice is refused. A mesh body has no surfaces and is refused. They are bodies of the feature's own component.
- `direction`: a reference as a [draft's](../topics/feature-definitions.md#draft) `pull`: an axis, a straight edge or a sketch line, a face or an edge of revolution (its axis), or a plane's normal, a planar face's into its material.
- `flip` (default false, left out when saved): the direction reversed. A silhouette is the same both ways; with an angle it changes the side.
- `angle` (a value, radians as a number; optional, left out: 0): the draft along the direction on the curves: the outward normal makes 90 degrees less this angle with the direction. Positive where the face narrows along the direction, as a positive draft leans it. Between -90 and 90 degrees, neither included.
- **No curve.** A planar face has none, nor a cylinder or a cone along the direction: their draft is the same all over. Where no face has any the feature fails in words (`the faces nowhere turn away from the direction: they have no silhouette along it; pick another direction or other faces`). A sharp edge between a face that leans one way and one that leans the other lies on no such curve and is not made one.
- **Pieces.** Each face's curves are joined where they meet at the faces' shared edges (within 0.01 mm; the ends are put together). The runs come in the order of the faces: as picked, then the bodies', each body's faces in their order, a run at its first piece; the pieces are `F5:curve1`, `F5:curve2`, ... run after run. Where three pieces or more meet the runs end. A curve along an edge that both its faces give is kept once. Several runs are drawn and taken as [Curves in several runs](../topics/curves-in-several-runs.md) says; one run is a [path](../topics/references-to-geometry.md#paths).
- The curves follow the faces when the body changes. They lie on the faces, so Split Face and Trim take them as a tool, and the edges Split Face makes there are a parting line for [Draft from a parting line](../topics/feature-definitions.md#draft-from-a-parting-line).

What it finds is then made exact: on a torus or another surface of revolution about the direction the circle it is, else its points moved onto the exact place on the surface and joined by a cubic B-spline within 1e-7 mm.
