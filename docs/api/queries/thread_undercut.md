# `thread_undercut`

Gives the standard thread undercut of a metric thread size from the public tables: its width, bottom diameter, corner radius and transition angle, on a shaft or in a tapped hole.

A query of [Feature definitions › thread › Thread undercuts from public tables](../topics/feature-definitions.md#thread-undercuts-from-public-tables). Asked as `{"query": "thread_undercut", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `designation` |  |  |  |  |  |
| `standard` |  |  |  |  | (`iso_metric` when left out) |
| `internal` |  |  |  |  | (false when left out) |
| `form` |  |  |  |  | (`normal` when left out), for `custom` `major` and `pitch` instead of `designation`, and its `basis` (ISO metric when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "designation": "M10x1.5",
  "query": "thread_undercut"
}
```

## Result

the size's undercut from the tables: `width`, `diameter`, `radius`, `clear_width` (g1 min, mm) and `angle` (30, degrees to the axis); refused for a pitch or form the tables have no row for

## Refusals and errors

- the size's undercut from the tables: `width`, `diameter`, `radius`, `clear_width` (g1 min, mm) and `angle` (30, degrees to the axis); refused for a pitch or form the tables have no row for

## In the reference

The `thread_undercut` query gives a size's row for the panels:

## Also described in

- [Feature definitions › thread › Custom threads with a basis, a designation and a class](../topics/feature-definitions.md#custom-threads-with-a-basis-a-designation-and-a-class)
- [Feature definitions › thread › Thread undercuts from public tables](../topics/feature-definitions.md#thread-undercuts-from-public-tables)
