# Router Edge milling

A radius-sized or chamfer router bit's optional `tip_diameter` is the cutting diameter at the bottom of its profile, independent of its guide bearing. Without a value, the cutting edge starts at the guide diameter (zero for a bearingless bit), plus twice the quirk on a bead. The tool editor and `cam_tool_put` accept this dimension, as does a `router_edge` feature. A matching bearingless cutter follows all the modelled paths without changing their corners.

A milling operation that runs a Router Edge's cut with the same router bit, its centre along the bit's centre line, so that nothing is chosen twice (docs/cam.md, *Router Edge milling*). The operation kind `router_edge` names the Router Edge feature; it has no inputs, no Top or Bottom, no stepover and no stock to leave:

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "router_edge", "feature": "F2"}}}
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "router_edge", "feature": "F4"},
 "tool": 3, "depths": {"step_down": 2}, "heights": {"clearance": 10, "retract": 2}}}
```

| Field |  |
|---|---|
| `kind.feature` | the Router Edge (`router_edge` feature) whose cut is milled |
| `kind.occurrence` | the occurrence its body was picked in, as an input's (left out: the root's, or a component placed once) |
| `tool` | a router bit of the setup's machine with the Router Edge's cutting profile and its sizes, including the cutting tip diameter where it shapes the edge, with no guide bearing or one no wider than the modelled guide (within 0.001 mm and 0.001°; the cutting length may differ); left out on `cam_operation_add`, the machine's first such bit whose cutting length reaches the cut's depth (else the first such bit) |
| `depths.step_down` | the deepest pass (left out: the tool's flute length, the bit's cutting length: one pass) |
| `heights`, `cutting`, `spindle`, `coolant`, `suppressed`, `name` | as for every milling operation |

**What it cuts.** The Router Edge's last build gives its bit, the face's plane and the bit's centre lines at the cutter's lowest point, in its body's component's coordinates; the operation places them where the occurrence places the body and takes them into the setup's work coordinates. The face the router sits on must face up the setup's Z. The cut runs from the face's height down to the Router Edge's depth below it:

- **Along edges** the centre line is the edges moved out by the bearing's radius (on the edge itself without a bearing); round an outside corner between edges picked it rolls on the bearing about the corner (an arc of the bearing's radius); at an inside corner it stops where the bearing touches the next side (where the Router Edge turns the bit). A free end that runs out past an outside corner runs on the bit's cutting radius plus 1 mm, so that the bit comes in and leaves clear of the work; a free end that stops ends where the bit stops.
- **Along a path** the centre line is the path; a through end runs on out of the body (past its bounding box in the face's plane) plus the bit's cutting radius and 1 mm, a stopped end ends at the path's end.

Each centre line is run from its first point: the bit comes down above it to the retract height, plunges at the plunge feed, cuts along at the feed (arcs as arcs) and comes up at its end. Passes go from the face down, at most the step down apart, the last at the depth; between them an open line goes back to its start above the work, a closed one goes straight down where it closes. A bit whose cutting edge comes in towards its axis going up (a dovetail, a custom profile that narrows) cuts in one pass at its full depth whatever the step down: a pass above the depth would cut wider than the cut. A straight router bit cuts as a flat end mill; a shaped one is, for the stock simulation, the cutter seen from below (its cutting edge's lowest height at 32 radii out to the cutting radius, the engine's `router` tool shape): an undercut (a dovetail's, a cove's) is under the cutter and not seen in the height grid. The toolpath's fingerprint follows the Router Edge's last build and the body's placement: editing the Router Edge marks it out of date.

**The model's side of the cut.** A free end of edges picked that neither runs out past an outside corner of the face (a turn of 90° or more) nor stops at an inside corner (the face going on straight, or turning out by less than 90°) now ends with the bit's round, as the bit leaves it there (a turn of the bit at the centre line's end), where it was cut square before.

**Refused** in words: on `cam_operation_add` and `cam_operation_edit`, a feature that is not a Router Edge ("Router Edge milling runs a Router Edge: choose one of the design's Router Edges."), inputs ("Router Edge milling takes its edges and paths from its Router Edge: it has no picks of its own."), Top or Bottom ("… leave Top and Bottom empty."), a stepover or stock to leave, a ramp or helix entry; a new operation without a tool on a setup whose machine has no bit like the Router Edge's ("The setup's machine has no router bit like the one the Router Edge cuts with: add it to the machine's tool library."). On Generate: a Router Edge that is gone, not built (after the timeline marker, suppressed) or failed, a tool that is not a router bit or not the Router Edge's bit ("The operation's tool is not the router bit its Router Edge cuts with: choose a router bit of the same profile and sizes."), a face that does not face up the setup's Z, a cut deeper than the bit's cutting length. A Router Edge is not kept in the result store (its centre lines are made again when the design is built).

The application's command is Router Edge Milling in the CNC tab's 2D Milling group (app/COMMANDS.md).
