# `spatial_profiles`

Lists the closed flat loops that a 3D sketch's curves make in planes other than its sketch plane, each with its plane, its area and the profile of curves that Extrude, Revolve, Sweep and Loft take it by.

A query of [Profiles out of the sketch plane](../topics/profiles-out-of-the-sketch-plane.md). Asked as `{"query": "spatial_profiles", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` |  |  |  | no | (optional: a 3D sketch's uid; another feature is refused, `Sketch1 is not a 3D sketch`), or `profile_curves` (optional: a feature's, whose loops are listed) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "spatial_profiles",
  "sketch": "F3"
}
```

```json
{
  "profile_curves": [
    {
      "curves": [
        "c13",
        "c14",
        "c15"
      ],
      "sketch": "F3"
    }
  ],
  "query": "spatial_profiles"
}
```

## Result

`[{"sketch", "sketch_name", "component", "region", "profile_curves", "frame", "area", "hash"}]`, a sketch's together, in timeline order

## Refusals and errors

- `sketch` (optional: a 3D sketch's uid; another feature is refused, `Sketch1 is not a 3D sketch`); or `profile_curves` (optional: a feature's, whose loops are listed)

## In the reference

```json
{"query": "spatial_profiles", "sketch": "F3"}
{"query": "spatial_profiles", "profile_curves": [{"sketch": "F3", "curves": ["c13", "c14", "c15"]}]}
```

## Also described in

- [Feature definitions › spatial_sketch › Profile regions of a 3D sketch](../topics/feature-definitions.md#profile-regions-of-a-3d-sketch)
- [Profiles out of the sketch plane](../topics/profiles-out-of-the-sketch-plane.md)
