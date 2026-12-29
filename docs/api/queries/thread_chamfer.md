# `thread_chamfer`

Gives the default end chamfer of a thread size.

A query of [Queries](../topics/queries.md). Asked as `{"query": "thread_chamfer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `designation` |  |  |  |  |  |
| `standard` |  |  |  |  | (`iso_metric` when left out) |
| `internal` |  |  |  | no | (false when left out), for `custom` `major` and `pitch` instead of `designation`, and optionally the `diameters` of [a profile of its own](../topics/a-custom-threads-own-profile-diameters.md) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "designation": "M6x1",
  "query": "thread_chamfer",
  "standard": "iso_metric"
}
```

## Result

the size's default end chamfer ([thread](../topics/feature-definitions.md#thread)): `diameter` (mm, from the size table), `angle` (45, degrees to the axis)

## Also described in

- [Feature definitions › thread](../topics/feature-definitions.md#thread)
- [Feature definitions › thread › Custom threads with a basis, a designation and a class](../topics/feature-definitions.md#custom-threads-with-a-basis-a-designation-and-a-class)
- [A custom thread's own profile diameters](../topics/a-custom-threads-own-profile-diameters.md)
