# `drafting_add_text_style`

Adds a text style to a drawing's 2D drafting as Standard is: the sheets' font, each text's own height, width factor 1, upright, in one undo step. A name is refused when empty, with one of < > / \ " : ; ? * | , = ` or another style's (without case).

A command of [2D drafting › Texts, multileaders, tables and text styles › `drafting_add_text_style`](../topics/2d-drafting.md#drafting_add_text_style). Run as `{"cmd": "drafting_add_text_style", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `current` | boolean |  |  | no | Make it the current text style, the one new texts are written in |
| `name` | string |  |  | no | Its name; left out, the next free StyleN |

## Example

```json
{
  "cmd": "drafting_add_text_style",
  "current": true,
  "drawing": "D1",
  "name": "Notes"
}
```

## Result

drawing, style (its handle), name.

## Refusals and errors

- `name` left out: the next free `StyleN`; refused when empty, with one of `<>/\":;?*|,=` and a backquote, or another style's (without case).
- A name is refused when empty, with one of < > / \ " : ; ?

## In the reference

```json
{"cmd": "drafting_add_text_style", "drawing": "D1", "name": "Notes", "current": true}
```

- `name` left out: the next free `StyleN`; refused when empty, with one of `<>/\":;?*|,=` and a backquote, or another style's (without case). A new style is as `Standard` is.
- One undo step, `Add text style Notes to Drawing1`. Answer: `drawing`, `style` (its handle), `name`.
