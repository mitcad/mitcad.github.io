# Point cloud tools

The point cloud tools place a scan on the design, clean it and build a mesh of it. Each leaves the cloud it works on as it is, except Align, which moves it. The places they take (point pairs, a region, a crop box or lasso) are in the design's coordinates at the marker, as the `point_clouds` query's `bounds` are. Run inside a model job they report their progress and stop when the job is cancelled. Refusals are in words.

## Align

The motion starts from:

- `"start": "placed"` (the default): where the cloud is;
- `"start": "shape"`: the cloud's middle and main axes (the eigenvectors of its covariance) turned onto the target's (a body's or mesh's surface sampled by area), each of the 24 turns that map axes onto axes tried with 20 rounds of the best fit on at most 1000 points, the closest kept (the root mean square divided by the share of points matched);
- `pairs` (`"start"` left out or `"pairs"`): at least three picked point pairs, `{"cloud": [x, y, z], "target": [x, y, z]}`, the cloud's points not on one line; their rigid fit (Horn's closed form: the unit quaternion of the largest eigenvalue of the pairs' 4 × 4 matrix) is the start.

The best fit (`best_fit`, true; iterative closest points) then matches each point with the target's nearest one, leaves out those farther than `max_distance` (mm; when left out, the round's mean distance and three standard deviations, at least 1 µm: not a share of the median, which drops to nothing when part of the cloud fits first and would leave the rest out for good) and moves the points by the rigid fit of the rest, until the root mean square changes by less than 1e-7 of itself or 1 µm (`converged`, "settled") or `max_iterations` rounds (200, at most 1000). With `best_fit` false only the start is applied (pairs or the shape; the cloud placed where it is with no best fit is refused, "nothing to align"). At most `max_samples` of the cloud's points take part (20 000, from 3 to 1 000 000; every n-th of a larger cloud), and only those in `region` (`{"min", "max"}`) when given.

| Command | Fields | Result |
|---|---|---|
| `align_point_cloud` | `name`, `body` with `faces`, or `target_cloud`; `start`, `pairs`, `best_fit`, `region`, `max_distance`, `max_iterations`, `max_samples` | `motion` ({`linear` row by row, `translation`}: the cloud's motion in the design), `rms_mm`, `mean_mm`, `max_mm` (the distances of the points matched, after it), `matched` and `sampled` (points), `iterations`, `converged`, `best_fit`, `pairs_rms_mm` (with pairs: their root mean square distance after the motion). The motion goes into the cloud's placement (taken into its component's coordinates), as `move_point_cloud`'s does: undo step `Align PointCloud1`, none when it moves nothing |

| Query | Fields | Result |
|---|---|---|
| `point_cloud_alignment` | as `align_point_cloud` | the same; the cloud stays where it is |

Refusals: no target or both ("give what the cloud is aligned to: a `body` or a `target_cloud`, one of them"), faces with a cloud target or of a mesh body, a cloud aligned to itself, fewer than 3 points (in the region), fewer than three pairs or pairs on one line, and no overlap: fewer than 3 points within the round's distance of the target ("the cloud and the target do not overlap: 0 of 454 points have a point of the target within 1.000 mm; move the cloud near the target first or pick point pairs").

## Filter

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
| `filter_point_cloud` | `name`, `new_name`, `keep_shown`, and the parts above | `name` (the new cloud's), `count`, `from` (the cloud's points), `cropped`, `statistical`, `radius` (points each took out), `smoothed` (points moved), `largest_move_mm`. Undo step `Filter PointCloud1` |

A filter that leaves no point, or too few for its neighbors, is refused.

## Reconstruct

A closed mesh of a cloud as a new mesh body (a base feature, its body `<name> Mesh`, `source` the cloud's name) in the cloud's component, of the points in that component's coordinates (a cloud of more than 500 000 points thinned evenly). The mesh tools then work on it. The steps:

1. each point's normal: the direction of least spread of its `neighbors` nearest points;
1. the normals oriented alike: from the highest point, whose normal points up, along a minimum spanning tree of the neighbors, the most parallel first;
1. a signed distance on a grid of cubes, `detail` cubes along the cloud's longest side and three more round its box: at each grid point the distances from the tangent planes of the 8 nearest points (negative behind them), weighted by exp(-(d² - d₀²) / r²) for a point's distance d beyond the nearest one's d₀, r two of the points' usual spacings (a face's plane itself; a sharp edge rounded a little, where the nearest point alone leaves ripples and bubbles); a grid whose boundary is mostly negative is turned over, and the boundary is outside;
1. its zero level meshed by marching tetrahedra (each cube cut into six along its main diagonal, alike in every cube): closed and manifold, the triangles facing outwards;
1. shells with more than a fifth of their corners farther from every point than two cubes (or three times the points' usual spacing) left out: surfaces guessed where there are no points; and shells under four cubes across (the diagonal of their box) left out as bubbles.

| Command | Fields | Result |
|---|---|---|
| `reconstruct_point_cloud` | `name`, `detail` (64, 8 to 256), `neighbors` (12, 3 to 100) | `feature`, `body`, `body_name`, `points` (used), `vertices`, `triangles`, `cell_mm`, `shells`, `dropped_shells` (away from the points), `small_shells` (bubbles under four cubes across), `closed` (every edge shared by two triangles, once each way), `volume_mm3`, `mean_deviation_mm` and `max_deviation_mm` (the cloud's points' distances from the mesh, of at most 20 000). Undo step `Reconstruct PointCloud1` |

Refusals: fewer than 20 points (or not more than `neighbors`), points at one place, and points that enclose no volume ("the points enclose no volume at this detail (a flat scan, or one open on too many sides): the surface would be guessed where there are no points").

In the application: Align Point Cloud, Filter Point Cloud and Reconstruct Mesh (app/COMMANDS.md "Point Cloud Tools").
