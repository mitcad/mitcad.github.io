# `remove_component`

`remove_component` ends one placement of a component at the timeline marker, with everything placed below it.

A feature definition of type `remove_component` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Remove Component: remove_component](../topics/remove-component-remove_component.md).

## Fields

The section below describes its fields.

## Example

```json
{"cmd": "remove_component", "occurrence": "O1"}
{"cmd": "remove_component", "occurrence": "Arm:2/Pin:1"}
{"type": "remove_component", "occurrence": "O2/O4"}
```

## In the reference

`remove_component` ends one placement of a component at the timeline marker, with everything placed below it. Nothing is deleted: the component, its features, its other placements and the occurrence itself stay, so what was made from it before goes on recomputing. A component whose bodies a [body transfer](../topics/moving-items-between-components.md#body-transfers-body_transfer) moved out leaves the design so without taking the bodies along; `delete_occurrence` of its last occurrence deletes its features and what depends on them.

```json
{"cmd": "remove_component", "occurrence": "O1"}
{"cmd": "remove_component", "occurrence": "Arm:2/Pin:1"}
{"type": "remove_component", "occurrence": "O2/O4"}
```

| Command | Fields | Result |
|---|---|---|
| `remove_component` | `occurrence`: the placement's path from the root by uids or names; its uid or name alone where the design places it once | `uid`, `name` (the feature's, `RemoveComponent<n>`), `occurrence` (the path) |

- **The feature** is always the root's. `occurrence` is the path from its component; the path of a copied feature follows the copied occurrences. It changes no body and no placement, and takes no other values.
- **From the feature on** the placement is not in the `components` query's tree and counts, `instances`, bills of materials and other counts, interference and mass, what a link to the design brings, and the destinations of Move to Component and `transfer_bodies`. Whether the occurrence is `visible` does not matter. The bodies left in a component whose every placement is ended are in no query, print plate or file of the whole design (`properties`, the print checks, `export` without `bodies`); one named in `bodies` is still measured or written, in the component's own coordinates. An automatic cut scope passes the placement over; one that names it fails as for a component not placed there yet.
- **One path only.** `O2/O4` ends the Pin in the second Arm; the first Arm keeps its own. In a bill of materials the two Arms are then rows of their own.
- **Back again.** Which placements are ended follows from the features before the marker that are not suppressed: with the marker before the feature, with it suppressed or deleted, and after `undo`, the placement is back as it was.
- **The active component.** Where every placement of the active component is ended, the root becomes active, and `activate_component` refuses such a component (`Plate is removed at this point of the timeline; …`).
- **Refused**, changing nothing: the root; a copy that a pattern of components makes (suppress it in the pattern, or release it first); an occurrence in a linked component; one that is removed already.
- **Failures.** The feature fails when its path no longer leads to a placement, or to a pattern's copy not made at that point. It warns when an earlier step ended the placement already.
- **Gap.** The feature is the design's, not that of a component inside it: a sub-assembly saved as a design of its own, or pasted with Paste New, has the part again that was removed in one placement of it.
