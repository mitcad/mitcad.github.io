# Paste a sketch as a new sketch

| Command | Fields | Result |
|---|---|---|
| `paste_sketch` | `sketch` (the planar sketch's uid) | `uid`, `name` (the next free `Sketch<n>`), `parameters` (the names made for the copy), `status` (as the `feature` query's), `warnings` (when any), and as every command's answer `error` (null, or the failure, with `failed_features`); undo step `Paste Sketch3` (the copy's name) |

```json
{"cmd": "paste_sketch", "sketch": "F1"}
```

- **What the copy is:** a new sketch feature with its own uid and default name, added at the timeline marker in the source's component (whatever component is active), with the source's definition: its plane or face (and the frame stored with a face, `placed`), its own frame and placement (offset, move, rotation, flip), its entities, constraints, dimensions, projections, texts, patterns, offsets and blocks. Its light bulb, Show Dimensions and a Suppress When condition come along; a suppressed source gives a suppressed copy.
- **Its own parameters:** the parameters the source owns (its dimensions, the placement's values) are copied with their expressions: dimensions get the next free `d<n>` names, other own names the first free `name_1`, `name_2`…; an expression that uses another own parameter of the source uses the copy's. Driven dimensions stay reference parameters. The design's parameters the source uses (user parameters, another feature's dimensions) are shared. So editing a dimension of the copy, moving the copy with `sketch.redefine_plane`, or deleting it leaves the source, its parameters and the features that use it as they are; nothing uses the copy until a feature takes it.
- **Its references:** the source's references to earlier geometry (the face it lies on, the edges and faces of linked projections, another component's plane) stay as they are. They are evaluated at the marker, after the features between the source and the marker; a face sketch with a stored frame is carried onto the face as it is there, as any face sketch is (see A face sketch keeps its place when the face tilts). A reference that no longer resolves there (a face a later feature removed) fails or warns on the copy as on any feature: the copy's timeline item shows it, and the answer's `status`, `error` and `warnings` say so. The copy is still added, so that Redefine Sketch Plane or Edit Sketch can put it right.
- **Refused in words:** a 3D sketch ("a 3D sketch cannot be pasted as a new sketch: only a planar sketch can"), a feature that is no sketch ("only a sketch can be pasted as a new sketch: pick a sketch to copy"), a sketch after the timeline marker ("the copied sketch is after the timeline marker: move the marker past it to paste it"), and a sketch of a component that cannot be edited.
- **One undo step:** `undo` takes the copy and its parameters away, `redo` brings them back.

The app: Copy on a sketch's row in the Browser or its item in the Timeline, then Paste on a sketch's row or item ("Copy and Paste of a sketch"). Copy and Paste of geometry inside an open sketch (`sketch.copy`, `sketch.paste`, the system clipboard) are not changed.
