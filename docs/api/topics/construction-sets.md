# Construction sets

It is organisation only, as a folder of the Bodies folder is: its items keep their component, their place in the timeline and their references, and a set changes no geometry, timeline, bill of materials or export. Each command below is one undo step that recomputes nothing, none when nothing changes. Set names are unique in the design.

A member, in commands, in the query and in the design file: `{"feature": "F5"}` (a sketch or construction feature of the set's component; in commands also its name, refused when several features have it) or `{"body": "F7.b0"}` (a body of the set's component at the marker; in commands also its name). An item is in one set at most.

| Command | Fields | Effect |
|---|---|---|
| `add_construction_set` | `name` (the next free `ConstructionSet<n>` when left out or empty), `component` (uid or name; the active component when left out), `activate` (default true) | undo step `Add Construction Set Guides`; with `activate` the set becomes the active one (the set active before is not any more) and its component the active component; refused: a name another set has, a component linked from another file or around a design edited in place; result `name`, `component`, `active` |
| `activate_construction_set` | `name` | the set becomes the active one and its component the active component; undo step `Activate Construction Set Guides`; result `name`, `component` |
| `deactivate_construction_set` |  | no set is active any more; undo step `Deactivate Construction Set Guides`, none while no set is active; result `name` (the set that was active, or null) |
| `set_construction_set_members` | `name`, `add`, `remove` | `add` puts items into the set (each out of the set it was in), `remove` takes items out (a member removed need not be in the design any more); refused: a feature that is not a sketch or construction geometry (`Extrude1 is not a sketch or construction geometry`), an item of another component (`Sketch3 is not in Rail`); undo step `Change Construction Set Guides`; result `name`, `members` (the count) |
| `rename_construction_set` | `name`, `new_name` | undo step `Rename Construction Set ConstructionSet1`; refused: an empty name, a name another set has |
| `delete_construction_set` | `name` | the set alone, never its items, which go back to their usual Browser folders; undo step `Delete Construction Set Guides` |

| Query | Fields | Result |
|---|---|---|
| `construction_sets` |  | every set in the order added: `name`, `component`, `component_name`, `active`, `members` in the order they joined: each with `kind` (`feature`, `body`), its uid (`feature` or `body`), `name` (its current name), `type` (a feature's: `sketch`, `spatial_sketch`, `construction_plane`, …), `exists` (its item, or the feature that made the body, is in the design) and `active` (false for a feature suppressed or after the timeline marker, and a body not at the marker) |

- **New items join the active set** in the undo step that makes them, so that undo and redo take an item and its membership together: a sketch or construction feature of the set's component the edit adds (Create Sketch, a 3D sketch, a construction plane, a paste), and a surface body (a sheet, not a solid or a mesh) of that component at the marker that the result before the edit did not have, made by a feature the edit adds or changes. The surface feature itself (Extrude with `surface`, Patch, Loft, …) stays in the timeline only; its body is the member. A marker moved or an earlier feature edited brings no body in; an item in a set already stays in its set. Undoing the set's creation takes the items made after it out of the design first, as always.
- **Only in the active component**: an edit that makes another component active (Activate Component, New Component, an activation as the design opens) leaves the set inactive in that step; Activate on the set makes its component active again.
- **A deleted item leaves its set** in the step that deletes it, and so does an item moved into another component (`move_to_component`, `move_history_into_component`); a deleted component takes its sets along. Undo brings them back with the item. A body that a later feature consumes or that the marker rolls back stays a member, inactive.
- **The design file** keeps the sets in `construction_sets` (`name`, `component` unless the root, `"active": true` on the active one, `members`), left out when there are none, so a design saved before has none and keeps its Browser as it was. A name listed twice and two active sets are refused; a set of a component the file does not have and a member whose item it does not have are left out when the design is read.
- An exported script lists the sets among what its replay lacks.

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").
