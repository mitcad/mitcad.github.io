# `add_motion_study`

Adds a motion study: joints' motions keyed at steps.

A command of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Run as `{"cmd": "add_motion_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `keys` | array of object |  | `[]` | no | Its keys |
| `name` | string |  |  | no | Its name, unique; default Study<n> |
| `steps` | integer |  |  | no | Its number of steps; default the standard count |

## Example

```json
{
  "cmd": "add_motion_study",
  "keys": [
    {
      "joint": "Revolute1",
      "motion": "rz",
      "points": [
        [
          0,
          0
        ],
        [
          100,
          "90 deg"
        ]
      ]
    }
  ],
  "name": "Swing",
  "steps": 100
}
```

## Result

name.

`name`; undo step `Add Study1`

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
