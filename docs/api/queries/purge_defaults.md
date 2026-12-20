# `purge_defaults`

Gives the purge volumes that a material of a color takes when it has none of its own.

A query of [Purge volumes](../topics/purge-volumes.md). Asked as `{"query": "purge_defaults", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `color` |  |  |  |  | (`#RRGGBB`; mid grey when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "color": "#FF0000",
  "query": "purge_defaults"
}
```

## Result

`{purge_into, purge_out}`: what a material of that colour without its own values takes (the material editor's empty fields)
