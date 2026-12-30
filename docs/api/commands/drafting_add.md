# `drafting_add`

Adds 2D drafting entities to a drawing's model space, or with sheet to that sheet's paper space, in one undo step. Each entity is written as the design file keeps it: type (LINE, CIRCLE, ARC, LWPOLYLINE, TEXT, HATCH and the others of the drafting_query result) with its fields, its layer by name or handle (the current layer when left out); its handle is given.

A command of [2D drafting › Model space and paper spaces › `drafting_add`](../topics/2d-drafting.md#drafting_add). Run as `{"cmd": "drafting_add", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `entities` | array of object |  |  | yes | The entities, without handles |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the drawing's model space |

## Example

```json
{
  "cmd": "drafting_add",
  "drawing": "D1",
  "entities": [
    {
      "end": [
        100,
        0
      ],
      "start": [
        0,
        0
      ],
      "type": "LINE"
    }
  ]
}
```

## Result

drawing, handles.

## In the reference

```json
{"cmd": "drafting_add", "drawing": "D1",
 "entities": [{"type": "LINE", "start": [0, 0], "end": [100, 0]},
              {"type": "CIRCLE", "layer": "0", "center": [50, 20], "radius": 10}]}
```

- `drawing`: by id or name. `sheet` (from 0): that sheet's paper space; left out, the model space.
- `entities`: each as the design file keeps it, without `handle`; `layer` by name or handle (left out: the current layer); `linetype` one of the tables'.
- One undo step, `Add 2 entities to the model space of Drawing1`.
- Answer: `drawing`, `handles` (in the order given).
