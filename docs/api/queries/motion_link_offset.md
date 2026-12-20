# `motion_link_offset`

Gives the offset a motion link between two joints would take as built.

A query of [Motion links › Motion link commands and queries](../topics/motion-links.md#motion-link-commands-and-queries). Asked as `{"query": "motion_link_offset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` |  |  |  |  |  |
| `b` |  |  |  |  |  |
| `coupling` |  |  |  |  |  |
| `reverse` |  |  |  |  |  |
| `component` |  |  |  |  | (as `add_motion_link`; the active component when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "a": {
    "joint": "F7",
    "motion": "rz"
  },
  "b": {
    "joint": "F8",
    "motion": "tx"
  },
  "coupling": {
    "radius": {
      "geometry": {
        "body": "F4.b0",
        "face": "F4:side(c1)"
      },
      "occurrence": "O2"
    },
    "type": "rack_pinion"
  },
  "query": "motion_link_offset"
}
```

## Result

`offset`: what `as_built` would give (Motion Link's panel)
