# `gear_link`

Gives the motion link command that links a gear to its mate, or the reason it cannot.

A query of [Gears › gear](../topics/gears.md#gear). Asked as `{"query": "gear_link", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `gear` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "gear": "F5",
  "query": "gear_link"
}
```

## Result

`command`: the `add_motion_link` `link_gears` would run, or `reason` why it cannot
