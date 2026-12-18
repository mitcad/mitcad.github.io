# `edit_motion_study`

Renames a motion study, changes its steps or replaces its keys.

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "edit_motion_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The motion study by its name |
| `keys` | array of object |  |  | no | Its keys, replacing all |
| `new_name` | string |  |  | no | Its new name |
| `steps` | integer |  |  | no | Its number of steps |

## Example

```json
{
  "cmd": "edit_motion_study",
  "name": "Swing",
  "new_name": "Open",
  "steps": 50
}
```

## Result

name.

`name` (the new one); undo step `Edit Study1`; a change that changes nothing is no undo step

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
