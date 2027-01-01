# `delete_named_place`

Deletes a Named Place; links to it are broken.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "delete_named_place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The Named Place (P2), as the notebook query lists it |

## Example

```json
{
  "cmd": "delete_named_place",
  "id": "P1"
}
```
