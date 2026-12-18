# `pattern_at_points`

Repeats bodies (`objects.type:"bodies", bodies:[BodyUid]`), features (`features:[FeatureUid]`), or shared component occurrences (`objects.type:"components", occurrences:["O1/O2",…]`).

A feature definition of type `pattern_at_points` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › pattern_at_points](../topics/feature-definitions.md#pattern_at_points).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "compute": "adjust",
    "context": "",
    "objects": {
      "features": [
        "F3",
        "F4"
      ],
      "type": "features"
    },
    "targets": [
      {
        "point": {
          "point": "p1",
          "sketch": "F5"
        }
      },
      {
        "occurrence": "O1/O2",
        "point": "F6"
      }
    ],
    "type": "pattern_at_points"
  }
}
```

## In the reference

```json
{"type":"pattern_at_points",
 "objects":{"type":"features","features":["F3","F4"]},
 "targets":[{"point":{"sketch":"F5","point":"p1"}},
            {"point":"F6","occurrence":"O1/O2"}],
 "context":"", "compute":"adjust"}
```

Repeats bodies (`objects.type:"bodies", bodies:[BodyUid]`), features (`features:[FeatureUid]`), or shared component occurrences (`objects.type:"components", occurrences:["O1/O2",…]`). Body and feature sources belong to the feature's component; component sources may be elsewhere in the assembly, provided the new occurrence does not create a component cycle. Originals remain. Each target adds one translated copy of the entire source group, preserving relative positions and orientation. Features replay their tools and operations, including grouped fillets/chamfers, rather than duplicating the resulting cut body. An unreachable feature copy fails with its target number.

The anchor is automatic unless `anchor:{point:GeomRef, occurrence?:"O1"}` is given. Remove `anchor` to restore Automatic. The deterministic policies are:

- Components: centre of the axis-aligned bounds of the selected occurrence origins; one component uses its local origin at its current placement.
- Feature groups containing holes: centre of the bounds of all selected holes' placement/start points. Other selected features, including fillets and chamfers, do not move this anchor. Hole depth never substitutes a tool midpoint.
- Feature groups of threads only: centre of the bounds of the middles of the faces they thread (`thread_faces`); the copies go on the faces at those faces' places moved to each target, as a pattern or mirror of a thread alone does.
- Other bodies/features: centre of the union of source body/tool bounds. A group consisting only of finishing features uses the bodies those features changed.

`point` is the normal geometry reference: a sketch point, construction point, vertex, origin, fixed point, or a resolvable edge centre/midpoint. Keep references to retain associativity. `occurrence` names the point's frame by an absolute path from the root; an explicit empty path means the root. If omitted, coordinates belong to the feature's component. `context` identifies the feature component's displayed occurrence; if omitted, its first occurrence is used. Invalid explicit paths never fall back to the origin. Point and source edits recompute placements; missing or unavailable references produce a failed feature without stale copies.

Duplicate references are rejected. Distinct references resolving to the same position, or to the source anchor, fail explicitly (distance below 1e-7 mm). Other geometric overlap follows normal pattern semantics: separate body or component instances remain separate; feature tools use their normal booleans. One to 10000 targets are supported. Reordering component targets preserves each instance's UID; removing a target removes its occurrence. Suppression, rollback and failure make generated occurrences unavailable, including to downstream moves and joints. Undo and design files preserve ownership and shared definitions.

Preview adds `anchor:{point:[x,y,z],world:[x,y,z],mode,policy}` and the normal pattern `elements` (identity first). `mode` is `automatic` or `selected`; `policy` is `component_origins`, `hole_placements`, `thread_faces`, `source_bounds` or `selected_point`. `instances:[{body,occurrence,transform,visible}]` lists added occurrence/body pairs with 4×4 world-transform rows. `removed_instances:[{body,occurrence}]` removes existing pairs during an edit preview; unchanged shared body IDs stay in `bodies`.
