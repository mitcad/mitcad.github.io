# `cam_contour_outlines`

Gives a new or edited 2D Contour's outlines, numbered as its flipped outlines count them, each closed one with an arrow halfway along it pointing to the side of the line the tool runs on and whether it is flipped from the operation's Side, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_contour_outlines", …}`.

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

`outlines`: `[{number, closed, flipped, side, at, toward}]` in their order, `side` the one each is cut on, a closed one's `at` the point halfway along it and `toward` the unit direction from there to that side (an open one's too when its part side can be told), in model coordinates (the Contour panel's arrows); `flipped_outlines`: the operation's flips after the changes, carried by outline from `flipped_for`'s inputs (or, for an edit's changed `inputs` without `flipped_outlines`, from the saved operation's) onto the new ones; `outlines` empty on the line, for another operation and on a lathe; `error` in words when the outlines cannot be read, a flip cannot be carried or a flipped number is past the outlines. The design is unchanged ([a Contour's outlines](../topics/cam-contour.md#a-contours-outlines-and-their-sides))

## Also described in

- [CAM: Contour › A Contour's outlines and their sides](../topics/cam-contour.md#a-contours-outlines-and-their-sides)
- [CAM: Contour › A Contour beside an open outline](../topics/cam-contour.md#a-contour-beside-an-open-outline)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
