# `form.slide`

Slides a cage edge, or a chain or loop of edges that meet, over the faces beside it: each vertex goes that part of the way along its own edge leading away on the chosen side, so a loop on a curved cage follows the cage (Edit Form's Slide Edge). Faces, ids and creases stay. Refused when the edges branch or do not meet, or when a vertex has no edge or more than one leading away on that side.

A command of [Form: an edge or loop slid over the faces beside it](../topics/form-an-edge-or-loop-slid-over-the-faces-beside-it.md). Run as `{"cmd": "form.slide", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `by` | number |  |  | yes | The part of the way to the next edge: positive to the left of the first edge from a to b, seen from outside; negative to its right |
| `edges` | array of array of integer |  |  | yes | The edges: one, or one chain or loop; the first one's direction says which side is which |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "by": 0.25,
  "cmd": "form.slide",
  "edges": [
    [
      9,
      10
    ],
    [
      10,
      11
    ]
  ],
  "form": "F1"
}
```

## Result

moved; undo step Slide Edge in <Form>.

`moved`: the stored vertices that moved; undo step `Slide Edge in Form1`

## Refusals and errors

- Refused in words, with nothing changed:
- Refused when the edges branch or do not meet, or when a vertex has no edge or more than one leading away on that side.

## In the reference

`form.slide` moves an edge of a Form's cage, or a chain or loop of edges that meet, towards the next edges without a change of the cage's connectivity (Edit Form's Slide Edge):

Refused in words, with nothing changed:

```json
{"cmd": "form.slide", "form": "F1", "edges": [[9, 10], [10, 11]], "by": 0.25}
```

## Also described in

- [Form: an edge or loop slid over the faces beside it](../topics/form-an-edge-or-loop-slid-over-the-faces-beside-it.md)
