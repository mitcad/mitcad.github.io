# `extract_contours`

Makes the contour lines of a point cloud's ground (design Z up) as sketches, one on a horizontal plane at each elevation of the interval between the ground's lowest and highest heights, from every point the cloud keeps collected into a height grid of the given cell.

A command of [Survey point clouds](../topics/survey-point-clouds.md). Run as `{"cmd": "extract_contours", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cell` | number | mm |  | yes | The height grid's cell, mm: the analysis' resolution |
| `interval` | number | mm |  | yes | Between neighbouring elevations, mm |
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `base` | number | mm |  | no | An elevation the contours pass through, mm; 0 when left out |
| `boundary` | array of array of number | mm |  | no | A polygon of the design's XY plane, mm, inside which the ground is taken; the whole cloud when left out |
| `profiles` | array of object |  |  | no | Closed sketch profiles seen from above as the boundary instead of a polygon (a profile's holes are outside it), each {"sketch": "F<n>", "region": "r{...}"} as the profiles query gives them |
| `tolerance` | number | mm |  | no | How far a thinned line may stray from the contour, mm; a quarter of the cell when left out |

## Example

```json
{
  "cell": 250,
  "cmd": "extract_contours",
  "interval": 500,
  "name": "PointCloud1"
}
```

## Refusals and errors

- The progress goes to the model job's monitor, whose Cancel (or the memory guard) stops the read; a cancelled or refused insert changes nothing.
- A refused or cancelled import removes the file it was writing.
- A file found nowhere opens the cloud without its points and warns: `the points of point cloud <name> are missing: the folder <design name>.points is not beside the design file; …`; reading it is refused in the same words.
- A build before this field refuses such a design.
- One undo step `Extract Contours` for all; a refusal or a cancel takes everything back.
- Refusals: a cell that is not more than zero, a boundary of fewer than three points or one that misses the cloud (`the boundary does not meet the point cloud`, `no cell inside the boundary has points: …`).

## In the reference

A survey scan of many gigabytes comes in whole or thinned without being read into memory, keeps every point on disk, and gives editable contours and terrain volumes from every point.

**Streamed files.** `insert_point_cloud` with a `path` streams the file in bounded batches: a PLY once (its header gives the count; the element and vertex counts are held to the file's size as before), XYZ, PTS and CSV twice (counted, then read). The 1 GiB limit stays for `data` given as base64 only. The progress goes to the model job's monitor, whose Cancel (or the memory guard) stops the read; a cancelled or refused insert changes nothing. With `max_points` (2000000 by default) the points are thinned while they are read, as before.

**All Points.** `"all_points": true` (not with `max_points`: `give the most points to keep or all points, not both`) keeps every valid point and its colour in a point data file (`point_cloud_store`): chunks of 65536 points, each from its own double-precision origin as f32 with its box, and a display sample of at most `display_points` points (2000000 by default, 1 to 5000000; only with `all_points`), every 2^k-th point. A refused or cancelled import removes the file it was writing. The answer's `stored` is true. Unsaved, the files are in MitCad's point data folder (the user's cache, `MITCAD_POINT_DATA_DIR`).

**In the design file** the cloud has no `points` and `colors` but `data`: `{"id", "count", "colored", "bytes", "low", "high"}`. Saving puts each file into `<design name>.points` beside the design file (a hard link or a copy) before the design file is written; opening finds it there (else where it was last seen), so the design opens after the scan file has gone. A file found nowhere opens the cloud without its points and warns: `the points of point cloud <name> are missing: the folder <design name>.points is not beside the design file; …`; reading it is refused in the same words. A build before this field refuses such a design.

**Queries.** `point_clouds` gives a full import's `count` (every point), `"stored": true` and `"missing": true` while its file is not found. `point_cloud_points` gives a full import's display sample; `max_points` thins any cloud's points further (`step`); `count` is the points given, `cloud_count` the cloud's. Align Point Cloud, Point Cloud Deviation and Reconstruct Mesh work on a full import's display sample within their own limits. `filter_point_cloud` with only `crop_box` and/or `lasso` reads every point a chunk at a time (with a kept-inside box only the chunks whose box meets it) and makes a new full cloud; with outliers or smoothing it works on an even sample of at most 20000000 points and makes a cloud in the design (`sampled` gives the sample's size, 0 otherwise).

**`extract_contours`** `{"name", "interval", "cell", "base"?, "tolerance"?, "boundary"?}` (mm; `boundary` a polygon of `[x, y]` in the design's XY plane, the whole cloud without it): every point the cloud keeps, taken into the design at the marker (Z up), goes into a grid of `cell` (at most 8000000 cells: `an analysis cell of … mm makes about … cells over the area, more than the 8000000 worked on: choose a larger cell`); a cell's height is its points' mean, a cell without points with points in at least half its eight neighbours takes their mean (three rounds). For each level `base + k * interval` strictly between the lowest and highest heights (at most 200), marching squares between the cells' middles give the contour, thinned within `tolerance` (a quarter of the cell by default), as a sketch on a horizontal plane at that elevation in the root component, named `Contour <elevation> mm`, its lines the sketch's own. One undo step `Extract Contours` for all; a refusal or a cancel takes everything back. No level crossing the ground: `no contour elevation falls between the ground's lowest and highest heights: choose a smaller interval`. The answer: `sketches` (`sketch`, `elevation_mm`), `lines`, `segments`, `low_mm`, `high_mm`, `points` (read in the grid), `cells`, `filled`.

**`terrain_volume`** `{"name", "cell", "datum"?, "boundary"?}` (a query, a model job for MCP): over the cells whose middle is inside the boundary (every cell with a height without one), `above_mm3` (cut: heights above the datum times the cell's area), `below_mm3` (fill), `net_mm3`, `area_mm2`, `cells`, `empty_cells` (inside the boundary without a height, left out), `filled_cells`, `low_mm`, `high_mm`, `points`. The grid keeps the whole cloud's cells (from its box's lowest corner) whatever the boundary. Exact for a ground flat within each cell; the cell is the analysis' resolution, independent of the display sample. Refusals: a cell that is not more than zero, a boundary of fewer than three points or one that misses the cloud (`the boundary does not meet the point cloud`, `no cell inside the boundary has points: …`).

## Also described in

- [Survey point clouds: large files, boundaries and cleanup](../topics/survey-point-clouds-large-files-boundaries-and-cleanup.md)
