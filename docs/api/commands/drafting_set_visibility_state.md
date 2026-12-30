# `drafting_set_visibility_state`

Sets the visibility state a dynamic block's reference shows, one undo step: the reference then shows a new anonymous block of the dynamic block's entities that the state shows; the state's name is written into the reference's own record, or MitCad's extended data when it has none. Its other dynamic values (distances, flips) are kept. The states: drafting_dynamic_blocks.

A command of [2D drafting › Dynamic blocks and external references › `drafting_set_visibility_state`](../topics/2d-drafting.md#drafting_set_visibility_state). Run as `{"cmd": "drafting_set_visibility_state", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `reference` | string |  |  | yes | The dynamic block's reference, by its handle |
| `state` | string |  |  | yes | The visibility state, by its name (any case) |
| `sheet` | integer |  |  | no | A sheet (from 0): the reference is in its paper space; left out, in the model space |

## Example

```json
{
  "cmd": "drafting_set_visibility_state",
  "drawing": "D1",
  "reference": "2A0",
  "state": "Open"
}
```

## Result

drawing, reference, state, representation (the anonymous block), record, reset.

## Refusals and errors

- Refused in words for another entity, a block without visibility states MitCad reads, and a name the block has no state of.
- The external reference commands read files only when the input carries `base`, the design's folder (empty: none, absolute paths only); `drafting_command_line` with `base` is file IO, which the app gives and MCP refuses.

## In the reference

```json
{"cmd": "drafting_set_visibility_state", "drawing": "D1", "reference": "2A0",
 "state": "Open"}
```

Sets the visibility state a dynamic block's reference (in the model space, or `sheet`'s paper space) shows, one undo step: the reference then shows a new anonymous block (`*U…`, tagged `AcDbBlockRepBTag`) of the dynamic block's entities that the visibility parameter does not govern or the state shows. The state's name is written into the reference's `ACAD_ENHANCEDBLOCKDATA` record that named its former state; a reference without one gets MitCad's extended data `MITCAD_VISIBILITY_STATE` (1000, the name). Its other dynamic values (a stretched length, a flip) are kept, built again with the new state. Answer: `drawing`, `reference`, `state`, `representation`, `record` (the drawing's own record written), `reset` (a value MitCad cannot build gave way to the block's own). Refused in words for another entity, a block without visibility states MitCad reads, and a name the block has no state of.

The external reference commands read files only when the input carries `base`, the design's folder (empty: none, absolute paths only); `drafting_command_line` with `base` is file IO, which the app gives and MCP refuses.
