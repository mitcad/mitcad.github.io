# A body's grain direction

The way a body's wood grain runs is a body property, a **direction** in the body's own coordinates (the component's coordinates its shape is modelled in), kept as a unit vector (as a print orientation's direction: no negative zeros). Without one, textures laid along the grain run along each face's longest side, or along a Build panel's own Grain ([A panel's grain in the view and edge banding](../topics/panels-in-the-cut-list-and-wood-grain.md#a-panels-grain-in-the-view-and-edge-banding)).

| Command | Fields | Result |
|---|---|---|
| `set_body_grain` | `uid` (body), `along` ([x, y, z], any length, in the body's own coordinates); without `along` it is cleared | `grain`: the body's own direction after it (null when cleared); undo step `Set Grain Direction of Body1` / `Clear Grain Direction of Body1` unless nothing changes; it recomputes nothing |

```json
{"cmd": "set_body_grain", "uid": "F2.b0", "along": [0, 300, 0]}
→ {"grain": [0.0, 1.0, 0.0]}
{"cmd": "set_body_grain", "uid": "F2.b0"}
→ {"grain": null}
```

- **Refused**: a body that is not there at the marker (`body F9.b0 does not exist at the timeline marker`) and a direction without a length (`the grain direction must have a length`); nothing changes.
- **A copy, not a link**: the direction is a number kept with the body. The application turns a picked edge or axis into it when the tool's OK is pressed; a later change or delete of that edge or axis does not move it.
- **It follows the body**: a Move/Copy, an Align or a body transfer that turns the body turns it too, so that it stays along the same edge ([Directions of a moved body](../topics/directions-of-a-moved-body.md)). `along` and `grain` are the direction on the body as it lies at the marker.
- The `bodies` query gives it as `grain`, with `"grain_own": true` when it is the body's own; a Build panel's body has `"build_panel": true` (its Grain is set in its own panel, which also drives the cut list and Nest Parts: those keep the panel's Grain). The views, the renders and the exports lay textures along the grain by it with no change of their own (the seventh rule of the faces within 60° of it take it, the faces across it keep their own rule as end grain); the USDZ export reads `body_grain` itself.
- **The design file** keeps it with the body as `"grain": [x, y, z]` (left out without one), as the body lay before the features that move it; a file with a direction without a length is not read. The comparison of versions lists it with the body. A body with one is not made a repeated component's copy, as a body with a print orientation is not.
- **Linked designs** bring their bodies' grain directions, turned as the bodies are turned on their way into the design, and follow them when the link is read again; one set or cleared on the linked body by hand stays ([Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)). A copy keeps them as its own.

The application: the Appearance tool's **Grain** and **Grain Direction** rows (app/COMMANDS.md, *Appearance tool: grain direction*) send it in the tool's one undo step; the Browser's tooltip of a body with one says *Grain along a chosen direction*. MCP: `set_body_grain`.
