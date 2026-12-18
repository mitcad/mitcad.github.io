# `edit_contact_set`

Renames a contact set, replaces its occurrences or suppresses it.

A command of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Run as `{"cmd": "edit_contact_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The contact set by its name |
| `new_name` | string |  |  | no | Its new name |
| `occurrences` | array of string |  |  | no | Its occurrences, replacing all |
| `suppressed` | boolean |  |  | no | Suppressed |

## Example

```json
{
  "cmd": "edit_contact_set",
  "name": "Stops",
  "suppressed": true
}
```

## Result

`name` (the new one); undo steps `Suppress Contact1`, `Unsuppress Contact1`, `Edit Contact1`; a change that changes nothing is no undo step
