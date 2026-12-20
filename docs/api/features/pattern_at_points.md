# `pattern_at_points`

Repeats a group at points: each target adds one translated copy of the whole group, keeping the sources' relative positions and orientation; the originals remain.

A feature definition of type `pattern_at_points` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Patterns › pattern_at_points](../topics/feature-definitions.md#pattern_at_points).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `objects` |  |  |  |  | bodies (`{"type": "bodies", "bodies": [...]}`), features (`{"type": "features", "features": [...]}`) or shared component occurrences (`{"type": "components", "occurrences": ["O1/O2", …]}`). |
| `targets` |  |  |  |  | one to 10000 `{"point": <GeomRef>, "occurrence": "O1"}`. |
| `anchor` |  |  |  | no | (optional, `{"point": <GeomRef>, "occurrence": "O1"}`): the point of the sources put on each target. |
| `context` |  |  |  |  | the absolute path of the displayed occurrence of the feature's component; omitted: its first occurrence. |
| `compute` |  |  |  |  | as for patterns. |
| `combine`, `combine_any` |  |  |  |  | (bodies, and patterns of bodies among the features): as a rectangular pattern's (Patterns): each copy that touches its original is joined to it, one after another, so copies at points that each touch… |
| `released` |  |  |  |  | copies of components released from it ([Patterns of components](../topics/feature-definitions.md#patterns-of-components)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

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

Repeats a group at points: each target adds one translated copy of the whole group, keeping the sources' relative positions and orientation; the originals remain.

- `objects`: bodies (`{"type": "bodies", "bodies": [...]}`), features (`{"type": "features", "features": [...]}`) or shared component occurrences (`{"type": "components", "occurrences": ["O1/O2", …]}`). Body and feature sources belong to the feature's component; component sources may be elsewhere in the assembly, provided the new occurrence makes no component cycle. Features replay their tools and operations, fillets and chamfers among them included, rather than copying the result.
- `targets`: one to 10000 `{"point": <GeomRef>, "occurrence": "O1"}`. `point` is a geometry reference: a sketch point, construction point, vertex, origin, fixed point, or an edge's centre or middle; keep references so the copies follow. `occurrence` names the point's frame by an absolute path from the root (an explicit empty path is the root; omitted: the feature's component).
- `anchor` (optional, `{"point": <GeomRef>, "occurrence": "O1"}`): the point of the sources put on each target. Without it the anchor is automatic (remove `anchor` to restore Automatic), by these policies:
  - components: the centre of the axis-aligned box of the selected occurrences' origins; one component its local origin at its current placement;
  - feature groups with holes: the centre of the box of the holes' placement or start points; other features in the group (fillets and chamfers too) do not move it, and a hole's depth never stands in for a tool's middle;
  - feature groups of threads only: the centre of the box of the middles of the faces they thread; the copies go on the faces at those faces' places moved to each target, as a pattern of a thread alone does;
  - other bodies and features: the centre of the union of the source bodies' and tools' boxes; a group of finishing features only uses the bodies those features changed.
- `context`: the absolute path of the displayed occurrence of the feature's component; omitted: its first occurrence. An invalid explicit path never falls back to the origin.
- `compute`: as for patterns.
- `combine` and `combine_any` (bodies, and patterns of bodies among the features): as a rectangular pattern's ([Patterns](../topics/feature-definitions.md#patterns)): each copy that touches its original is joined to it, one after another, so copies at points that each touch the next are one body. Features refuse `combine` (`combine applies to bodies and patterns of bodies only`), components too (`copies of components cannot be joined`); `combine_any` needs `combine`.
- `released`: copies of components released from it ([Patterns of components](../topics/feature-definitions.md#patterns-of-components)).

Edits of the points or the sources move the copies; a missing or unavailable reference fails the feature without stale copies. Refused: a target listed twice (`target point <n> is listed more than once`), a target that is not finite (`a target point is not finite`), and two references that resolve to the same position or a target at the source anchor (`target <n> coincides with the source anchor or another target`; closer than 1e-7 mm). Other overlap follows the patterns' rules: separate bodies or component copies stay separate, feature tools use their own booleans. A target where a feature's copy reaches no body fails the feature with its number (`target <n>: no copy of <feature> reaches a body`); a rounding whose copy at a target finds none of its edges fails so too (`target <n>: no copy of the edges of <fillet> is on a body`), unless the rounding rounds edges of faces the pattern copies with it, where that target is left out with the warning `<fillet> is not repeated where the copies lack its edges (element <n>)`. Pattern at Points keeps every copy ([Copies that add nothing](../topics/feature-definitions.md#copies-that-add-nothing)).

Component copies: reordering targets keeps each copy's uid; removing a target removes its occurrence. Suppression, rollback and failure make the copies unavailable, also to later moves and joints. Undo and design files keep their ownership and shared definitions.

The preview adds `anchor`, `{"point": [x, y, z], "world": [x, y, z], "mode", "policy"}` (the point in the feature's coordinates, `world` in the context occurrence's; `mode` `automatic` or `selected`; `policy` `component_origins`, `hole_placements`, `thread_faces`, `source_bounds` or `selected_point`), and the patterns' `elements` (identity first). `instances` (`[{body, occurrence, transform, visible}]`) lists the added occurrence and body pairs with their 4×4 world transforms by rows; `removed_instances` (`[{body, occurrence}]`) the pairs an edit's preview removes; unchanged shared body ids stay in `bodies`.
