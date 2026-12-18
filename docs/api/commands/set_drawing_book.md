# `set_drawing_book`

Sets the design's drawing book: existing drawings of the design and of the designs it links, in the book's order, printed as one job with an optional cover page. Each field given replaces the book's. The drawings are references, checked by the drawing_book query (a drawing that is gone, a design no longer linked). One undo step that recomputes nothing.

A command of [The drawing book](../topics/the-drawing-book.md). Run as `{"cmd": "set_drawing_book", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cover` | boolean |  | `false` | no | A cover page with the title before the first sheet |
| `drawings` | array of object |  |  | no | The book's drawings in its order; a drawing once |
| `title` | string |  |  | no | The book's title, on its cover page |

## Example

```json
{
  "cmd": "set_drawing_book",
  "cover": true,
  "drawings": [
    {
      "drawing": "D1"
    },
    {
      "drawing": "D2",
      "name": "Drawing1",
      "source": "part.mitcad"
    }
  ],
  "title": "Project"
}
```

## Result

changed, drawings (the count).

`changed`, `drawings` (the count); undo step `Edit Drawing Book`

## Refusals and errors

- A drawing listed twice, or a `source` that is empty, is refused.

## In the reference

```json
{"cmd": "set_drawing_book", "title": "Project", "cover": true,
 "drawings": [{"source": "b.mitcad", "drawing": "D1", "name": "Drawing1"},
              {"source": "a.mitcad", "drawing": "D1", "name": "Drawing1"},
              {"drawing": "D1"}]}
```

A design's own drawing without `name` takes its name. The undo step recomputes nothing; a book as it was is no step. A drawing listed twice, or a `source` that is empty, is refused. The drawings are not looked up by the command (a linked file may be unreadable for the moment); the `drawing_book` query checks them.

## Also described in

- [The drawing book](../topics/the-drawing-book.md)
