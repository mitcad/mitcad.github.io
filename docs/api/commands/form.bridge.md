# `form.bridge`

Joins two openings, or two runs of open edges of as many edges each, with a strip of quads. On a symmetric cage the mirror image is bridged too.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.bridge", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edges` | array of array of integer |  |  | yes | The boundary edges of both sides; the runs they make along the boundary are the two sides |
| `form` | string |  |  | yes | The Form (its uid) |
| `loops` | boolean |  | `false` | no | Each edge stands for the whole opening it lies on: one edge a side is enough |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `segments` | integer |  | `1` | no | Rows of quads across the strip |

## Example

```json
{
  "cmd": "form.bridge",
  "edges": [
    [
      9,
      10
    ],
    [
      101,
      102
    ]
  ],
  "form": "F1",
  "loops": true,
  "segments": 2
}
```

## Result

faces, vertices (the new ones), closed; undo step Bridge in <Form>.

`faces`, `vertices` (the new ones), `closed`; undo step `Bridge in Form1`. The picked edges make two runs along the boundary (two openings, or two runs of open edges, of as many edges each), joined with a strip of quads: the second side runs the other way along the strip, so that its faces run as the faces beside both sides; two openings are turned to where the joins are shortest; the rows between are straight between the joined vertices. On a symmetric cage the mirror image is bridged too, unless the bridge joins a side with its own mirror image. Refused in words: an edge not on an opening, more or fewer than two runs (`a bridge joins two openings or two runs of open edges: the picked edges make 3 apart`), sides of different lengths or an opening with a run

## Refusals and errors

- Refused in words: an edge not on an opening, more or fewer than two runs (`a bridge joins two openings or two runs of open edges: the picked edges make 3 apart`), sides of different lengths or an opening with a run
