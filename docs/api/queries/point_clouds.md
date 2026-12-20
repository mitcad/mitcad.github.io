# `point_clouds`

Lists the point clouds with their placements, point counts and bounds.

A query of [Point clouds](../topics/point-clouds.md). Asked as `{"query": "point_clouds", …}`.

## Fields

—

## Example

```json
{
  "query": "point_clouds"
}
```

## Result

per cloud, in the order inserted: `name`, `visible`, `occurrence`, `placement` ({`linear` row by row, `translation`}), `origin`, `file_name`, `file_points`, `count` (a full import's: every point), `colored`, `bounds` ([min, max] in design coordinates at the marker); a full import also `"stored": true`, and `"missing": true` while its point data file is not found

## Refusals and errors

- Refusals are in words.

## In the reference

In the design file: `point_clouds`. The `.serp` import brings a file's point clouds in as such items, and so does the `.solidcraft` import. A design turned by Reorient turns each cloud's placement with its component. When the cloud's occurrence, or one above it, is moved to another parent ([Moving an occurrence to another parent](../topics/moving-features-and-occurrences-between-components.md#moving-an-occurrence-to-another-parent)), the cloud's `occurrence` follows it in the same undo step (`updated` names the cloud), so it stays where it is in the design and a deviation kept of it measures the same points. In the application: Insert › Point Cloud (app/COMMANDS.md "Point Clouds").

**The point cloud tools** place a scan on the design, clean it and build a mesh of it. Each leaves the cloud it works on as it is, except Align, which moves it. The places they take (point pairs, a region, a crop box or lasso) are in the design's coordinates at the marker, as the `point_clouds` query's `bounds` are. Run inside a model job they report their progress and stop when the job is cancelled. Refusals are in words. Align Point Cloud, Point Cloud Deviation and Reconstruct Mesh work on a full import's display sample within their own limits; Filter reads every point of one as [its section](../topics/point-clouds.md#filter-a-point-cloud) says. In the application: Align Point Cloud, Filter Point Cloud and Reconstruct Mesh (app/COMMANDS.md "Point Cloud Tools").

## Also described in

- [Point clouds](../topics/point-clouds.md)
