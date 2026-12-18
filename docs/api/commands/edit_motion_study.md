# `edit_motion_study`

Renames a motion study, changes its steps or replaces its keys.

A command of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Run as `{"cmd": "edit_motion_study", …}`.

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

`name`

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
