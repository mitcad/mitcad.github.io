# `form.set_cage`

Replaces the cage whole (an editor's own edit, an import), keeping the earlier cage's next ids; undo step Edit Cage in <Form>.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.set_cage", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cage` | object | mm |  | yes | The new cage: vertices [{id, at [x, y, z] mm}], faces [{id, vertices (counter-clockwise from outside, three or more)}], creases [{edge [a, b], sharpness}], corners, symmetry {origin, normal}, next_vertex, next_face (model_reference {"feature": "form"}) |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cage": {
    "faces": [
      {
        "id": 1,
        "vertices": [
          1,
          3,
          2
        ]
      },
      {
        "id": 2,
        "vertices": [
          1,
          2,
          4
        ]
      },
      {
        "id": 3,
        "vertices": [
          1,
          4,
          3
        ]
      },
      {
        "id": 4,
        "vertices": [
          2,
          3,
          4
        ]
      }
    ],
    "vertices": [
      {
        "at": [
          0,
          0,
          0
        ],
        "id": 1
      },
      {
        "at": [
          10,
          0,
          0
        ],
        "id": 2
      },
      {
        "at": [
          0,
          10,
          0
        ],
        "id": 3
      },
      {
        "at": [
          0,
          0,
          10
        ],
        "id": 4
      }
    ]
  },
  "cmd": "form.set_cage",
  "form": "F1"
}
```

## Result

the cage replaced whole (an editor's own edit, an import), undo step `Edit Cage in Form1`

## In the reference

**The definition** (`add_feature`, `edit_feature`, the design file):

- `next_vertex`, `next_face` (in the cage, written once an edit gave or took out an id): the ids the next new vertex and face get at least, so that an id that went is never given again and a later feature's reference to a face that is gone finds no new one. `form.set_cage` keeps the earlier cage's.

## Also described in

- [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md)
