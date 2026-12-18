# `cam_setup_edit`

Changes a CAM setup's fields; {"visible"} alone shows or hides its toolpaths.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_setup_edit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | object |  |  | yes | The fields to set; each field optional, those given are set (model_reference {"section": "CAM: setups, operations and machines"}) |
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |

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

## In the reference

- **Eye** (`visible`, default true; the file writes it only when false): the setup's toolpaths drawn in the view, the Browser's eye, kept in the design. `cam_setup_edit` with `{"visible"}` alone is one undo step named as a body's eye (`Hide Setup 1`, `Show Setup 1`), checks nothing else and marks no toolpath out of date; `cam_setups` reports it on every setup.

## Also described in

- [A setup's chosen program units](../topics/a-setups-chosen-program-units.md)
- [CAM: the next tool selected ahead of its change](../topics/cam-the-next-tool-selected-ahead-of-its-change.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
- [CAM: manual G-code in a lathe setup](../topics/cam-manual-g-code-in-a-lathe-setup.md)
- [Reverse Z on a lathe setup](../topics/reverse-z-on-a-lathe-setup.md)
- [CAM: Points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: Points profiles deleted](../topics/cam-points-profiles-deleted.md)
