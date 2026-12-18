# `propose_drawing_welds`

Proposes a weld symbol for each BUILD joint of the given members (all the view shows when left out) whose parts the view shows: a fillet round the meeting part's section, all around where the joint closes, on an edge of the joint. Proposing again keeps edited proposals, adds new joints' and removes those of joints no longer there. One undo step.

A command of [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md). Run as `{"cmd": "propose_drawing_welds", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `from_model` | boolean |  |  | no | The symbols of the model's Weld features instead of BUILD's joints: each built weld whose first part the view shows, as its definition gives it; picks limit them to the welds of the parts picked; members and weld are refused |
| `members` | array of string |  |  | no | The members (BUILD parts) by their components; every joint the view shows when left out |
| `picks` | array of object |  |  | no | Instead of members or with them: picks on the view (as an annotation's), each the member its body is of |
| `weld` | object |  |  | no | The weld each new proposal gets (sizes, tail); a fillet on the arrow side when left out (model_reference {"section": "Weld symbols on drawing views"}) |

## Example

```json
{
  "cmd": "propose_drawing_welds",
  "drawing": "D1",
  "view": 1
}
```

```json
{
  "cmd": "propose_drawing_welds",
  "drawing": "D1",
  "members": [
    "C2",
    "C3"
  ],
  "view": 1,
  "weld": {
    "arrow_side": {
      "size": 4,
      "symbol": "fillet"
    },
    "tail": "135"
  }
}
```

```json
{
  "cmd": "propose_drawing_welds",
  "drawing": "D1",
  "from_model": true,
  "view": 1
}
```

## Result

`annotations` (the new ids), `updated` (proposals whose edge was found again), `removed` (proposals of joints no longer there), `skipped` (`{"joint", "why"}`); one undo step `Propose weld symbol 3 in Drawing1`, `Propose 4 weld symbols in Drawing1`, `Update the proposed weld symbols of Drawing1`; nothing changed, no step

## In the reference

Weld symbols: a drawing annotation of the type `weld` on a view, drawn by the drawing's standard (`edit_drawing`'s `standard`, a template's default): **ISO 2553** under `iso`, **AWS A2.4** under `asme`. For a drawing of a BUILD design, `propose_drawing_welds` proposes one for each joint of the chosen members.

With `"from_model": true` the proposals come from the model's Weld features instead ([Weld](../topics/weld.md)).

## Also described in

- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
- [Weld › Weld symbols from the model's welds](../topics/weld.md#weld-symbols-from-the-models-welds)
