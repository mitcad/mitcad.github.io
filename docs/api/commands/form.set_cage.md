# `form.set_cage`

Replaces the cage whole (an editor's own edit, an import), keeping the earlier cage's next ids; undo step Edit Cage in <Form>.

A command of [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands). Run as `{"cmd": "form.set_cage", …}`.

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

## Also described in

- [Feature definitions › form](../topics/feature-definitions.md#form)
