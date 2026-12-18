# `cam_edge_chain`

Gives the loop of edges round the face beside an edge that is level with a CAM setup's work plane, in order from the edge: the whole outline one picked edge stands for.

A query of [CAM: the chain of an edge, Select Chain](../topics/cam-the-chain-of-an-edge-select-chain.md). Asked as `{"query": "cam_edge_chain", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `body` |  |  |  |  |  |
| `edge` |  |  |  |  | (its name) |
| `occurrence` |  |  |  |  | (the path it was picked in, as an operation's input; left out: the body's only placement) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{face, edges}`: the level face's name and the loop's edge names in order

## In the reference

GitHub mitcad/: a contour round a slot, a hole or a part's outside took every edge clicked one by one. The `cam_edge_chain` query gives the whole outline one picked edge stands for: the face beside the edge that is level with the setup's work plane (its plane, placed by the occurrence the edge was picked in, across the work Z), and the edges of that face's boundary loop that holds the edge, starting at the edge and going round the loop counterclockwise seen from above the work plane, however the geometry kernel lists or turns them. The face's other loops (the outside of a slot's face, its holes) stay out; the loop is followed corner to corner, not along tangency only, so a rectangular slot gives its four edges. The application's **Select Chain** (app/COMMANDS.md, the Contour panel's Outlines) adds them.

## Also described in

- [CAM: the chain of an edge, Select Chain](../topics/cam-the-chain-of-an-edge-select-chain.md)
