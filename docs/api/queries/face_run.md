# `face_run`

Tells how a face's walls continue and whether the face is a feature's moving end, for Press Pull.

A query of [Feature definitions › press_pull and face_run › The `face_run` query](../topics/feature-definitions.md#the-face_run-query). Asked as `{"query": "face_run", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `face` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "face": "F2:end_b",
  "query": "face_run"
}
```

## Result

`center` (its area centre) and `normal` (out of the material) of the face, `reach` (mm, how far its outline reaches from the centre at its farthest point: Scale's angle there is `atan(reach (end_scale - 1) / distance)`), `along`: `{"kind": "straight", "direction"}`, `{"kind": "turn", "origin", "axis", "radius"}` (the right hand turn about `axis` goes out of the material; `radius` the centre's distance from it) or `{"kind": "none", "refusal"}` (the error a person reads, with its places); `feature_end`: `{"uid", "name", "type", "input"}` where the face is the moving end of an `extrude` (Distance's end, both ends of Symmetric, Two Sides' start for `distance` and end for `distance2`, the end up to an object), a `revolve` (`angle`, `angle2` alike) or a `sweep` (`fraction`, `fraction2`), the input its panel moves it by (empty: none of its own); or the free end of a cut-to-length BUILD part (`derived_part`, input `length`, `name` the component's name; not the end it is placed from, none while its length is bound: [BUILD: a part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)); else null

## Refusals and errors

- `center` (its area centre) and `normal` (out of the material) of the face, `reach` (mm, how far its outline reaches from the centre at its farthest point: Scale's angle there is `atan(reach (end_scale - 1) / distance)`), `along`: `{"kind": "straight", "direction"}`, `{"kind": "turn", "origin", "axis", "radius"}` (the right hand turn about `axis` goes out of the material; `radius` the centre's distance from it) or `{"kind": "none", "refusal"}` (the error a person reads, with its places); `feature_end`: `{"uid", "name", "type", "input"}` where the face is the moving end of an `extrude` (Distance's end, both ends of Symmetric, Two Sides' start for `distance` and end for `distance2`, the end up to an object), a `revolve` (`angle`, `angle2` alike) or a `sweep` (`fraction`, `fraction2`), the input its panel moves it by (empty: none of its own); or the free end of a cut-to-length BUILD part (`derived_part`, input `length`, `name` the component's name; not the end it is placed from, none while its length is bound: [BUILD: a part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)); else null

## Also described in

- [BUILD: profile assemblies › A part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)
