# `set_parameter_group_properties`

Changes a parameter group's properties as a section of the design's form, in one undo step that recomputes nothing.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "set_parameter_group_properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `group` | string |  |  | yes | The group's path |
| `collapsed` | boolean |  |  | no | The section starts collapsed |
| `help` | string or null |  |  | no | A sentence shown under the title; null or "" clears it |
| `icon` | string or null |  |  | no | An icon name of the app's icon set; null or "" clears it |
| `label` | string or null |  |  | no | The section's title; null or "": the group's own name |
| `order` | array of string |  |  | no | The group's own parameters in form order; those not listed follow in the order they were made |
| `published` | boolean or null |  |  | no | Its parameters are on the form (true) or not (false); null: as its parent group. A parameter's own flag goes first |
| `visible_when` | string or null |  |  | no | A condition: the section and everything in it is shown only while it holds; null or "" removes it |

## Example

```json
{
  "cmd": "set_parameter_group_properties",
  "group": "Size",
  "label": "Overall size",
  "published": true
}
```

## Result

group.

`group`
