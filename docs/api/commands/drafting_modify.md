# `drafting_modify`

Replaces entities of a drawing's model space, or with sheet of that sheet's paper space, in one undo step: each whole, named by its handle, its layer kept when left out. Refused for a handle the space lacks.

A command of [2D drafting › Model space and paper spaces › `drafting_modify`](../topics/2d-drafting.md#drafting_modify). Run as `{"cmd": "drafting_modify", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `entities` | array of object |  |  | yes | The entities, each with its handle |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the drawing's model space |

## Example

```json
{
  "cmd": "drafting_modify",
  "drawing": "D1",
  "entities": [
    {
      "end": [
        50,
        0
      ],
      "handle": "2A",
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

## Refusals and errors

- One undo step; refused, with nothing changed, for a handle the space lacks.
- Refused for a handle the space lacks.

## In the reference

```json
{"cmd": "drafting_modify", "drawing": "D1",
 "entities": [{"handle": "2A", "type": "LINE", "start": [0, 0], "end": [50, 0]}]}
```

- Each entity replaces the one with its `handle` whole (its layer kept when left out), in its place in the draw order. One undo step; refused, with nothing changed, for a handle the space lacks.
- Answer: `drawing`, `handles`.
