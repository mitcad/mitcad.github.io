# Dependencies of a design object

| Query | Fields | Result |
|---|---|---|
| `dependencies` | `of`: one object, `{feature}`, `{body}`, `{parameter}`, `{component}`, `{occurrence}` (a path from the root, `O1/O3`, or its names), `{origin: "xy"\|"xz"\|"yz", component}` (the root when left out) or `{node}` (a node's key from an earlier answer); `direction` (`both`, the default, `parents` or `children`); `impact` (`edit` or `delete`); `limit` (the branches a tree lists at most, default 500) | `{of, placement, parents, children, truncated, nodes}`, with `impact` when asked. Read-only: no undo step, no recompute, no file read |

What an object is made from (its parents) and what is made from it (its children), followed both ways, to see what a change affects before it is made and to trace a failure back to its cause.

The design's dependencies are direct edges from a parent to a child, each with its `reason`:

- `plane`: a sketch's plane (a face, a construction plane, an origin plane);
- `projection`, `sketch_projection`: a sketch's projection of the parent's face, edge, vertex, curve or construction geometry, or of another sketch;
- `profile`, `path`, `input`: a feature's sketch profile, its path or rail, any other input its definition names (a body, a face, an edge);
- `parameter`: a field's or a dimension's value uses the parameter, a user parameter or another feature's own (`detail`: its name); `formula`: a user parameter's formula uses the parent;
- `cut_scope`: an active cut scope reaches the parent's bodies;
- `used_at`: a feature uses geometry at an occurrence (where another component's geometry is, and where the feature's own component is seen); `positioning`: a joint, an as-built joint, a rigid group, a constraint set, a motion link, a move or a captured position places the occurrence; `pattern`: a pattern of components made it; `placement`: the occurrence is a placement of the component;
- `link`: a linked component and its base feature are read from the file; `assembly_projection`: while a design is edited in place, a sketch's projection stays linked to the assembly around it.

`parents` and `children` are trees of branches: `{node, reason, state, branches}`, with `detail`, `body`, and for another component's geometry `source` and `target` (the occurrence paths the geometry is used at and the using feature's component is seen at, as the timeline's `geometry_links` name them) with `source_name` and `target_name`. `state` is `ok`, `stale` (a projection no longer matches its source), `lost` (a projection's source is gone) or `broken` (the parent is missing, or a linked file an importer did not find). A node already on the path from the selection has `cycle: true` and is not followed again; a node reached before by another path (a shared input) has `repeat: true`, its branches listed where it was first reached. `truncated` says some branches were left out at `limit`.

`nodes` describes every node the answer names, by its key: `feature:F3` (`name`, `type`, `component`, `component_name` and `placements` for a component placed more than once, `status`, `message` (the user's message of a failure), `suppressed`), `parameter:width` (`name`, `expression`), `component:C1` (`name`, `linked`), `occurrence:O2` (`name`, `component`, `path`: its first path from the root), `origin:C0:xy` (`plane`, `component`), `link:C1` (`file`, `external`, `broken`), `assembly:holder.mitcad` (`file`, `external`: the assembly around a design edited in place, by its file's name; its base feature stands for it, and so do the projections linked to it, whatever path from the design's folder they record) and `missing:F9` (`broken`: a feature a reference names that the design no longer has). `of` lists the selection's nodes: a parameter of a feature is its feature, a body the feature that made it, a component its definition with its features (a change of it reaches every placement), an occurrence that placement only (`placement`: only what is used at that path).

`impact` is what a change of the selection may affect: `{change, tried, items, components}`. `items` lists every object below the selection once, nearest first: `{node, depth, via, loses_input, failing_now, trial}`; `via` is the nodes between the selection and it, `loses_input` that a deletion takes one of its inputs (a direct child), `failing_now` that it fails before the change. `trial` is what a held preview of an edit of the selection evaluated: `ok`, `new_error` (with `message`), `still_failing`, `unevaluated` (the preview left it rolled back or suppressed: no result), or `not_tried` without such a preview. A path is no result: only `ok` says something was built. `components` are the components whose objects are affected, `{uid, name}`.

```json
{"query": "dependencies", "of": {"feature": "F3"}, "direction": "both", "impact": "delete"}
```

The application's window: app/COMMANDS.md, "Dependencies of a design object".
