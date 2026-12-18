# `drawing_hatch`

Tells which body a point on a section view falls on and how the sheet hatches it: its own and its component's choices and whether it is cut.

A query of [Section hatching per body](../topics/section-hatching-per-body.md). Asked as `{"query": "drawing_hatch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `view` |  |  |  |  |  |
| `at` |  |  |  |  | (a sheet point on the view) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": [
    251.5,
    118.0
  ],
  "drawing": "D1",
  "query": "drawing_hatch",
  "view": 2
}
```

## Result

`body` and `occurrence` found at the point as `edit_drawing_hatch` finds them, `body_choice` and `component_choice` (the sheet's choices for the body and for its occurrence, or null), `library_not_sectioned`, `sectioned` (whether the sheet's sections cut it)

## Refusals and errors

- Refused in words: a spacing out of range (`the hatch spacing is 0.5 to 20 mm on the sheet`), another angle (`a hatch's angle is 45 or 135 degrees, not 60`), `of: component` on a body in no component, what the view does not show, a point on no body, a cut sheet.

## In the reference

```json
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "body": "F6.b0", "sectioned": false}
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "at": [251.5, 118.0], "angle": 135, "spacing": 4}
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "body": "F4.b0", "angle": null}
{"query": "drawing_hatch", "drawing": "D1", "view": 2, "at": [251.5, 118.0]}
```

Refused in words: a spacing out of range (`the hatch spacing is 0.5 to 20 mm on the sheet`), another angle (`a hatch's angle is 45 or 135 degrees, not 60`), `of: component` on a body in no component, what the view does not show, a point on no body, a cut sheet.

## Also described in

- [Section hatching per body](../topics/section-hatching-per-body.md)
- [Local sections › Adding and editing local sections](../topics/local-sections.md#adding-and-editing-local-sections)
