# CAM: 2D Chamfer

`{"type": "chamfer_2d", "side": "outside" | "inside", "width", "tip_offset", "clearance"}`, mills only ("A 2D Chamfer is cut on a mill."):

- Lengths: the Chamfer Width more than 0, 0.5 mm when left out ("The Chamfer Width must be more than 0."); the Chamfer Tip Offset 0 or more, left out 0.5 mm for a sharp tip and 0 for a flat one ("The Chamfer Tip Offset must be 0 or more."); the Chamfer Clearance 0 or more, 0 when left out ("The Chamfer Clearance must be 0 or more.").
- Contour's inputs, `flipped_outlines`, `lead`, `lead_out`, `entry_positions` and `tangential_extension`; no `depths.bottom`, `depths.step_down` or `stock_to_leave` ("A 2D Chamfer has no Bottom, Stepdown or Stock to Leave: its Chamfer Width and Chamfer Tip Offset set how deep it goes."), no ramp or helix `entry`.
- The tool an engraving cutter or a chamfer mill.
- `cam_operation_auto` gives `chamfer_width`, `chamfer_tip_offset` and `chamfer_clearance` with the source `set`, `default`, `sharp_tip` or `flat_tip` (docs/cam.md "Operations").

**Along a sloped edge chain.** A 2D Chamfer's `edges` inputs may chain into an outline whose height varies along it (a wall's top edge up a ramp): the chamfer mill runs beside it at every point at that point's height, the chamfer as wide across the edge as asked (docs/cam.md "Operations", "Along a sloped edge chain"). The operation's fields are those of a level one, and `cam_generate`, `cam_toolpaths`, `cam_simulate`, `cam_post` and `cam_contour_outlines` (the arrow at the chain's height halfway along its longest segment) take it as they take a level one.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "chamfer_2d", "side": "outside", "width": 0.5}, "tool": 2, "inputs": [{"kind": "edges", "body": "F2.b0", "edges": ["E{F23:side(c1[c9,c10])#1|F2:side(c53[c48,c59])}", "E{F23:side(c1[c9,c10])#1|F2:side(c59[c53,c58])}"]}]}}
```

- The other operations refuse such edges ("Edges of the operation are not level with the work plane."); edges that meet in plan at different heights are refused by 2D Chamfer too ("Edges of the operation meet at different heights: chamfer the edges of each height in an operation of their own.").
- Generate refuses in words, with the place as the error's point: an edge that rises as steeply as the chamfer mill's cone or more ("The edge rises as steeply as the chamfer mill's cone or more: the cone would cut into the faces beside it. Use a chamfer mill with a smaller angle."), one so steep that the cone would not reach past the tip offset ("The edge rises too steeply for so narrow a chamfer: ..."), and the cone or the shank cutting into the part beside the chain, or the tip standing in material, with 2D Chamfer's own words.
- Past an open end of the chain the chamfer runs out into a wall going on there (within 15 degrees of the chain's way at its end toward the waste side: the last piece of a curve read as points is a chord a few degrees off the edge's own way).
