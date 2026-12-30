# `body_transfer`

A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. Moving features into components moves the features that made the…

A feature definition of type `body_transfer` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Moving items between components › Body transfers: body_transfer](../topics/moving-items-between-components.md#body-transfers-body_transfer).

## Fields

The section below describes its fields.

## Example

```json
{"type": "body_transfer", "bodies": ["F2.b0"],
 "link": {"source": "", "target": "O1"}}
{"type": "body_transfer", "bodies": ["F5.b0"],
 "link": {"source": "O2", "target": ""},
 "transform": [[0, -1, 0, 0], [1, 0, 0, 30], [0, 0, 1, 0]]}
```

## In the reference

A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. [Moving features into components](../topics/moving-items-between-components.md#moving-features-into-components) moves the features that made the bodies, as if they had been made in the destination; Create Components from Bodies makes a new component of each body. A body transfer moves only the bodies, from where it is on the timeline:

```json
{"type": "body_transfer", "bodies": ["F2.b0"],
 "link": {"source": "", "target": "O1"}}
{"type": "body_transfer", "bodies": ["F5.b0"],
 "link": {"source": "O2", "target": ""},
 "transform": [[0, -1, 0, 0], [1, 0, 0, 30], [0, 0, 1, 0]]}
```

- **Owner and bodies.** The feature belongs to the destination. `bodies` are all of one other component at that point (the source), each named by its id.
- **What the bodies keep.** The bodies keep their ids, display names, attributes (appearance, material, visibility) and the topological names of their faces; their geometry is converted once from the source's coordinates into the destination's, so that they stay where they are in the design, and so are their own grain direction and direction down onto the print bed ([Directions of a moved body](../topics/directions-of-a-moved-body.md)). After the feature they are the destination's: its later features work on them (in its coordinates), the source's features do not see them (`body F2.b0 (from Extrude1) belongs to Bracket; a feature works on the bodies of its own component`), and a later Move of the destination's occurrence takes them along. A sheet-metal body keeps its sheet state, moved with it.
- **`link`** says where both components are seen, as the links of [Geometry of other components](../topics/geometry-of-other-components.md): the occurrence path to the source (`source`) and to the destination (`target`, the first path to it when it does not lead there); empty paths are the root. The conversion is `placement(target)⁻¹ · placement(source)` at the feature's point, so the bodies stay in place when placements before it change. `transform` (optional; rows of a rotation and a translation) is a fixed conversion used instead, as an import keeps the one its file records.
- **Failures.** The feature fails (as features do, with the reason) when a body is not the source's at that point, the source is the feature's own component, or the conversion is not rigid.
- **Other operations.** Moves of features, reparented components and copies follow the link like the other links; Paste New and Make Unique copy or refuse a component that takes bodies in as they do one made from bodies (its bodies, as a base feature, are copied).

```json
{"cmd": "transfer_bodies", "bodies": ["F2.b0"], "destination": {"component": "C2", "occurrence": "O1"}}
{"query": "transfer_bodies", "bodies": ["F2.b0"]}
```

| Command | Fields | Result |
|---|---|---|
| `transfer_bodies` | `bodies`, `source_occurrence` (optional: where they are seen, the first path to their component by default), `destination`: `{"component": "C2" or a name, "occurrence": "O2/O4"}` (the occurrence path optional, as `source_occurrence`), `name` (optional: the feature's) | `uid`, `name` (the transfer feature's), `component`, `component_name`, `bodies` |

| Query | Fields | Result |
|---|---|---|
| `transfer_bodies` | `bodies`, `source_occurrence` (optional) | `component`, `name` (the bodies' component), `source_occurrence`, `bodies` (`uid`, `name`), `destinations`: every placed component by occurrence path, the root first, as `move_to_component`'s rows (`component`, `name`, `occurrence`, `path`, `parent_occurrence`, `eligible`, `reason`) |

- **The command** adds the feature at the marker in the destination, one undo step `Move Body1 into Bracket` (`Move 2 bodies into Bracket`).
- **Refused**, changing nothing, when the bodies are not of one component at the marker, the destination is their component, a linked component or a library part, the policy refuses it, or the transfer (or a feature that worked before) would fail.
- **Features after the marker** are not computed: one of the source that works on a moved body later fails when the marker passes it, with the reason above.
- **Imports.** The `.solidcraft` import maps SolidCraft's body transfers onto it (the file's feature is in its destination already): the link from the components' first placements, and the conversion the file records as `transform` only where the placements give another ([.solidcraft import](../topics/import-and-export.md#solidcraft-import)). The `.f3d` import translates a cut and paste of bodies into another component as this feature where Move to Component cannot take the features that made them (*Copies and cut and paste of bodies*).
