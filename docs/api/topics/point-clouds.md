# Point clouds

A point cloud is the points of a scan kept in the design as a reference: to model from, and to check a made part against its design with [Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation). It is not a body: no feature refers to it, and it is never exported; the [point cloud tools](../topics/point-cloud-tools.md) align it, filter it into a new cloud and rebuild it as a mesh body (a base feature holding the triangles, which does not refer to the cloud). Inserting, moving, showing, hiding, renaming and deleting one is an undo step that recomputes nothing. The points are embedded in the design file (no path is kept), single precision relative to the cloud's own origin (double precision, the middle of the points' box when they came in), so a scan far from the design's origin keeps micrometre detail. A cloud is placed in a component (the occurrence it is in, from the root) and moved there by a rigid motion: a point's place in the design is the occurrence's transform after the cloud's placement, applied to the origin plus the point.

Files:

| File | Read |
|---|---|
| PLY (any name starting `ply`) | ASCII, binary little-endian and binary big-endian: the `vertex` element's `x`, `y`, `z` (any numeric type) and its colour (`red`/`green`/`blue`, `r`/`g`/`b` or `diffuse_*`; bytes, 16-bit values or 0 to 1 floats); other properties and elements (faces, edges) passed over, also before the vertices |
| XYZ, PTS, TXT | a point per line, `x y z`, then optionally `r g b` (six numbers) or an intensity and `r g b` (seven or more, as PTS writes it); spaces, tabs, commas or semicolons between; `#` and `//` comment lines, a PTS count line and a header line skipped |
| CSV (by a `.csv` name) | a header naming the columns (`x`, `y`, `z`, and `r`, `g`, `b` or `red`, `green`, `blue`, any case and order), else as XYZ |

A point that is not three finite numbers is left out and counted in a warning. A file with more points than `max_points` is thinned evenly (every n-th point, starting with the first) with a warning; a file of more than 1 GB, no points or a damaged PLY header is refused in words, at once, also a PLY element up to the vertices that counts more items than the file has bytes or has items but no properties.

| Command | Fields | Result |
|---|---|---|
| `insert_point_cloud` | `path` (a file) or `data` (its bytes, base64, with `file_name`, which also tells CSV from XYZ), `name` (the next free `PointCloud<n>`), `occurrence` (the component's occurrence path from the root, `"O1/O4"`; the active component's first occurrence when left out, the root while the root is active), `unit` (`mm` default, `cm`, `m`, `in`, `ft`: point cloud files say nothing of their unit), `max_points` (2 000 000; at most 20 000 000) | `name`, `count` (points kept), `file_points` (points in the file), `warnings`. Undo step `Insert PointCloud1`. A name taken is refused |
| `move_point_cloud` | `name`, `rotate` ({`origin` (the component's origin), `axis`, `angle` (degrees)}), `translate` ([x, y, z] mm): turned, then moved, in its component, after its placement | `{}`. Undo step `Move PointCloud1`; a motion that moves nothing is none |
| `place_point_cloud` | `name`, `occurrence` (another component's occurrence path; `""` the root), `reset` (true: back where it came in, no placement) | `{}` |
| `set_point_cloud_visible` | `name`, `visible` | `{}`. Undo step `Show …`/`Hide …` |
| `rename_point_cloud` | `name`, `new_name` | `{}`. The deviations of the cloud follow it |
| `delete_point_cloud` | `name` | `{}`. A deviation of it then says that it is gone |

| Query | Fields | Result |
|---|---|---|
| `point_clouds` | — | per cloud, in the order inserted: `name`, `visible`, `occurrence`, `placement` ({`linear` row by row, `translation`}), `origin`, `file_name`, `file_points`, `count`, `colored`, `bounds` ([min, max] in design coordinates at the marker) |
| `point_cloud_points` | `name` | `name`, `count`, `points` (base64 of little-endian 32-bit floats, x, y, z per point from the origin), `linear` and `translation` (the transform into the design, the origin included), `colors` (base64 of r, g, b bytes per point, or null) |
| `point_cloud_deviation` | as [Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation) below | the statistics |

In the design file: `point_clouds`. The `.serp` import brings a file's point clouds in as such items, and so does the `.solidcraft` import. A design turned by Reorient turns each cloud's placement with its component. When the cloud's occurrence, or one above it, is moved to another parent ([Moving an occurrence to another parent](../topics/moving-an-occurrence-to-another-parent.md)), the cloud's `occurrence` follows it in the same undo step (`updated` names the cloud), so it stays where it is in the design and a deviation kept of it measures the same points.

## Point Cloud Deviation

Each sampled point's distance from a body's faces (`body`, a uid; only the faces named in `faces`, when given), measured on the exact faces, their edges and vertices, never a tessellation (with `faces`), the cloud's points taken into the body's own coordinates where Print Analysis places the body (its first shown occurrence). With a sign (`signed`), a point inside the material is negative and one outside positive; a sign needs a body that encloses a volume (a closed solid): asked of an open surface or a mesh it is refused in words ("the body encloses no volume … measure the deviation without a sign"); left out, a closed solid is signed and anything else is not. A cloud larger than `max_samples` is sampled every n-th point. Run inside a model job, the query reports its progress between the kernel's calls (4096 points each) and stops when the job is cancelled. It changes nothing in the design.

| Field | Value |
|---|---|
| `cloud` | the point cloud's name |
| `body` | a body uid |
| `faces` | face names; every face of the body when left out |
| `tolerance` | mm, greater than zero (0.1) |
| `max_samples` | 1 to 2 000 000 (100 000) |
| `signed` | true, false, or left out (signed for a closed solid) |
| `worst` | the query only: how many farthest points to list (10) |
| `distances` | the query only: each sampled point's distance too (false) |

The answer: `cloud`, `body`, `body_name`, `signed`, `tolerance`, `points` (the cloud's), `step` (every `step`-th point was measured), `sampled`, `measured`, `failures`, `mean_abs_mm`, `mean_signed_mm` (the plain mean without a sign), `rms_mm`, `max_abs_mm`, `min_mm`, `max_mm`, `within_tolerance` (|d| ≤ tolerance), `within_tolerance_fraction`, `outside`, `inside`, `on_boundary` (|d| ≤ 1e-6 mm), `worst` (the farthest first: `index` in the cloud, `point` and `closest`, the nearest point of the faces, in design coordinates, and the signed `distance`), and with `distances` one number per sampled point in the cloud's order (the `i`-th is point `i * step`'s; `null` where it failed). A cloud or body that is gone is refused in words.

A deviation is kept in the document as an analysis with `"type": "point_cloud_deviation"` (default name `Deviation1`, …): the fields above but `worst` and `distances`, and `limit` (mm, the colour scale's; left out: the farthest distance measured):

```json
{"type": "point_cloud_deviation", "cloud": "PointCloud1", "body": "F2.b0",
 "tolerance": 0.1, "max_samples": 100000, "signed": true}
```

With `faces` only those faces are measured from, as the query does, and the analysis keeps them: `"faces": ["F2:end(r{c1})"]`. A point's sign still comes from the whole body (inside or outside its material); a face name the body no longer has makes the measuring fail in words.

The `analyses` query gives it `error` while its cloud or body is not there ("the point cloud Scan is gone"). In the application: Inspect › Point Cloud Deviation and Insert › Point Cloud (app/COMMANDS.md "Point Clouds", "Point Cloud Deviation").
