# `point_clouds`

Lists the point clouds with their placements, point counts and bounds.

A query of [Point clouds](../topics/point-clouds.md). Asked as `{"query": "point_clouds", …}`.

## Fields

—

## Example

The reference has no example of it.

## Result

per cloud, in the order inserted: `name`, `visible`, `occurrence`, `placement` ({`linear` row by row, `translation`}), `origin`, `file_name`, `file_points`, `count`, `colored`, `bounds` ([min, max] in design coordinates at the marker)

## In the reference

In the design file: `point_clouds`. The `.serp` import brings a file's point clouds in as such items, and so does the `.solidcraft` import. A design turned by Reorient turns each cloud's placement with its component. When the cloud's occurrence, or one above it, is moved to another parent ([Moving an occurrence to another parent](../topics/moving-an-occurrence-to-another-parent.md)), the cloud's `occurrence` follows it in the same undo step (`updated` names the cloud), so it stays where it is in the design and a deviation kept of it measures the same points.

## Also described in

- [Survey point clouds](../topics/survey-point-clouds.md)
- [Point clouds](../topics/point-clouds.md)
- [Point cloud tools](../topics/point-cloud-tools.md)
