# `cam_setup_add`

Adds a CAM setup: one clamping of the stock.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_setup_add", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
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

- [A setup's chosen program units](../topics/a-setups-chosen-program-units.md)
- [CAM: the next tool selected ahead of its change](../topics/cam-the-next-tool-selected-ahead-of-its-change.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: manual G-code in a lathe setup](../topics/cam-manual-g-code-in-a-lathe-setup.md)
- [CAM: Points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: A lathe job without a model end to end](../topics/cam-a-lathe-job-without-a-model-end-to-end.md)
