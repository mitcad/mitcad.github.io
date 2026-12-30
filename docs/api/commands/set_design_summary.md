# `set_design_summary`

Sets the design's summary and Component name; a field left out keeps its value, an empty text removes it.

A command of [Properties › Design properties](../topics/properties.md#design-properties). Run as `{"cmd": "set_design_summary", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `author` | string |  |  | no | Its author |
| `comments` | string |  |  | no | Its comments |
| `component_name` | string |  |  | no | Its Component name, the name of its root component: what an assembly that links the design calls it; empty for none, then the file's name is used |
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

changed, summary, component_name.

`changed` (how many changed), `summary` and `component_name` as the query's. A component name another component has refuses the whole command. One undo step, `Design Properties`; none when nothing changes. A user's text over an imported one keeps the import's value beside it (`edited` in `property_sets`)

## Refusals and errors

- A component name another component has refuses the whole command.
