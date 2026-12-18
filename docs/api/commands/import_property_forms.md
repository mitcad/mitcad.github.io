# `import_property_forms`

Reads the forms of a forms file (the property_forms query's file) into the design: each one new, or replacing the form of its name. A form that cannot be kept refuses the file. One undo step, none when nothing changes.

A command of [Properties › Property forms](../topics/properties.md#property-forms). Run as `{"cmd": "import_property_forms", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` | string |  |  | yes | The forms file's text |

## Example

```json
{
  "cmd": "import_property_forms",
  "text": "{\"format\": \"mitcad-property-forms\", \"version\": 1, \"forms\": [{\"name\": \"Finish\", \"fields\": [{\"set\": \"Manufacturing\", \"key\": \"Finish\", \"editor\": \"choice\", \"choices\": [\"Painted\", \"Raw\"]}]}]}"
}
```

## Result

names.

`names`: its forms, in the file's order, each one new or replacing the design's form of its name. Every form is checked first: one that cannot be kept, or a text that is no forms file, refuses the file. One undo step `Import Property Forms`, none when nothing changes

## Refusals and errors

- Every form is checked first: one that cannot be kept, or a text that is no forms file, refuses the file.
- A form that cannot be kept refuses the file.
