# `drafting_set_dynamic_value`

Sets a dynamic block reference's value of a parameter of its block, one undo step, keeping its other values: a distance, an XY parameter's two, a flip's state, the visibility state or a lookup row. The reference then shows a new anonymous block with the parameters' actions applied; the value goes into the reference's own record, or MitCad's extended data when it has none. A value outside the parameter's list, a parameter the block's constraints drive and one whose actions MitCad does not apply are refused. The parameters and values: drafting_dynamic_blocks.

A command of [2D drafting › Dynamic block values › `drafting_set_dynamic_value`](../topics/2d-drafting.md#drafting_set_dynamic_value). Run as `{"cmd": "drafting_set_dynamic_value", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `parameter` | string |  |  | yes | The parameter, by its name or label (any case) |
| `reference` | string |  |  | yes | The dynamic block's reference, by its handle |
| `value` | number or array of number or string |  |  | yes | A distance, an XY parameter's [horizontal, vertical] distances, or a text: a flip's state (or 0, 1), a visibility state, a lookup row |
| `sheet` | integer |  |  | no | A sheet (from 0): the reference is in its paper space; left out, in the model space |

## Example

```json
{
  "cmd": "drafting_set_dynamic_value",
  "drawing": "D1",
  "parameter": "Door Size",
  "reference": "2A0",
  "value": 36
}
```

```json
{
  "cmd": "drafting_set_dynamic_value",
  "drawing": "D1",
  "parameter": "Hinge",
  "reference": "2A0",
  "value": "Right"
}
```

## Result

drawing, reference, parameter, value, representation (the anonymous block), record, reset.

## Refusals and errors

- Refused in words, nothing changed: another entity, a parameter the block has not, a value outside the parameter's list (its block's own value is always taken) or not more than zero, a constraint parameter whose block's constraint group MitCad does not read or solve (`The block's constraints drive “W”: MitCad does not set it.`; one it solves is set, below), a row or state the parameter has not, and a parameter with an action MitCad does not apply (a block with an action not decoded).
- A value outside the parameter's list, a parameter the block's constraints drive and one whose actions MitCad does not apply are refused.

## In the reference

```json
{"cmd": "drafting_set_dynamic_value", "drawing": "D1", "reference": "2A0",
 "parameter": "Door Size", "value": 36}
```

Sets a dynamic block reference's (in the model space, or `sheet`'s paper space) value of a parameter, by its name or label in any case: `value` a number for a linear parameter, `[horizontal, vertical]` for an XY parameter, a flip's state by its name (or 0, 1), a visibility state by its name, a lookup row by its cell of the lookup parameter's column (the table's other columns then set their parameters). One undo step (`Set Width to 36`): the reference shows a new anonymous block (`*U…`, tagged `AcDbBlockRepBTag`) of the entities its visibility state shows, with the actions of every parameter whose value is not the block's own applied in the graph's order (move, stretch, flip, uniform scale), the nodes they depend on moving with them, and a base point parameter taking the block back to its base. The value goes into the reference's record of the parameter, else MitCad's extended data `MITCAD_DYNAMIC_VALUES` (per parameter 1071 its id, then 1040 a distance, two 1040, or 1000 a text); the reference's other values and its visibility state are kept.

Refused in words, nothing changed: another entity, a parameter the block has not, a value outside the parameter's list (its block's own value is always taken) or not more than zero, a constraint parameter whose block's constraint group MitCad does not read or solve (`The block's constraints drive “W”: MitCad does not set it.`; one it solves is set, below), a row or state the parameter has not, and a parameter with an action MitCad does not apply (a block with an action not decoded). Answer: `drawing`, `reference`, `parameter` (its name), `value` (as set), `representation`, `record` (the drawing's own records took it), `reset` (a value MitCad cannot build gave way to the block's own).

**On the command line** (`drafting_command_line`): **Dynamic Value** (`dynamic_value`) asks `Select a dynamic block reference`, then `Parameter` (the reference's settable parameters by their labels, the first offered), then the value: a distance's listed values as options (the one it holds offered), or a distance typed or measured; an XY parameter's horizontal, then its vertical distance; a flip's states, the visibility states or the lookup rows as options.

## Also described in

- [2D drafting: a long multiline text panned › 2D drafting: a dynamic block's unread parameters](../topics/2d-drafting-a-long-multiline-text-panned.md#2d-drafting-a-dynamic-blocks-unread-parameters)
