# `cam_setup_edit`

Changes a CAM setup's fields; {"visible"} alone shows or hides its toolpaths.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_setup_edit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | object |  |  | yes | The fields to set; each field optional, those given are set (model_reference {"section": "CAM: setups, operations and machines"}) |
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |
| `library` | one of `base`, `user`, `project` |  |  | no | The stock_material is that library's item, copied into the design (or its copy reused) in the same undo step |
| `project` | string |  |  | no | The project library's folder |

## Example

```json
{
  "changes": {
    "dialect": null,
    "work_offset": 2
  },
  "cmd": "cam_setup_edit",
  "setup": 1
}
```

```json
{
  "changes": {
    "stock_material": {
      "from": "body"
    }
  },
  "cmd": "cam_setup_edit",
  "setup": 1
}
```

```json
{
  "changes": {
    "visible": false
  },
  "cmd": "cam_setup_edit",
  "setup": "Top"
}
```

## Result

`{}`; undo `Edit CAM Setup`; `{"visible"}` alone: undo `Hide <setup>` / `Show <setup>`, none when unchanged. Refused: a `dialect` set to one MitCad does not write for ("MitCad does not write G-code for that controller."); one the design file had (another build's) stays through other changes and `cam_post` refuses it

## Refusals and errors

- Refused: a `dialect` set to one MitCad does not write for ("MitCad does not write G-code for that controller."); one the design file had (another build's) stays through other changes and `cam_post` refuses it

## Also described in

- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [CAM: setups, operations and machines › The setup's and an operation's eye](../topics/cam-setups-operations-and-machines.md#the-setups-and-an-operations-eye)
- [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: posts, machines and tool libraries › CAM: the next tool selected ahead of its change](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-next-tool-selected-ahead-of-its-change)
- [CAM: turning on a lathe › Lathe setups](../topics/cam-turning-on-a-lathe.md#lathe-setups)
- [CAM: points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: points profiles for turning › Points profiles edited, copied, shown and deleted](../topics/cam-points-profiles-for-turning.md#points-profiles-edited-copied-shown-and-deleted)
- [CAM: Reverse Z on a lathe setup](../topics/cam-reverse-z-on-a-lathe-setup.md)
- [CAM: manual G-code › Manual G-code in a lathe setup](../topics/cam-manual-g-code.md#manual-g-code-in-a-lathe-setup)
- [CAM: manual G-code › Manual G-code in a mill setup](../topics/cam-manual-g-code.md#manual-g-code-in-a-mill-setup)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
