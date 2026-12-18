# `cam_points_path`

Gives the contour a lathe setup's points profile rows make, in work coordinates, or why the rows cannot make one, without changing the design.

A query of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Asked as `{"query": "cam_points_path", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (a lathe setup) |
| `points` |  |  |  |  | (a points profile's rows, as `lathe.profiles` keeps them) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{work, toolpath: {moves}}`: the contour the rows make, as Points Profile draws it while its panel is open: a rapid to the first point, then lines and arcs along the rows with their corners, in work coordinates (`work` as `cam_setups` gives it); `{error}` in words when the rows cannot be made ("The first point needs both X and Z."). The design is unchanged. Refused for a setup not on a lathe

## Refusals and errors

- Refused for a setup not on a lathe

## Also described in

- [CAM: Points profiles for turning](../topics/cam-points-profiles-for-turning.md)
