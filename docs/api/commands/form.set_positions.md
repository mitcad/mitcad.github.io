# `form.set_positions`

Puts cage vertices where they were dragged; undo step Drag in <Form>.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.set_positions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `form` | string |  |  | yes | The Form (its uid) |
| `positions` | array of object |  |  | yes | Where each vertex goes |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cmd": "form.set_positions",
  "form": "F1",
  "positions": [
    {
      "at": [
        12,
        0,
        0
      ],
      "vertex": 2
    }
  ]
}
```

## Result

undo step `Drag in Form1`
