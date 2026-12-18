# `delete_contact_set`

Deletes a contact set.

A command of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Run as `{"cmd": "delete_contact_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The contact set by its name |

## Example

```json
{
  "cmd": "delete_contact_set",
  "name": "Stops"
}
```
