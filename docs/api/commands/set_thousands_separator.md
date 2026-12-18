# `set_thousands_separator`

Turns the design's thousands separator of property values on or off: numbers and quantities of 1000 and more are shown with their digits grouped by three (1,234.500 kg; 1.234,500 kg on a drawing with a decimal comma) in Property Sets, title blocks, references and bills of materials. Values being edited and CSV exports stay ungrouped. Saved with the design; one undo step that recomputes nothing, none when nothing changes.

A command of [Properties › Property value formats](../topics/properties.md#property-value-formats). Run as `{"cmd": "set_thousands_separator", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `on` | boolean |  |  | yes | true: grouped; false: as before |

## Example

```json
{
  "cmd": "set_thousands_separator",
  "on": true
}
```

```json
{
  "cmd": "set_thousands_separator",
  "on": false
}
```

## Result

decimals, thousands_separator.

`{"decimals", "thousands_separator"}` as the `physical_decimals` query; undo step `Thousands Separator` (nothing to recompute), none when nothing changes

## In the reference

The window: app/COMMANDS.md.

## Also described in

- [Properties › Property value formats](../topics/properties.md#property-value-formats)
