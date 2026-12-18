# `save_property_form`

Saves a property form: a new one, or the form of that name replaced in its place. Its fields are shown in order; each writes one typed property. One undo step that recomputes nothing, none when nothing changes.

A command of [Properties › Property forms](../topics/properties.md#property-forms). Run as `{"cmd": "save_property_form", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fields` | array of object |  |  | yes | The fields, in the order the form shows them |
| `name` | string |  |  | yes | The form's name; case does not matter |

## Example

```json
{
  "cmd": "save_property_form",
  "fields": [
    {
      "editor": "text",
      "key": "Material number",
      "required": true,
      "set": "Purchasing"
    },
    {
      "choices": [
        "Acme Steel",
        "Nordic Metals"
      ],
      "default": "Acme Steel",
      "editor": "choice",
      "key": "Supplier",
      "set": "Purchasing"
    },
    {
      "editor": "number",
      "key": "Weight",
      "set": "Purchasing"
    },
    {
      "default": false,
      "editor": "yes_no",
      "key": "Stocked",
      "set": "Purchasing"
    }
  ],
  "name": "Purchasing"
}
```

## Result

name, fields (how many).

`name`, `fields` (how many). A new form, or the form of that name (case does not matter) replaced in its place; undo step `Save Property Form <name>` (nothing to recompute), none when nothing changes. Refused: no name, no fields, a set and key twice, the `Computed` set or a print settings set, a `choice` field without choices or another field with them, a default its editor does not take

## Refusals and errors

- Refused: no name, no fields, a set and key twice, the `Computed` set or a print settings set, a `choice` field without choices or another field with them, a default its editor does not take

## In the reference

```json
{"cmd": "save_property_form", "name": "Purchasing", "fields": [
  {"set": "Purchasing", "key": "Material number", "editor": "text", "required": true},
  {"set": "Purchasing", "key": "Supplier", "editor": "choice",
   "choices": ["Acme Steel", "Nordic Metals"], "default": "Acme Steel"},
  {"set": "Purchasing", "key": "Weight", "editor": "number"},
  {"set": "Purchasing", "key": "Stocked", "editor": "yes_no", "default": false}]}
{"cmd": "apply_property_form", "name": "Purchasing", "owner": "C1",
 "values": ["000123", "Nordic Metals", "2.5", true]}
→ {"owner": "C1", "changed": 4}
```

The window: app/COMMANDS.md.

## Also described in

- [Properties › Property forms](../topics/properties.md#property-forms)
