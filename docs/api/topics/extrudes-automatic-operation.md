# Extrude's automatic operation

The `preview` of an `add_feature` or `edit_feature` asks for it with `"auto_operation": true` (optional, false by default). The application asks it only for a new extrusion: while it follows the suggestion, and, after the user chose the operation, with the preview of a direction flip, whose failure then tries the suggested operation. An edited one keeps its stored operation, so it sends no `auto_operation` with an `edit_feature`; the model still answers one that does. A failed preview of `def` (a Join or Cut that reaches no body) still carries the suggestion:

```json
{"cmd": "add_feature", "auto_operation": true,
 "def": {"type": "extrude", "profiles": [...], "extent": {"type": "distance", "distance": -5},
         "operation": "new_body"}}
```

An edit uses the same response field:

```json
{"cmd": "edit_feature", "uid": "F4", "auto_operation": true,
 "def": {"type": "extrude", "profiles": [...], "extent": {"type": "distance", "distance": -5},
         "operation": "join"}}
```

The model evaluates the extrusion as a new body first (its tool does not depend on the operation, and a Cut that reaches nothing makes none), tries the tool against the visible bodies of the feature's owning component, and then evaluates `def` as it is; the report is `def`'s, with

```json
"auto_operation": {"operation": "cut", "objects": ["F2.b0"]}
```

- `cut` with the bodies the tool goes into, decided at its start: the material just beyond where a side of the extrusion begins lies inside the body (a profile on a body's face extruded into it), however far the tool goes on through and out of the far side. Each side of Two Sides, Symmetric and Through All both ways decides from its own start, `cut` when either starts inside; with Start Offset or a start object the start is where the tool begins, and a signed side that ends on the other side's side moves it to that end. A start outside the body (a profile on a plane outside it extruded into it) only touches or overlaps it: `join`;
- else `join` with the bodies it touches or overlaps (extruded away from the face); a tool that touches a body only along an edge or at a point is suggested `join` too, and that join then makes the tool a body of its own and warns (extrude);
- else `new_body` with no objects (nothing near, an empty design, hidden bodies, other components' bodies).

An addition considers bodies at the current marker. An edit considers the bodies strictly before the edited feature's timeline position, regardless of the current marker: its own result and later features' geometry and bodies never count. Visibility is the document's current body visibility; the active component does not change the edited feature's ownership. The returned geometry and retained preview are the ordinary `def` preview, including its stored participants or assembly Cut scope, even when the suggestion differs. Computing that suggestion changes no stored definition, marker, body result, revision or undo/redo step. A cancelled computation clears the preview and leaves the document unchanged.

Distances use their evaluated parameter values. Only extrusion previews answer it; other feature types return their normal preview without `auto_operation`. The suggestion is optional report data: the application decides whether to follow it, and the stored definition is always the one explicitly committed.
