# CAM: the chain of an edge, Select Chain

GitHub mitcad/: a contour round a slot, a hole or a part's outside took every edge clicked one by one. The `cam_edge_chain` query gives the whole outline one picked edge stands for: the face beside the edge that is level with the setup's work plane (its plane, placed by the occurrence the edge was picked in, across the work Z), and the edges of that face's boundary loop that holds the edge, starting at the edge and going round the loop counterclockwise seen from above the work plane, however the geometry kernel lists or turns them. The face's other loops (the outside of a slot's face, its holes) stay out; the loop is followed corner to corner, not along tangency only, so a rectangular slot gives its four edges. The application's **Select Chain** (app/COMMANDS.md, the Contour panel's Outlines) adds them.

| Query | Fields | Result |
|---|---|---|
| `cam_edge_chain` | `setup` (id or name), `body`, `edge` (its name), `occurrence` (the path it was picked in, as an operation's input; left out: the body's only placement) | `{face, edges}`: the level face's name and the loop's edge names in order |

Refused in words, nothing else changed: an unknown setup, a body not at the timeline marker, a placement that cannot be told (a component placed more than once without `occurrence`), and a boundary that does not say which loop is meant:

- an edge beside no level face (a vertical edge): "The edge borders no face level with the work plane: pick its edges one by one.";
- an edge between two level faces: "The edge lies between two faces level with the work plane: pick its edges one by one.";
- an edge not found in the level face's boundary: "The edge is not found round the level face beside it: pick its edges one by one.";
- a loop that meets another loop at a corner (more than one way on): "The outline round the edge meets another outline at a corner: pick its edges one by one.";
- a loop that does not close: "The outline round the edge does not close: pick its edges one by one.";
- a loop with an open edge without a lasting name: "The outline round the edge has an edge that cannot be picked: pick its edges one by one."
