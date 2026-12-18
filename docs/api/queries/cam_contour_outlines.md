# `cam_contour_outlines`

Gives a new or edited 2D Contour's outlines, numbered as its flipped outlines count them, each closed one with an arrow halfway along it pointing to the side of the line the tool runs on and whether it is flipped from the operation's Side, without changing the design.

A query of [A Contour's outlines each on its own side](../topics/a-contours-outlines-each-on-its-own-side.md). Asked as `{"query": "cam_contour_outlines", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `operation` |  |  |  |  | (the id of the operation edited; a new one when left out) |
| `changes` |  |  |  |  | (the fields of `cam_operation_add`'s `operation`, a new one's with `kind`; of `cam_operation_edit` for an edited one) |
| `flipped_for` |  |  |  | no | (optional: the `inputs` the flipped outlines of `changes` are numbered for, when the picks changed since) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "changes": {
    "flipped_outlines": [
      2
    ],
    "inputs": [
      {
        "body": 1,
        "edges": [
          "E1"
        ],
        "kind": "edges"
      }
    ],
    "kind": {
      "side": "outside",
      "type": "contour"
    },
    "tool": 1
  },
  "query": "cam_contour_outlines",
  "setup": 1
}
```

## Result

`outlines`: `[{number, closed, flipped, side, at, toward}]` in their order, `side` the one each is cut on, a closed one's `at` the point halfway along it and `toward` the unit direction from there to that side (an open one's too when its part side can be told), in model coordinates (the Contour panel's arrows); `flipped_outlines`: the operation's flips after the changes, carried by outline from `flipped_for`'s inputs (or, for an edit's changed `inputs` without `flipped_outlines`, from the saved operation's) onto the new ones; `outlines` empty on the line, for another operation and on a lathe; `error` in words when the outlines cannot be read, a flip cannot be carried or a flipped number is past the outlines. The design is unchanged

## In the reference

- **Numbering.** Beside the line a Contour's outlines are numbered from 1 in one order: the outer outlines and the open ones of its `inputs`, in the order of the inputs (a face's outer loop; edges and sketch curves as their chains). The query `cam_contour_outlines` lists them in that order, and Generate cuts them so.

```json
{"query": "cam_contour_outlines", "setup": 1,
 "changes": {"kind": {"type": "contour", "side": "outside"}, "tool": 1,
   "inputs": [{"kind": "edges", "body": 1, "edges": ["E1"]}],
   "flipped_outlines": [2]}}
```

The Contour panel's **Flipped Outlines** (shown with Side Outside or Inside) holds the numbers as text ("2, 3"); an arrow halfway along each closed outline, and each open one whose part side can be told, in the view points to the side it is cut on, and a click on it flips that outline (its number in or out of the text). When the panel's picks change, it asks `cam_contour_outlines` with `flipped_for` and takes the carried numbers, so that the flips stay on their outlines. On the Line there are no arrows, and OK saves no flips.

## Also described in

- [A Contour's outlines each on its own side](../topics/a-contours-outlines-each-on-its-own-side.md)
- [A Contour beside an open outline](../topics/a-contour-beside-an-open-outline.md)
- [2D Chamfer along a sloped edge chain](../topics/2d-chamfer-along-a-sloped-edge-chain.md)
