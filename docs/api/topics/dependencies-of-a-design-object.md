# Dependencies of a design object

| Query | Fields | Result |
|---|---|---|
| `dependencies` | `of`: one object, `{feature}`, `{body}`, `{parameter}`, `{component}`, `{occurrence}` (a path from the root, `O1/O3`, or its names), `{origin: "xy"\|"xz"\|"yz", component}` (the root when left out), `{cam_setup}` or `{cam_operation}` (its id) or `{node}` (a node's key from an earlier answer); `direction` (`both`, the default, `parents` or `children`); `impact` (`edit` or `delete`); `limit` (the branches a tree lists at most, default 500) | `{of, placement, parents, children, truncated, nodes}`, with `impact` when asked. Read-only: no undo step, no recompute, no file read |

What an object is made from (its parents) and what is made from it (its children), followed both ways, to see what a change affects before it is made and to trace a failure back to its cause.

The design's dependencies are direct edges from a parent to a child, each with its `reason`:

- `plane`: a sketch's plane (a face, a construction plane, an origin plane);
- `projection`, `sketch_projection`: a sketch's projection of the parent's face, edge, vertex, curve or construction geometry, or of another sketch;
- `profile`, `path`, `input`: a feature's sketch profile, its path or rail, any other input its definition names (a body, a face, an edge);
- `parameter`: a field's or a dimension's value uses the parameter, a user parameter or another feature's own (`detail`: its name); `formula`: a user parameter's formula uses the parent;
- `cut_scope`: an active cut scope reaches the parent's bodies;
- `used_at`: a feature uses geometry at an occurrence (where another component's geometry is, and where the feature's own component is seen); `positioning`: a joint, an as-built joint, a rigid group, a constraint set, a motion link, a move or a captured position places the occurrence; `pattern`: a pattern of components made it; `placement`: the occurrence is a placement of the component;
- `link`: a linked component and its base feature are read from the file; `assembly_projection`: while a design is edited in place, a sketch's projection stays linked to the assembly around it;
- of the CAM, by what its setups, operations and nests pick and use: `input`: a setup's body, an operation's pick, a nest's component; `stock`, `fixture`, `work_zero`: the setup's stock is the parent's body, its fixture is, its work zero or an axis is picked from it; `toolpath_pattern`: one of its toolpath patterns goes along or round what is picked from it; `parameter`: one of its values uses the parameter (a toolpath pattern's are its setup's); `setup`: the operation is in the setup; `operation`: the operation goes by what another one of its setup cuts (a rest machining, a drilling, a deburring, a V-Carve Clearance's V-Carve, as a toolpath's fingerprint takes them); `nest`: the setup machines a sheet of the nest. A setup without chosen bodies machines them all, so every body but its stock and its fixtures is its `input`. A V-Carve's clearances are no dependency of it, so nothing leads back to an operation.

`parents` and `children` are trees of branches: `{node, reason, state, branches}`, with `detail`, `body`, and for another component's geometry `source` and `target` (the occurrence paths the geometry is used at and the using feature's component is seen at, as the timeline's `geometry_links` name them) with `source_name` and `target_name`. `state` is `ok`, `stale` (a projection no longer matches its source), `lost` (a projection's source is gone) or `broken` (the parent is missing, or a linked file an importer did not find). A node already on the path from the selection has `cycle: true` and is not followed again; a node reached before by another path (a shared input) has `repeat: true`, its branches listed where it was first reached. `truncated` says some branches were left out at `limit`.

A branch whose child's definition names geometry on the parent (a constraint's or a joint's faces, a fillet's edges, the face a sketch lies on, what a sketch projects) lists it in `geometry`, with `used_by`, the feature that uses it (the child). A branch that names none (a profile, a whole body, a parameter, a cut scope, a placement) has neither. Each item has its `kind`, its names, and `source`, the occurrence path from the root it was picked at (`O1/O3`; `""` in the root; the placement the feature's own component is first shown at for its own geometry; left out when that component is placed nowhere):

- `face`, `edge`, `vertex`: `name` (its topological name) and `body` (left out when the definition names none);
- `free_edges`: a surface's open edges: `body`, `opening`, `faces` (only those that bound them) and `at` (the one nearest that point), each when given;
- `sketch_curve`, `sketch_point`: `sketch` and `name`;
- `datum`: `feature`, construction geometry or an axis or a point a feature makes;
- `mount`: `feature` and `name`, a part's mount frame.

A name is one of the body as the feature found it: a filleted edge is gone from the body the design shows.

```json
{"node": "feature:F2", "reason": "input", "state": "ok", "used_by": "F5",
 "geometry": [{"kind": "face", "name": "F2:import(0)", "body": "F2.b0", "source": "O1"}],
 "branches": []}
```

`nodes` describes every node the answer names, by its key: `feature:F3` (`name`, `type`, `component`, `component_name` and `placements` for a component placed more than once, `status`, `message` (the user's message of a failure), `suppressed`), `parameter:width` (`name`, `expression`), `component:C1` (`name`, `linked`), `occurrence:O2` (`name`, `component`, `path`: its first path from the root), `origin:C0:xy` (`plane`, `component`), `link:C1` (`file`, `external`, `broken`), `assembly:holder.mitcad` (`file`, `external`: the assembly around a design edited in place, by its file's name; its base feature stands for it, and so do the projections linked to it, whatever path from the design's folder they record) and `missing:F9` (`broken`: a feature a reference names that the design no longer has), `cam_setup:1` (`id`, `name`), `cam_operation:2` (`id`, `name`, `type`, `setup`, `setup_name`, `suppressed`) and `cam_nest:1` (`id`, `name`). `of` lists the selection's nodes: a parameter of a feature is its feature, a body the feature that made it, a component its definition with its features (a change of it reaches every placement), an occurrence that placement only (`placement`: only what is used at that path).

`impact` is what a change of the selection may affect: `{change, tried, items, components}`. `items` lists every object below the selection once, nearest first: `{node, depth, via, loses_input, failing_now, trial}`; `via` is the nodes between the selection and it, `loses_input` that a deletion takes one of its inputs (a direct child), `failing_now` that it fails before the change (a feature; an operation's toolpath is no part of this). `trial` is what a held preview of an edit of the selection evaluated: `ok`, `new_error` (with `message`), `still_failing`, `unevaluated` (the preview left it rolled back or suppressed: no result), or `not_tried` without such a preview. A path is no result: only `ok` says something was built. `components` are the components whose objects are affected, `{uid, name}`.

```json
{"query": "dependencies", "of": {"feature": "F3"}, "direction": "both", "impact": "delete"}
```

The application's window: app/COMMANDS.md, "Dependencies of a design object".
