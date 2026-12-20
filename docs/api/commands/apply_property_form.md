# `apply_property_form`

Applies a property form to a component, occurrence or body: every field is checked first, and a blank required field or a value that does not fit its editor refuses the whole form, naming the fields. Then each value that differs from the one shown is set as an ordinary typed property, and a blank field removes the owner's own value; all as one undo step, none when nothing changes.

A command of [Properties › Property forms](../topics/properties.md#property-forms). Run as `{"cmd": "apply_property_form", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The form |
| `owner` | string |  |  | yes | The owner by id or name: a component (C2, C0 the root), an occurrence (O3, Wall:2, O1/O4) or a body (F7.b0) |
| `values` | array of string or number or boolean or null |  |  | yes | One value per field, in the form's order; null or empty text for an empty field |

## Example

```json
{
  "cmd": "apply_property_form",
  "name": "Purchasing",
  "owner": "C1",
  "values": [
    "000123",
    "Acme Steel",
    "2.5",
    true
  ]
}
```

## Result

owner, changed (how many properties changed).

`owner`, `changed` (how many properties changed). Every field is checked first; a blank required field or a value that does not fit refuses the whole form, its message naming each field (`Material number needs a value; Weight needs a number, not “12x”`). Then each value that differs from the one the owner shows is set as an ordinary typed property (`set_property` underneath: the existing property's type when the editor fits it, an own type's allowed values checked, else the editor's type: `text`, `number`, `boolean`, or the type the editor names; a parameter reference that does not fit says why), and a blank field removes the owner's own value; all as one undo step `Apply <form>`, none when nothing changes

## Refusals and errors

- Every field is checked first; a blank required field or a value that does not fit refuses the whole form, its message naming each field (`Material number needs a value; Weight needs a number, not “12x”`).
- Applies a property form to a component, occurrence or body: every field is checked first, and a blank required field or a value that does not fit its editor refuses the whole form, naming the fields.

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
