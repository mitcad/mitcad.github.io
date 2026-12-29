# Point clouds

A point cloud is the points of a scan kept in the design as a reference: to model from, and to check a made object against its design with [Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation). It is not a body: no feature refers to it, and it is never exported. The point cloud tools [align it](../topics/point-clouds.md#align-a-point-cloud), [filter it into a new cloud](../topics/point-clouds.md#filter-a-point-cloud) and [rebuild it as a mesh body](../topics/point-clouds.md#reconstruct-a-mesh-from-a-point-cloud) (a base feature holding the triangles, which does not refer to the cloud). Inserting, moving, showing, hiding, renaming and deleting one is an undo step that recomputes nothing. The points are embedded in the design file (no path is kept), except a full import's, which are in a point data file beside it ([Survey point clouds](../topics/point-clouds.md#survey-point-clouds)). They are single precision relative to the cloud's own origin (double precision, the middle of the points' box when they came in), so a scan far from the design's origin keeps micrometre detail. A cloud is placed in a component (the occurrence it is in, from the root) and moved there by a rigid motion: a point's place in the design is the occurrence's transform after the cloud's placement, applied to the origin plus the point.

Files:

| File | Read |
|---|---|
| PLY (a file whose first line starts `ply`, whatever its name) | ASCII, binary little-endian and binary big-endian: the `vertex` element's `x`, `y`, `z` (any numeric type) and its colour (`red`/`green`/`blue`, `r`/`g`/`b` or `diffuse_*`; bytes, 16-bit values or 0 to 1 floats); other properties and elements (faces, edges) passed over, also before the vertices |
| XYZ, PTS, TXT | a point per line, `x y z`, then optionally `r g b` (six numbers) or an intensity and `r g b` (seven or more, as PTS writes it); spaces, tabs, commas or semicolons between; `#` and `//` comment lines, a PTS count line and a header line skipped |
| CSV (by a `.csv` name) | a header naming the columns (`x`, `y`, `z`, and `r`, `g`, `b` or `red`, `green`, `blue`, any case and order), else as XYZ |

A point that is not three finite numbers is left out and counted in a warning. A file with more points than `max_points` is thinned evenly while it is read (every n-th point, starting with the first) with a warning. Refused in words, at once: a file with no points, a damaged PLY header, a PLY element up to the vertices that counts more items than the file has bytes or has items but no properties.

**Streamed files.** `insert_point_cloud` with a `path` streams the file in bounded batches, whatever its size: a PLY once (its header gives the count; the element and vertex counts are held to the file's size), XYZ, PTS and CSV twice (counted, then read). Only `data` given as base64 has a limit, 1 GiB: "the file is … MB, more than the 1024 MB a point cloud is read from in memory: give its path instead". The memory an import holds does not grow with the file: Most Points (`max_points`) holds the points kept, All Points (`all_points`) one chunk and the display sample (at most `display_points`). The progress goes to the model job's monitor, its feature `Megabytes read` counting the megabytes read of the file's megabytes (a text file's twice), so the application's progress shows "Megabytes read (120 of 10240)"; the monitor's Cancel (or the memory guard) stops the read, and a cancelled or refused insert changes nothing. A test's job delay waits at each batch.

| Command | Fields | Result |
|---|---|---|
| `insert_point_cloud` | `path` (a file) or `data` (its bytes, base64, with `file_name`, which also tells CSV from XYZ), `name` (the next free `PointCloud<n>`), `occurrence` (the component's occurrence path from the root, `"O1/O4"`; the active component's first occurrence when left out, the root while the root is active), `unit` (`mm` default, `cm`, `m`, `in`, `ft`: point cloud files say nothing of their unit), `max_points` (2 000 000; 1 to 20 000 000), or `all_points` (true: every point, [a full import](../topics/point-clouds.md#full-imports-of-every-point); not with `max_points`: "give the most points to keep or all points, not both") with `display_points` (2 000 000, 1 to 5 000 000; only with `all_points`: "the points shown are a full import's: give them with all_points") | `name`, `count` (points kept), `file_points` (points in the file), `stored` (true for a full import), `warnings`. Undo step `Insert PointCloud1`. A name taken is refused |
| `move_point_cloud` | `name`, `rotate` ({`origin` (the component's origin), `axis`, `angle` (degrees)}), `translate` ([x, y, z] mm): turned, then moved, in its component, after its placement | `{}`. Undo step `Move PointCloud1`; a motion that moves nothing is none |
| `place_point_cloud` | `name`, `occurrence` (another component's occurrence path; `""` the root), `reset` (true: back where it came in, no placement) | `{}` |
| `set_point_cloud_visible` | `name`, `visible` | `{}`. Undo step `Show …`/`Hide …` |
| `rename_point_cloud` | `name`, `new_name` | `{}`. The deviations of the cloud follow it |
| `delete_point_cloud` | `name` | `{}`. A deviation of it then says that it is gone |

| Query | Fields | Result |
|---|---|---|
| `point_clouds` | — | per cloud, in the order inserted: `name`, `visible`, `occurrence`, `placement` ({`linear` row by row, `translation`}), `origin`, `file_name`, `file_points`, `count` (a full import's: every point), `colored`, `bounds` ([min, max] in design coordinates at the marker); a full import also `"stored": true`, and `"missing": true` while its point data file is not found |
| `point_cloud_points` | `name`, `max_points` (at least 1: the points thinned further, every n-th) | `name`, `count` (the points given), `cloud_count` (the cloud's points), `step` (every `step`-th point given), `points` (base64 of little-endian 32-bit floats, x, y, z per point from the origin; a full import's display sample), `linear` and `translation` (the transform into the design, the origin included), `colors` (base64 of r, g, b bytes per point, or null) |
| `point_cloud_deviation` | as [Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation) below | the statistics |

In the design file: `point_clouds`. The `.serp` import brings a file's point clouds in as such items, and so does the `.solidcraft` import. A design turned by Reorient turns each cloud's placement with its component. When the cloud's occurrence, or one above it, is moved to another parent ([Moving an occurrence to another parent](../topics/moving-features-and-occurrences-between-components.md#moving-an-occurrence-to-another-parent)), the cloud's `occurrence` follows it in the same undo step (`updated` names the cloud), so it stays where it is in the design and a deviation kept of it measures the same points. In the application: Insert › Point Cloud (app/COMMANDS.md "Point Clouds").

**The point cloud tools** place a scan on the design, clean it and build a mesh of it. Each leaves the cloud it works on as it is, except Align, which moves it. The places they take (point pairs, a region, a crop box or lasso) are in the design's coordinates at the marker, as the `point_clouds` query's `bounds` are. Run inside a model job they report their progress and stop when the job is cancelled. Refusals are in words. Align Point Cloud, Point Cloud Deviation and Reconstruct Mesh work on a full import's display sample within their own limits; Filter reads every point of one as [its section](../topics/point-clouds.md#filter-a-point-cloud) says. In the application: Align Point Cloud, Filter Point Cloud and Reconstruct Mesh (app/COMMANDS.md "Point Cloud Tools").

## Point Cloud Deviation

Each sampled point's distance from a body's faces (`body`, a uid; only the faces named in `faces`, when given), measured on the exact faces, their edges and vertices, never a tessellation (with `faces`), the cloud's points taken into the body's own coordinates where Print Analysis places the body (its first shown occurrence). With a sign (`signed`), a point inside the material is negative and one outside positive; a sign needs a body that encloses a volume (a closed solid): asked of an open surface or a mesh it is refused in words ("the body encloses no volume … measure the deviation without a sign"); left out, a closed solid is signed and anything else is not. With `faces` a point's sign comes from the whole body (inside or outside its material), its distance from those faces only; a face name the body does not have makes the measuring fail in words. A cloud larger than `max_samples` is sampled every n-th point. Run inside a model job, the query reports its progress between the kernel's calls (4096 points each) and stops when the job is cancelled. It changes nothing in the design.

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

A deviation is kept in the document as an [analysis](../topics/analyses.md) with `"type": "point_cloud_deviation"` (default name `Deviation1`, …): the fields above but `worst` and `distances`, and `limit` (mm, the colour scale's; left out: the farthest distance measured). With `faces` the analysis keeps them and measures from those faces only, as the query does: `"faces": ["F2:end(r{c1})"]`.

```json
{"type": "point_cloud_deviation", "cloud": "PointCloud1", "body": "F2.b0",
 "tolerance": 0.1, "max_samples": 100000, "signed": true}
```

The `analyses` query gives it `error` while its cloud or body is not there ("the point cloud Scan is gone"). In the application: Inspect › Point Cloud Deviation (app/COMMANDS.md "Point Cloud Deviation").

## Align a point cloud

The motion starts from:

- `"start": "placed"` (the default): where the cloud is;
- `"start": "shape"`: the cloud's middle and main axes (the eigenvectors of its covariance) turned onto the target's (a body's or mesh's surface sampled by area), each of the 24 turns that map axes onto axes tried with 20 rounds of the best fit on at most 1000 points, the closest kept (the root mean square divided by the share of points matched);
- `pairs` (`"start"` left out or `"pairs"`): at least three picked point pairs, `{"cloud": [x, y, z], "target": [x, y, z]}`, the cloud's points not on one line; their rigid fit (Horn's closed form: the unit quaternion of the largest eigenvalue of the pairs' 4 × 4 matrix) is the start.

The best fit (`best_fit`, true; iterative closest points) then matches each point with the target's nearest one, leaves out those farther than `max_distance` (mm; when left out, the round's mean distance and three standard deviations, at least 1 µm: not a share of the median, which drops to nothing when part of the cloud fits first and would leave the rest out for good) and moves the points by the rigid fit of the rest, until the root mean square changes by less than 1e-7 of itself or 1 µm (`converged`, "settled") or `max_iterations` rounds (200, at most 1000). With `best_fit` false only the start is applied (pairs or the shape; the cloud placed where it is with no best fit is refused, "nothing to align"). At most `max_samples` of the cloud's points take part (20 000, from 3 to 1 000 000; every n-th of a larger cloud), and only those in `region` (`{"min", "max"}`) when given. A full import is aligned by its display sample.

| Command | Fields | Result |
|---|---|---|
| `align_point_cloud` | `name`, `body` with `faces`, or `target_cloud`; `start`, `pairs`, `best_fit`, `region`, `max_distance`, `max_iterations`, `max_samples` | `motion` ({`linear` row by row, `translation`}: the cloud's motion in the design), `rms_mm`, `mean_mm`, `max_mm` (the distances of the points matched, after it), `matched` and `sampled` (points), `iterations`, `converged`, `best_fit`, `pairs_rms_mm` (with pairs: their root mean square distance after the motion). The motion goes into the cloud's placement (taken into its component's coordinates), as `move_point_cloud`'s does: undo step `Align PointCloud1`, none when it moves nothing |

| Query | Fields | Result |
|---|---|---|
| `point_cloud_alignment` | as `align_point_cloud` | the same; the cloud stays where it is |

Refusals: no target or both ("give what the cloud is aligned to: a `body` or a `target_cloud`, one of them"), faces with a cloud target or of a mesh body, a cloud aligned to itself, fewer than 3 points (in the region), fewer than three pairs or pairs on one line, and no overlap: fewer than 3 points within the round's distance of the target ("the cloud and the target do not overlap: 0 of 454 points have a point of the target within 1.000 mm; move the cloud near the target first or pick point pairs").

## Filter a point cloud

A new cloud of the points a filter keeps, in the same component and placement, its points and colours those of the cloud it came from (moved by the smoothing), named `new_name` (`<name> Filtered` or the next free `<name> Filtered (2)` when left out; a name taken is refused). The cloud it came from is kept, hidden in the same undo step unless `keep_shown`. The parts, each optional (at least one), run in this order:

| Field | Value |
|---|---|
| `crop_box` | `{"min", "max", "inside"}`: the points in the box kept (`inside` true, the default) or taken out |
| `lasso` | `{"normal", "points", "inside"}`: a polygon (at least three points) on a plane whose normal points to the viewer; a point is inside when it lies inside the polygon seen along the normal (even-odd rule) |
| `statistical` | `{"neighbors" (16, 1 to 200), "ratio" (2)}`: a point whose mean distance to its nearest neighbors is more than `ratio` standard deviations above the mean of those distances over the cloud goes |
| `radius` | `{"radius" (mm), "neighbors" (4)}`: a point with fewer than `neighbors` other points within `radius` goes |
| `smooth` | `{"neighbors" (16, 3 to 200), "passes" (1, 1 to 20)}`: each point moved onto the plane fitted to its nearest points (their covariance's smallest eigenvector), `passes` times |

| Command | Fields | Result |
|---|---|---|
| `filter_point_cloud` | `name`, `new_name`, `keep_shown`, and the parts above | `name` (the new cloud's), `count`, `from` (the cloud's points), `cropped`, `statistical`, `radius` (points each took out), `smoothed` (points moved), `largest_move_mm`, `sampled` (the size of a full import's sample, 0 otherwise). Undo step `Filter PointCloud1` |

A filter that leaves no point, or too few for its neighbors, is refused.

Of a [full import](../topics/point-clouds.md#full-imports-of-every-point), a filter with only `crop_box` and/or `lasso` reads every point a chunk at a time (with a kept-inside box only the chunks whose box meets it) and makes a new full cloud; one with outliers or smoothing works on an even sample of at most 20 000 000 points and makes a cloud kept in the design (`sampled` gives the sample's size).

## Reconstruct a mesh from a point cloud

A closed mesh of a cloud as a new mesh body (a base feature, its body `<name> Mesh`, `source` the cloud's name) in the cloud's component, of the points in that component's coordinates (a cloud of more than 500 000 points thinned evenly; a full import's display sample). The mesh tools then work on it. The steps:

1. each point's normal: the direction of least spread of its `neighbors` nearest points;
1. the normals oriented alike: from the highest point, whose normal points up, along a minimum spanning tree of the neighbors, the most parallel first;
1. a signed distance on a grid of cubes, `detail` cubes along the cloud's longest side and three more round its box: at each grid point the distances from the tangent planes of the 8 nearest points (negative behind them), weighted by exp(-(d² - d₀²) / r²) for a point's distance d beyond the nearest one's d₀, r two of the points' usual spacings (a face's plane itself; a sharp edge rounded a little, where the nearest point alone leaves ripples and bubbles); a grid whose boundary is mostly negative is turned over, and the boundary is outside;
1. its zero level meshed by marching tetrahedra (each cube cut into six along its main diagonal, alike in every cube): closed and manifold, the triangles facing outwards;
1. shells with more than a fifth of their corners farther from every point than two cubes (or three times the points' usual spacing) left out: surfaces guessed where there are no points; and shells under four cubes across (the diagonal of their box) left out as bubbles.

| Command | Fields | Result |
|---|---|---|
| `reconstruct_point_cloud` | `name`, `detail` (64, 8 to 256), `neighbors` (12, 3 to 100) | `feature`, `body`, `body_name`, `points` (used), `vertices`, `triangles`, `cell_mm`, `shells`, `dropped_shells` (away from the points), `small_shells` (bubbles under four cubes across), `closed` (every edge shared by two triangles, once each way), `volume_mm3`, `mean_deviation_mm` and `max_deviation_mm` (the cloud's points' distances from the mesh, of at most 20 000). Undo step `Reconstruct PointCloud1` |

Refusals: fewer than 20 points (or not more than `neighbors`), points at one place, and points that enclose no volume ("the points enclose no volume at this detail (a flat scan, or one open on too many sides): the surface would be guessed where there are no points").

## Survey point clouds

A survey scan of many gigabytes comes in whole or thinned without being read into memory ([streamed](../topics/point-clouds.md)), keeps every point on disk with All Points, and gives editable contours and terrain volumes from every point.

| Command | Fields | Result |
|---|---|---|
| `extract_contours` | `name` (the cloud), `interval` (mm, more than zero), `cell` (mm, more than zero), `base` (mm, 0), `tolerance` (mm; a quarter of the cell), `boundary` (a polygon of `[x, y]` in the design's XY plane, mm) or `profiles` (`[{"sketch", "region"}]`, [sketch profiles](../topics/point-clouds.md#boundaries-of-sketch-profiles)); the whole cloud without either | `sketches` (`sketch`, `elevation_mm`), `lines`, `segments`, `low_mm`, `high_mm`, `points` (read in the grid), `cells`, `filled`. One undo step `Extract Contours` for all |

| Query | Fields | Result |
|---|---|---|
| `terrain_volume` | `name` (the cloud), `cell` (mm), `datum` (mm, 0), `boundary` or `profiles` (as `extract_contours`'s) | `above_mm3` (cut: heights above the datum times the cell's area), `below_mm3` (fill), `net_mm3`, `area_mm2`, `cells`, `empty_cells` (inside the boundary without a height, left out), `filled_cells`, `low_mm`, `high_mm`, `points`, `name` |

**The ground's grid.** Every point the cloud keeps, taken into the design at the marker (Z up), goes into a grid of `cell` (at most 8 000 000 cells: "an analysis cell of … mm makes about … cells over the area, more than the 8000000 worked on: choose a larger cell"); a cell's height is its points' mean, a cell without points with points in at least half its eight neighbours takes their mean (three rounds). The grid keeps the whole cloud's cells (from its box's lowest corner) whatever the boundary. The cell is the analysis' resolution, independent of the display sample.

**Extract Contours.** For each level `base + k * interval` strictly between the lowest and highest heights (at most 200), marching squares between the cells' middles give the contour, thinned within `tolerance`, as a sketch on a horizontal plane at that elevation in the root component, named `Contour <elevation> mm`, its lines the sketch's own. A refusal or a cancel takes everything back. No level crossing the ground: "no contour elevation falls between the ground's lowest and highest heights: choose a smaller interval".

**Terrain Volume** is a query, run as a model job over MCP. It sums over the cells whose middle is inside the boundary (every cell with a height without one); exact for a ground flat within each cell. Refusals: a cell that is not more than zero, a boundary of fewer than three points or one that misses the cloud ("the boundary does not meet the point cloud", "no cell inside the boundary has points: …").

### Boundaries of sketch profiles

`extract_contours` and `terrain_volume` take `"profiles": [{"sketch", "region"}]` (as Extrude's) instead of a `boundary` polygon ("give the boundary as points or as sketch profiles, not both"):

```json
{"query":"terrain_volume","name":"Survey","cell":500,
 "profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
```

Each profile's loops go through its sketch's frame and its component's first placement into the design and are seen from above (Z left out), curves followed within a twentieth of the cell. A cell is inside when its middle lies in a profile, inside its outer loop and outside its holes; several profiles add up. A reference takes every region it means now: a whole sketch text (`r{t<n>}`) each of its letters, the openings in them left out. Refused in words: a sketch that is not in the design or no sketch, a profile its sketch does not have (or a sketch suppressed or after the marker: "the boundary's sketch profile is not found: …"), a profile that "encloses no area seen from above" (on an upright plane), one with a periodic spline ("the boundary's profile has a closed spline, which a boundary does not take: …"). The other refusals are the polygon's.

### Full imports of every point

`insert_point_cloud` with `"all_points": true` keeps every valid point and its colour in a point data file (`point_cloud_store`): chunks of 65 536 points, each from its own double-precision origin as f32 with its box, and a display sample of at most `display_points` points, every 2^k-th point. A refused or cancelled import removes the file it was writing. The answer's `stored` is true. Unsaved, the files are in MitCad's point data folder (the user's cache, `MITCAD_POINT_DATA_DIR`).

### Point data beside the design file

In the design file a full import has no `points` and `colors` but `data`: `{"id", "count", "colored", "bytes", "low", "high"}`. Saving puts each file into `<design name>.points` beside the design file (a hard link or a copy) before the design file is written; opening finds it there (else where it was last seen), so the design opens after the scan file has gone. A file found nowhere opens the cloud without its points and warns: "the points of point cloud <name> are missing: the folder <design name>.points is not beside the design file; the cloud is kept and shows its points again when the folder is back"; reading its points is refused: "the points of point cloud <name> are missing: the folder of the design's points (its name and .points) is not beside the design file". A MitCad build that does not know the `data` field refuses such a design.

### Point data files no design needs

Every copy of a cloud's `data` record (in the design, its undo steps, a job's copy) holds its point data file in the process; while held, the file in the point data folder is open with a shared lock. The application sweeps at its start, after a window's design is replaced or closed and at its end (`sweep_point_data` of the bridge, its recovery folder given), logging `Point data swept: 1 file(s), 3.6 MB removed`. The rest of the process (the CLI, the MCP server) leaves its released files to the application's next sweep, after the grace time.

### Point data folders in projects

### Tests of survey point clouds
