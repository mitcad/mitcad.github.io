# `analyses`

Lists the analyses kept in the design, such as section analyses, with their definitions, their visibility and where their planes are at the timeline marker.

A query of [Commands › Analyses](../topics/commands.md#analyses). Asked as `{"query": "analyses", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- The plane is a [plane reference](../topics/references-to-geometry.md) (origin plane, construction plane, planar face, fixed plane); `add_analysis` and `edit_analysis` refuse one that is no plane at the marker, and other fields than these.
- A path that does not own the referenced face or datum is refused.
- `add_analysis` and `edit_analysis` refuse a non-zero `angle` without an `axis`, and an axis along the plane's normal; an analysis whose axis cannot be found at the marker gets the `analyses` query's `error` and cuts nothing, as a plane that cannot be found.
- A face that is neither planar nor round about an axis, or an edge that is neither straight nor circular, is refused; an analysis whose face or edge is gone at the marker gets the `analyses` query's `error`, as a plane that cannot be found.

## In the reference

Section analyses, print analyses, draft analyses, point cloud deviations, minimum radius analyses (Minimum radius analysis), minimum distances (Minimum distance), accessibility analyses (Accessibility analysis) and interference checks (Interference checks kept in the document) kept in the document: the browser's Analysis folder; also thickness analyses (Thickness analysis, `"type": "thickness"`, default name `Thickness<n>`).

| Command | Fields | Result |
|---|---|---|
| `add_analysis` | `def`, `name` (the next free `Section<n>`, `Print<n>` for a print analysis, `Draft<n>` for a draft analysis, `Deviation<n>` for a point cloud deviation, `MinRadius<n>` for a minimum radius analysis, `MinDistance<n>` for a minimum distance, `Accessibility<n>` for an accessibility analysis or `Interference<n>` for an interference check, when left out) | `name`; undo step `Add Section1`. It is shown and the others are hidden; an interference check is never shown and leaves the others as they are |
| `edit_analysis` | `name`, `def`, `visible` (optional: true shows it and hides the others, false hides it; as it was when left out; true is refused for an interference check) | undo step `Edit Section1` unless nothing changes |
| `set_analysis_visible` | `name`, `visible` | undo step `Show Section1` / `Hide Section1` unless nothing changes; showing hides the others. Showing an interference check is refused in words, hiding it changes nothing |
| `rename_analysis` | `name`, `new_name` | undo step `Rename Section1` |
| `delete_analysis` | `name` | undo step `Delete Section1` |

A `def` is `{"type": "section", "plane": <plane reference>, "offset": mm, "flip": bool}` (`offset` default 0, `flip` default false): the bodies cut at `plane` moved by `offset` along its normal, the side the normal points to cut away; `flip` reverses the normal. The plane is a [plane reference](../topics/references-to-geometry.md) (origin plane, construction plane, planar face, fixed plane); `add_analysis` and `edit_analysis` refuse one that is no plane at the marker, and other fields than these.

An optional `occurrence` is the selected plane's UID path from the design root, for example `"O1/O3"` (empty for the root). Component-owned faces and construction planes are transformed through that path into design coordinates before applying the offset. Flip reverses only the normal, after offsetting, and leaves the physical plane in place. Without a path, older analyses infer a component's unique placement; repeated components require an explicit path. A path that does not own the referenced face or datum is refused. Fixed planes and origin planes without a path remain in design coordinates.

`{"query":"section_plane","plane":<reference>,"occurrence":"O1/O3", "offset":-5,"flip":false}` resolves the same definition without adding an analysis. It returns design-space `origin`, `normal`, and the resolved `occurrence`; the optional fields have the same defaults as an analysis.

A section can be turned by an angle about an axis: `angle` (radians, default 0, not written when 0), `axis` (a line reference: a straight edge, a sketch line, a construction axis or an origin axis) and `axis_occurrence` (the axis' UID path from the design root, as `occurrence` is the plane's; inferred and checked the same way). The picked plane is first turned rigidly by `angle` about the axis, right-handed about the axis' direction, in design coordinates after both occurrence paths; then it is moved by `offset` along the turned normal; `flip` then reverses only the normal. An axis with angle 0 leaves the plane as it is. `add_analysis` and `edit_analysis` refuse a non-zero `angle` without an `axis`, and an axis along the plane's normal; an analysis whose axis cannot be found at the marker gets the `analyses` query's `error` and cuts nothing, as a plane that cannot be found. The `section_plane` query takes the same three fields and then also returns `axis` (`{"origin", "direction"}` in design coordinates) and the resolved `axis_occurrence`. Drawing section views cut by a Section Analysis follow its angle.

The `analyses` query lists them in the order added: `name`, `type`, `visible`, the `def`'s fields, and `section`: {`origin`, `normal`} (the plane in design coordinates at the marker, offset and flip applied; the origin is the plane's origin, see [References to geometry](../topics/references-to-geometry.md)), or `error` when the plane cannot be found there (a face of a body that is gone or rolled back). A face reference follows the model by its topological name, as features' do.

