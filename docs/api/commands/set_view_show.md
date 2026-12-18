# `set_view_show`

View > Show of the whole design: shows or hides every origin, construction feature or sketch whatever their own light bulbs say; a kind left out stays as it is.

A command of [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design). Run as `{"cmd": "set_view_show", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `construction` | boolean |  |  | no | Construction planes, axes and points |
| `origins` | boolean |  |  | no | The design's origin and the joint origins |
| `sketches` | boolean |  |  | no | Sketches |

## Example

```json
{
  "cmd": "set_view_show",
  "sketches": false
}
```

## Result

undo step `Hide All Construction` / `Show All Sketches` (several joined by `, `)
