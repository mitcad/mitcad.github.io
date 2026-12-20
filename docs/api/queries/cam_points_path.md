# `cam_points_path`

Gives the contour a lathe setup's points profile rows make, in work coordinates, or why the rows cannot make one, without changing the design.

A query of [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md). Asked as `{"query": "cam_points_path", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (a lathe setup) |
| `points` |  |  |  |  | (a points profile's rows, as `lathe.profiles` keeps them) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "points": [
    {
      "x": 36,
      "z": 0
    },
    {
      "x": 36,
      "z": -6
    },
    {
      "angle": "90 deg",
      "chamfer": true,
      "corner": 1,
      "x": 40
    },
    {
      "angle": 180,
      "z": -10
    }
  ],
  "query": "cam_points_path",
  "setup": 2
}
```

## Result

`{work, toolpath: {moves}}`: the contour the rows make, as Points Profile draws it while its panel is open: a rapid to the first point, then lines and arcs along the rows with their corners, in work coordinates; `work` the setup's frame as `cam_setups` gives it (its `error` while the frame cannot be made; the rows are still checked). `{error}` in words with the row's refusal when the rows cannot be made ("The first point needs both X and Z.", [Points profile rows](../topics/cam-points-profiles-for-turning.md#points-profile-rows)). The design is unchanged. Refused for a setup not on a lathe

## Refusals and errors

- `{error}` in words with the row's refusal when the rows cannot be made ("The first point needs both X and Z.", [Points profile rows](../topics/cam-points-profiles-for-turning.md#points-profile-rows)).
- Refused for a setup not on a lathe

## Also described in

- [CAM: points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: points profiles for turning › Points profile rows](../topics/cam-points-profiles-for-turning.md#points-profile-rows)
