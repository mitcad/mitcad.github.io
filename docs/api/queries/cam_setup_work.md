# `cam_setup_work`

Gives the work zero, axes, stock and stock material a new or edited CAM setup would have with the fields given, and where its toolpath patterns' copies would be, or why those fields would be refused or could not be machined, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_setup_work", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name; a new setup when left out) |
| `changes` |  |  |  |  | (the fields of `cam_setup_add` / `cam_setup_edit`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "changes": {
    "machine": "mill"
  },
  "query": "cam_setup_work"
}
```

## Result

`work`: the work that setup would have with those fields, as `cam_setups` gives it (`{error}` where a setup kept with them cannot be machined: a bar shorter than the part, no spindle axis), or `{error, refused: true}` with the reason the fields would be refused; the design is unchanged (the setup panel draws its work zero from it and warns with the `error`); with `patterns` in the `changes` also `patterns`, the rows `cam_setups` would give them ([Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns))

## Refusals and errors

- `work`: the work that setup would have with those fields, as `cam_setups` gives it (`{error}` where a setup kept with them cannot be machined: a bar shorter than the part, no spindle axis), or `{error, refused: true}` with the reason the fields would be refused; the design is unchanged (the setup panel draws its work zero from it and warns with the `error`); with `patterns` in the `changes` also `patterns`, the rows `cam_setups` would give them ([Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns))
- Gives the work zero, axes, stock and stock material a new or edited CAM setup would have with the fields given, and where its toolpath patterns' copies would be, or why those fields would be refused or could not be machined, without changing the design.

## Also described in

- [CAM: setups, operations and machines › Work coordinates](../topics/cam-setups-operations-and-machines.md#work-coordinates)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
