# `drafting_current_plot_style`

Sets the plot style new objects of a drawing of named plot styles take (CPLOTSTYLE), in one undo step: ByLayer, ByBlock or a named style (added to the drawing's names when it lacks it). Refused in a color-dependent drawing.

A command of [2D drafting › Plot style tables and named plot styles › `drafting_current_plot_style`](../topics/2d-drafting.md#drafting_current_plot_style). Run as `{"cmd": "drafting_current_plot_style", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `style` | string |  |  | yes | ByLayer, ByBlock or a style of the sheet's named table |

## Example

```json
{
  "cmd": "drafting_current_plot_style",
  "drawing": "D1",
  "style": "Thick"
}
```

## Result

drawing, style.

## Refusals and errors

- Refused in a color-dependent drawing.

## In the reference

```json
{"cmd": "drafting_current_plot_style", "drawing": "D1", "style": "Thick"}
```

- `style`: `ByLayer`, `ByBlock` or a named style (added to the drawing's names when it lacks it), the style new entities take. Refused in a color-dependent drawing. One undo step. Answer: `drawing`, `style`.

## Also described in

- [2D drafting: defaults of new entities](../topics/2d-drafting-defaults-of-new-entities.md)
