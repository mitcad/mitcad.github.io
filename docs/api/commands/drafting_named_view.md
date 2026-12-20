# `drafting_named_view`

Saves, edits or deletes a named view of a drawing's 2D drafting, one undo step: a window of the model space (or with sheet of that sheet's paper space, millimetres) saved under a name by its center and height (width the height when left out) or by two window corners, the view of that name saved again; rename, category, description and layer_state change a view; delete removes it. Restoring a view is the user's (View on the command line, the drawing panel): read the windows with drafting_named_views.

A command of [2D drafting › 2D drafting: named views › `drafting_named_view`](../topics/2d-drafting.md#drafting_named_view). Run as `{"cmd": "drafting_named_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `name` | string |  |  | yes | The view's name (any case finds it) |
| `category` | string |  |  | no | The view's category |
| `center` | array of number |  |  | no | The window's middle, with height: saves the view |
| `delete` | boolean |  |  | no | Deletes the view |
| `description` | string |  |  | no | The view's description |
| `height` | number |  |  | no | The window's height |
| `layer_state` | string |  |  | no | The layer state restored with it, by name |
| `rename` | string |  |  | no | A new name for the view |
| `sheet` | integer |  |  | no | A sheet (from 0): the view saved is of its paper space; left out, of the model space |
| `twist` | number | rad |  | no | How far the view is turned, radians counter-clockwise, saved with the window |
| `width` | number |  |  | no | The window's width; the height when left out |
| `window` | array of array of number |  |  | no | Two opposite corners of the window: saves the view |

## Example

```json
{
  "cmd": "drafting_named_view",
  "drawing": "D1",
  "name": "Detail A",
  "window": [
    [
      0,
      0
    ],
    [
      200,
      120
    ]
  ]
}
```

```json
{
  "center": [
    380,
    30
  ],
  "cmd": "drafting_named_view",
  "drawing": "D1",
  "height": 60,
  "name": "Title block",
  "sheet": 0,
  "width": 80
}
```

```json
{
  "category": "Details",
  "cmd": "drafting_named_view",
  "drawing": "D1",
  "name": "Detail A",
  "rename": "Detail B"
}
```

## Result

drawing, name, handle, space, sheet, center, height, width, window, twist, ucs, category, description, layer_state; deleted for a deleted view.

## Refusals and errors

- Refused in words: a name DXF's tables do not take (empty, over 255 letters, one of `< > / \ " : ; ? * | , =` or backquote), a name another view has, the name of a 3D view the file keeps, both a window and a middle, a window of no size, a detail over 255 letters or of more than one line, a view that is not there.

## In the reference

- `drafting_named_view` `{drawing, name, sheet?, center?, height?, width?, window?, twist?, category?, description?, layer_state?, rename?, delete?}`, one undo step: with `center` and `height` (`width` the height when left out) or `window` (two opposite corners) it saves that window under the name, of the model space, or with `sheet` (from 0) of that sheet's paper space; a view of that name (any case) is saved again, keeping its handle, its details, its UCS and the groups it was read with (its twist too unless `twist` is given). Without a window it changes the view of that name: `rename`, `category`, `description`, `layer_state`; `delete` removes it. Answers the view as the query does (`deleted` with its name for a deletion). Refused in words: a name DXF's tables do not take (empty, over 255 letters, one of `< > / \ " : ; ? * | , =` or backquote), a name another view has, the name of a 3D view the file keeps, both a window and a middle, a window of no size, a detail over 255 letters or of more than one line, a view that is not there.
