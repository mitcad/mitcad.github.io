# `drafting_detach_xref`

Detaches an external reference of a drawing's 2D drafting, one undo step: its block, every reference of it in the spaces and the blocks, and the layers, styles and blocks its drawing brought that nothing else uses go.

A command of [2D drafting › Dynamic blocks and external references › `drafting_detach_xref`](../topics/2d-drafting.md#drafting_detach_xref). Run as `{"cmd": "drafting_detach_xref", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `xref` | string |  |  | yes | The external reference, by name or handle |

## Example

```json
{
  "cmd": "drafting_detach_xref",
  "drawing": "D1",
  "xref": "Site"
}
```

## Result

drawing, xref (the block's handle), references (how many went).

## In the reference

```json
{"cmd": "drafting_detach_xref", "drawing": "D1", "xref": "site"}
```

Takes the reference out: its block, every reference of it in the spaces and the blocks, and the entries it brought that nothing else uses. Answer: `drawing`, `xref`, `references` (how many went).
