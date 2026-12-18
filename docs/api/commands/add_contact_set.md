# `add_contact_set`

Adds a contact set: occurrences whose bodies stop each other's motion.

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "add_contact_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrences` | array of string |  |  | yes | Its occurrences (paths of uids or names) |
| `name` | string |  |  | no | Its name, unique; default the next Contact<n> (Contact1, Contact2, ...) |
| `suppressed` | boolean |  | `false` | no | Suppressed |

## Example

```json
{
  "cmd": "add_contact_set",
  "name": "Stops",
  "occurrences": [
    "Arm:1",
    "Base:1"
  ]
}
```

## Result

name.

`name`; undo step `Add Contact1`
