# Errors: message, places and detail

So a failure is structured: its `message` in plain words, its `places` (faces, edges and vertices of a body, a sketch's regions, points in the model's space), and its `detail`, the same with the names, ids and points, for agents and the log.

Where a result gives text, that text is the agents': a command's `error`, `failed_features[].error`, the `timeline` and `feature` queries' `error`, MCP's results. The person's side is beside it: `error_notice` of a command's result and `message` and `places` of each failed feature, an error notice in the feature's `notices`, and a preview's error notice. A refusal of a command (the `Err` of `command`, `query` or `preview` through the application's bridge) is its message, then a last line `[placed: {"message": …, "detail": …, "places": […]}]`; the application shows only the text before that line, and a sketch refusal's `[conflicts: …]` line stays last. The geometry kernel throws the same form (`placed_error`), which the bridge reads into the feature's error.

An example, a chamfer wider than the face beside its edge:

```json
{"error": "Chamfer4: the chamfer of edge E{F2:end(…)|F2:side(c1[c4,c2])} is wider than face F2:side(c1[c4,c2]), which it would take away, and cannot meet face F2:start(…) beyond it",
 "error_notice": {"level": "error", "target": "F4",
                  "message": "Chamfer4: the chamfer is wider than the face beside its edge and would take that face away, but cannot meet the face beyond it",
                  "places": [{"kind": "edge", "body": "F2.b0", "name": "E{…}"},
                             {"kind": "face", "body": "F2.b0", "name": "F2:side(c1[c4,c2])"},
                             {"kind": "face", "body": "F2.b0", "name": "F2:start(…)"}]}}
```

A point is a place too, `{"kind": "point", "at": [28.28, -28.28, 202]}`, where an error says where in the model's space; its coordinates are in the detail, never in the message. So is a straight line between two points, `{"kind": "segment", "from": [0, 0, 0], "to": [40, 0, 0]}` (a side of the outline a sketch offset is refused for). So is an occurrence, `{"kind": "occurrence", "path": "O1/O4"}` (its path of uids from the root: what holds a joint's side), painted as every body it places, and a joint or constraint set, `{"kind": "joint", "feature": "F7"}` (the joints of a loop that cannot all hold), painted as the pointer over its Browser row draws it.

An older text, or an imported one, that still names them is cleaned on the way: the names become their kind in words ("an edge", "a face", "a body") and their places, a coordinate tuple "a point" and a point place, and the text as it was the detail.
