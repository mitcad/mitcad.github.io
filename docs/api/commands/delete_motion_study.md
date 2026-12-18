# `delete_motion_study`

Deletes a motion study.

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "delete_motion_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The motion study by its name |

## Example

```json
{
  "cmd": "delete_motion_study",
  "name": "Swing"
}
```

## Result

`{}`; undo step `Delete Study1`
