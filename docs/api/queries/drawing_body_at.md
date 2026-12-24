# `drawing_body_at`

Tells which body of a drawing view lies under a point on the sheet, with the component that places it and how many other views of the drawing draw them, as edit_drawing_view hides them in views.

A query of [Bodies and components hidden in a view](../topics/bodies-and-components-hidden-in-a-view.md). Asked as `{"query": "drawing_body_at", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `view` |  |  |  |  |  |
| `at` | value | mm |  |  | (sheet mm) |
| `picked` |  |  |  | no | (optional): bodies picked on the view, a list as `hide_placements`' |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": [
    150,
    180
  ],
  "drawing": "D1",
  "query": "drawing_body_at",
  "view": 1
}
```

## Result

`drawing`, `view`, `body`, `occurrence`, `name`, `occurrence_name`, `bodies`, `components`, `other_views` (`bodies` and `components`: counts); `body: null` and nothing more where no body lies

## In the reference

What lies under a point of a view, named as `hide_placements` takes it:

```json
{"query": "drawing_body_at", "drawing": "D1", "view": 1, "at": [150, 180]}
→ {"drawing": "D1", "view": 1, "body": "F4.b0", "occurrence": "O2",
   "name": "Body1", "occurrence_name": "Pin:1",
   "bodies": [{"body": "F4.b0", "occurrence": "O2"}],
   "components": [{"occurrence": "O2"}],
   "other_views": {"bodies": 2, "components": 2}}
```

The body is the one of the edge a click there picks ([What a click takes](../topics/picks-on-drawing-views.md#what-a-click-takes)), else of the cut face there, else of the face nearest the eye. When it is one of the `picked` bodies, `bodies` lists them all, each once. `components` are the occurrences the `bodies` lie in; `other_views` counts the drawing's other views that draw any of them. `body` is null where no body lies, on a cut sheet and for a view that hides no bodies of its own.

## Also described in

- [Bodies and components hidden in a view](../topics/bodies-and-components-hidden-in-a-view.md)
