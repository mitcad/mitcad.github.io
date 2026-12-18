# `form.crease`

Creases cage edges and makes vertices corners, or smooths them again; undo step Crease in <Form>.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.crease", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `form` | string |  |  | yes | The Form (its uid) |
| `edges` | array of array of integer |  |  | no | The edges creased |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `sharpness` | number or null |  |  | no | Left out or null: sharp for good; a number: sharp for that many subdivision steps; 0: smooth again (the vertices no longer corners) |
| `vertices` | array of integer |  |  | no | The vertices made corners: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |

## Example

```json
{
  "cmd": "form.crease",
  "edges": [
    [
      1,
      2
    ],
    [
      2,
      3
    ]
  ],
  "form": "F1"
}
```

```json
{
  "cmd": "form.crease",
  "form": "F1",
  "sharpness": 0,
  "vertices": [
    5
  ]
}
```

## Result

undo step `Crease in Form1`
