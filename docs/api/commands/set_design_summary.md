# `set_design_summary`

Sets the design's summary; a field left out keeps its value, an empty text removes it.

A command of [Properties › Design properties](../topics/properties.md#design-properties). Run as `{"cmd": "set_design_summary", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `author` | string |  |  | no | Its author |
| `comments` | string |  |  | no | Its comments |
| `keywords` | string |  |  | no | Its keywords |
| `subject` | string |  |  | no | Its subject |
| `title` | string |  |  | no | Its title |

## Example

```json
{
  "cmd": "set_design_summary",
  "keywords": "steel, wall",
  "title": "Bracket"
}
```

## Result

changed, summary.

`changed` (how many changed), `summary` as the query's. One undo step, `Design Properties`; none when nothing changes. A user's text over an imported one keeps the import's value beside it (`edited` in `property_sets`)
