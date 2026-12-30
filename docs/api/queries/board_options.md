# `board_options`

Gives the options a circuit board linked from its board file is read with: which holes are drilled, whether its copper and silkscreen are bodies, whether stand-ins come in for footprints without a model and parts left out of the bill of materials with theirs, and the file it follows.

A query of [Circuit boards](../topics/circuit-boards.md). Asked as `{"query": "board_options", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C2",
  "query": "board_options"
}
```

## Result

`component`, `holes`, `copper`, `silkscreen`, `stand_ins`, `bom_excluded`, `path` (the link's), `file` (its name). Refused for a component that is not a linked board (`<name> is not a linked circuit board`)

## Refusals and errors

- Refused for a component that is not a linked board (`<name> is not a linked circuit board`)

## Also described in

- [Replace Component](../topics/replace-component.md)
- [Circuit boards › Board stand-ins and the BOM](../topics/circuit-boards.md#board-stand-ins-and-the-bom)
