# `cam_setup_add`

Adds a CAM setup: one clamping of the stock.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_setup_add", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `library` | one of `base`, `user`, `project` |  |  | no | The stock_material is that library's item, copied into the design (or its copy reused) in the same undo step |
| `project` | string |  |  | no | The project library's folder |
| `setup` | object |  |  | no | The setup's fields; left out: every default; each field optional, those given are set (model_reference {"section": "CAM: setups, operations and machines"}) |

## Example

```json
{
  "cmd": "cam_setup_add",
  "setup": {
    "name": "Top",
    "safe_height": 10
  }
}
```

```json
{
  "cmd": "cam_setup_add"
}
```

## Result

setup (its id).

`{"setup": id}`; undo `Add CAM Setup`. Refused: an unknown machine, a body not at the marker, a reference or value that does not resolve, an occurrence that is gone or missing (a component placed twice)

## Refusals and errors

- Refused: an unknown machine, a body not at the marker, a reference or value that does not resolve, an occurrence that is gone or missing (a component placed twice)

## Also described in

- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries)
- [CAM: posts, machines and tool libraries › CAM: the next tool selected ahead of its change](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-next-tool-selected-ahead-of-its-change)
- [CAM: points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: points profiles for turning › A lathe setup without bodies](../topics/cam-points-profiles-for-turning.md#a-lathe-setup-without-bodies)
- [CAM: manual G-code › Manual G-code in a lathe setup](../topics/cam-manual-g-code.md#manual-g-code-in-a-lathe-setup)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
