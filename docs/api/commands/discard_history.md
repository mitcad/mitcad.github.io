# `discard_history`

Discard History: the bodies a component's timeline leaves become bodies of one new base feature and the sketches, construction geometry and modelling features that made them are removed; what refers to the bodies follows them. Linked and library components are refused; BUILD parts and sheet metal bodies keep their features. With flatten, the bodies of the visible occurrences inside become the component's own and those occurrences go. One undo step; the discard_history query tells what it would do first.

A command of [Discard History](../topics/discard-history.md). Run as `{"cmd": "discard_history", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component by uid (C3) or name; empty or left out: the design's root |
| `flatten` | boolean |  | `false` | no | Also take in the bodies of every visible occurrence inside, placed as they are now |
| `one_body_per_component` | boolean |  | `false` | no | With flatten: each placed component's bodies as one body |

## Example

```json
{
  "cmd": "discard_history",
  "component": "Part"
}
```

```json
{
  "cmd": "discard_history",
  "flatten": true,
  "one_body_per_component": true
}
```

## Result

the plan carried out (counts, lost, left_alone).

## Refusals and errors

- The command answers the plan it carried out (the query's fields without `blocked`); the query changes nothing and answers `blocked` (why it cannot run, in words) instead of refusing.
- **Left alone:** linked and library components (refused: *a linked component is left alone: …*), BUILD parts (a derived part, a bound length, an edge frame: `build_parts`) and sheet metal bodies (`sheet_bodies`), with every feature they need and every feature that sets them; `left_alone` says it in words.
- **Refused** for a component made by combining bodies outside it, when features of it made bodies other components hold now (Create Components from Bodies, a new-component operation or a body transfer; Flatten takes in those placed inside it), when features of other components change its bodies, and when there is no history to discard.
- Linked and library components are refused; BUILD parts and sheet metal bodies keep their features.

## In the reference

A component's bodies as its timeline leaves them become bodies of one new base feature and the features that made them are removed, in one undo step (`Discard History of <name>`).

```json
{"cmd": "discard_history", "component": "Part"}
{"cmd": "discard_history", "flatten": true, "one_body_per_component": true}
{"query": "discard_history", "component": "C3", "flatten": false}
→ {"component": "C3", "name": "Part", "features": 4, "sketches": 1, "construction": 2,
   "assembly_features": 0, "suppressed": 0, "after_marker": 0, "new_bodies": 6,
   "kept_bodies": 1, "components": 0, "occurrences": 0, "sheet_bodies": 0,
   "build_parts": 0, "kept_components": 0,
   "lost": "Removed: features (4), sketches (1) and construction planes, axes and points (2). Bodies without history: made now (6), kept as they are (1).",
   "left_alone": null, "blocked": null}
```

- `component`: by uid or name; left out or empty: the root (the design). The command answers the plan it carried out (the query's fields without `blocked`); the query changes nothing and answers `blocked` (why it cannot run, in words) instead of refusing.
- **Bodies.** Every body the component has at the timeline marker (solid, surface, mesh; hidden ones stay hidden) becomes a body of the new base feature, its id new (`<base>.b<n>`, not `replaces`), with its name, colour, appearance, material, visibility, per-face appearances (renamed to the base feature's faces) and stored properties (`set_property` on the body, written as the new body's, the old body's entry removed; with Flatten every placement's new body gets the placed body's properties, and a compound body of several the first body's value where they hold the same set and key). A body of a base feature that no later feature changed (`body_last_features` is that base feature) keeps its base feature as it is (`kept_bodies`): an imported mesh is not copied. The base feature goes where the component's first removed feature was, before the marker.
- **Removed:** the component's sketches, construction planes, axes and points and modelling features, those after the marker and suppressed ones too (counted in `suppressed` and `after_marker`: that work is lost). Its parameters stay as user parameters. A component made by another component's new-component operation loses that feature; one made by Create Components from Bodies has it take its bodies out of the design (as Replace with a Link does); bodies its body transfers moved in from outside leave the design where they came from.
- **Kept and re-pointed** to the new bodies' faces, edges and vertices: the component's joints, as-built joints, joint origins, rigid groups, assembly constraints, motion links, patterns of components, Pattern at Points, Move/Copy and Capture Position of occurrences, with the sketches and construction geometry they stand on; other components' features (joints, sketches and construction geometry on its faces, body links re-keyed), annotations, comments, selection sets, decals, print plate items, contact sets and drawing picks.
- **Left alone:** linked and library components (refused: *a linked component is left alone: …*), BUILD parts (a derived part, a bound length, an edge frame: `build_parts`) and sheet metal bodies (`sheet_bodies`), with every feature they need and every feature that sets them; `left_alone` says it in words.
- **Refused** for a component made by combining bodies outside it, when features of it made bodies other components hold now (Create Components from Bodies, a new-component operation or a body transfer; Flatten takes in those placed inside it), when features of other components change its bodies, and when there is no history to discard.
- **`flatten`:** the bodies of every visible occurrence inside the component (at its first placement in the design), placed as they are now (the evaluated placements; rigid moves by location), become bodies of the new base feature, each named `<occurrence> <body>` (`Bolt:3 Body1`). The occurrences placed in it go, and the components only they placed with their features (`occurrences`, `components`); its joints, rigid groups and patterns of components go (`assembly_features`). Linked, library and BUILD components and those with sheet metal bodies stay placed where they are, directly in the component (re-parented from deeper down, out of their patterns: `kept_components`). A body's material that a component inside gave it is written as its own. References through a flattened placement follow that placement's new body: an occurrence path and the body, face, edge and vertex names held with it (in one JSON object or list, or a link's `source`) are read together; the path ends at the component's occurrence. `one_body_per_component`: each placement's bodies of one kind (solids, surfaces, meshes) become one compound body named after the placement.