A `def` of `"type": "print"` is a print analysis: its bodies, bed face and settings, and in the `analyses` query `down` (the print direction at the marker) or `error` (a body or the bed face is gone).

A `def` of `"type": "draft"` is a draft analysis (default names `Draft1`, `Draft2`, …): its bodies, pull direction, flip and angle, and in the `analyses` query `pull_direction` (the unit pull at the marker) or `error` (a body or the pull reference is gone).

A `def` of `"type": "point_cloud_deviation"` is a point cloud deviation (default names `Deviation1`, …): its cloud, body, faces, tolerance, sample count, sign and colour limit, and in the `analyses` query `error` while its cloud or body is gone.

A `def` of `"type": "minimum_distance"` is a minimum distance (default names `MinDistance1`, …): its two selections' picks and its clearance, and in the `analyses` query `error` while a picked body or component is gone.

A `def` of `"type": "accessibility"` is an accessibility analysis (default names `Accessibility1`, …): its bodies, method, direction or plane, flip, tool radius and obstacles, and in the `analyses` query `approach` (where the tool comes from at the marker) or `error` (a body, the reference or an obstacle is gone).

A `def` of `"type": "zebra"`, `"curvature"`, `"isocurve"` or `"environment"` is a surface quality analysis (default names `Zebra1`, `Curvature1`, `Isocurves1`, `Environment1`): its bodies and faces and its settings, and in the `analyses` query a Zebra's `stripe_direction`, or `error` while a body or the direction is gone.

- At most one analysis is shown at a time: one section cuts the bodies. Showing one hides the others, also in a file read with several shown (the first shown stays).
- Analyses change no geometry and recompute nothing. They are saved in the design file (`"analyses": [{"name", "visible" (only when false), "type", "plane", "occurrence" (when supplied), "offset", "flip"}]`, left out when there are none; files without it have none), and the comparison of versions lists them by name.

#### A section through a pick

`plane` also takes one face or edge that places a plane, stored as the reference (with its `occurrence`) so that the section follows the model:

- **a cylindrical face** (also a conical or toroidal one: a hole, a boss, a countersink, a fillet): the plane contains the face's axis;
- **a circular edge or arc**: the plane contains the circle's axis (through its center, along its normal);
- **a straight edge**: the plane passes through the edge's midpoint, normal to the edge (its normal runs from the edge's start to its end).

For the first two the axis points along its largest component (as an [axis reference](../topics/references-to-geometry.md)) and the plane's turn about it starts at the first of the origin planes XY, XZ and YZ (of the reference's component) whose normal is at least 45 degrees from the axis: that normal, made square to the axis, is the plane's. For an axis along a model axis this is the first origin plane that contains it (XZ for a hole along Z, XY for one along X or Y); it never depends on the view. `angle` then turns the plane about that axis without an `axis` field (an `axis`, when given, is used instead); `offset` and `flip` work as for any plane. A straight edge's plane needs an `axis` for an angle, as a plane does. The `section_plane` query returns the picked axis as `axis` (without `axis_occurrence`), so that a panel can draw the Angle's ring about it. A face that is neither planar nor round about an axis, or an edge that is neither straight nor circular, is refused; an analysis whose face or edge is gone at the marker gets the `analyses` query's `error`, as a plane that cannot be found.

## Also described in

- [Curvature comb: 3D sketch curves, tightest bends, a radius limit and a reading](../topics/curvature-comb-3d-sketch-curves-tightest-bends-a-radius-limit-and-a-reading.md)
- [Symmetry Check](../topics/symmetry-check.md)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Print analysis](../topics/print-analysis.md)
- [Draft analysis](../topics/draft-analysis.md)
- [Point clouds › Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation)
- [Minimum radius analysis](../topics/minimum-radius-analysis.md)
- [Minimum distance](../topics/minimum-distance.md)
- [Surface quality analyses](../topics/surface-quality-analyses.md)
- [Accessibility analysis](../topics/accessibility-analysis.md)
- [Interference checks kept in the document](../topics/interference-checks-kept-in-the-document.md)
- [Thickness analysis](../topics/thickness-analysis.md)
