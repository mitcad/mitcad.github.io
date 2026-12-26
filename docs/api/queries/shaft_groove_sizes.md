# `shaft_groove_sizes`

Lists the retaining ring grooves and keyways the standards have for a shaft's or a bore's face, or for a diameter: each standard's sizes with their width, bottom diameter or depth, margin, key lengths and tolerances, and the size that follows the diameter, as a shaft_groove feature reads them.

A query of [Shaft grooves › shaft_groove_sizes](../topics/shaft-grooves.md#shaft_groove_sizes). Asked as `{"query": "shaft_groove_sizes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face` | boolean | mm | `false` | no | (`{"body", "face"}`, a shaft's side or a bore's wall) and optionally its `component` (the active one without it), or `diameter` (mm) and `hole` (a bore's; default false). |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "face": {
    "body": "F2.b0",
    "face": "F2:side0"
  },
  "kind": "retaining_ring",
  "query": "shaft_groove_sizes"
}
```

## Result

what the standards have for it: `diameter`, `hole`, `length` (the face's; null for a `diameter`), `standards` and `fits` (the width's tolerance class of each `fit`)
