# Moving items between components

Three operations move model content from one component to another without changing where anything is in the design: Move to Component moves features (and the bodies they make) into a new or an existing component, `reparent_occurrence` moves an occurrence under another parent, and a Body Transfer moves bodies alone, at its point of the timeline. Create Components from Bodies (`components_from_bodies`) moves a body into a new component without the features that made it.

## Moving features into components

A design often starts in the root: sketches, extrudes and fillets made there, and components only later. The root then holds modelled bodies and components (a hybrid assembly). `move_to_component` moves the features themselves into new components placed where they were, as if they had been made there, or into an existing component ([Choosing an existing or new destination](../topics/moving-items-between-components.md#choosing-an-existing-or-new-destination)).

| Command | Fields | Result |
|---|---|---|
| `move_to_component` | `component` (uid or name; default the root); `bodies` and `features` (one new component), or `groups` (lists of bodies, a component each; not with `bodies` or `features`); none of them: everything; `name` (one component) or `names` (one per group; not both, and neither with `destination`); `together` (default false); `source_occurrence` (only with `destination`: the source's occurrence path from the root, checked against its one placement); `destination` (optional: `{"kind": "existing", "component": "C3", "occurrence": "O2/O4"}` or `{"kind": "new", "parent": "C0", "parent_occurrence": "", "name": "Housing"}`, the name optional) | `components`: per new component `component`, `occurrence`, `name`, `bodies`, `features`; with `destination` one entry, its `occurrence` the full occurrence path from the root (empty for the root), and `created` |
| `move_history_into_component` | `feature`: a `component_from_bodies` | `component`, `name`, `features` |
| `set_hybrid_assembly` | `allowed` (default true; false asks again) |  |

| Query | Fields | Result |
|---|---|---|
| `move_to_component` | as the command, without the top-level `name` and `names`: `component`, `bodies`, `features`, `groups`, `together`, `source_occurrence`, `destination` | `component`, `name`, `everything`, `bodies` (the component's at the marker: `uid`, `name`), `hybrid_assembly`, `groups` (`bodies` with names, `features` with `uid`, `name`, `type`), `conflicts` (`feature`, `name`, `groups` (indices), `staying` bodies, `message`), `together` (the expanded groups, or null), `problems` (with `destination`, also its refusal reason), `destinations` (one row per placed component context, the root included: `component`, `name`, `occurrence`, `path`, `parent_occurrence`, `eligible`, `reason`, `can_create`, `create_reason`), `keep_together` (the requested boolean) |
| `feature_references` | `def` (a definition as `add_feature` takes it) | `features` it refers to, `components` they are in |

- **Everything** (no `bodies`, `features` or `groups`): every modelled feature of `component` (default the root) goes into one new component, placed in it at the identity and grounded; the component keeps only components and the features that place or relate them (Move and Position of occurrences, joints, rigid groups, assembly constraints). A feature that makes a component (a new-component operation, Component from Bodies) goes too when it uses what goes; the component it made stays placed where it is.
- **Bodies, features, groups.** `bodies` and `features` go into one new component with the features that made those bodies; `groups` (lists of bodies) into a component each, named after the body when it is one (otherwise `Component<n>`; `name` or `names` choose). Which features go follows the last recompute (the bodies each feature set, removed or read) and the references (for features after the marker, suppressed or failed): a feature goes with the features it refers to, those that refer to it and those that work on the same bodies.
- **Conflicts.** A feature that would belong to two components, or works on a body that stays (a combine or a cut through bodies of two groups, a sketch on a face of a body that stays, a sketch two groups use), refuses the move with the reason (`Combine1 ties Body1, Body2, which would go into different components; …`), unless `"together": true` keeps such bodies in one component (a body that would stay goes along). A feature that stays and uses what would go, which no occurrence path can follow (a Move of occurrences about an edge of a moving body), refuses it in every case.
- **Nothing moves.** Features keep their uids, timeline order, parameters and the topological names of what they make. References from elsewhere take the new occurrence into their paths: sketch planes and projections of other components and combines' tools ([Geometry of other components](../topics/geometry-of-other-components.md)), joint and constraint origins, Isolate, comments on the moved bodies, annotations on what moved, the places where the moved sketches were made and the drawings' recorded view bodies and picks of them; a moved feature's own links are seen from the new occurrence. The move is refused when a feature that worked fails after it, or a definition that passed its check fails it after the move.
- **Cut scopes follow.** A moved extrusion's `cut_scope` (also a saved one of an extrusion that does not cut) takes the destination as its `context` (the component and its occurrence path) and so do its targets in the component it left; any scope's `excluded_bodies` of the bodies that went name their new place. What the component keeps stays named where it is: an automatic scope's exclusion of it, and another component's cut into it, then name both places. The same holds for an explicit `destination` and for `move_history_into_component`.
- **`move_history_into_component`** with `feature`, a `component_from_bodies`: the features that made its bodies go into the component it made, which then has their history (Paste New copies it), and the feature goes. Refused when one of them also works on a body that stays.
- **Refusals of the fields.** `bodies` or `features` together with `groups` (`give either bodies and features, or groups, not both`); `name` with `names` (`give name or names, not both`); `name` or `names` with `destination` (`give the new name in destination, not name or names`); `source_occurrence` without `destination` (`source_occurrence requires an explicit destination`).
- **Undo.** Each command is one undo step (`Move Features of Root into Component1`, `Move History into Body1`).
- **`feature_references`** tells what a definition (a command panel's, before it is added) refers to: the features and the components they are in.

**The hybrid assembly prompt.** The application asks before it makes a component in a root with modelled bodies: Move into a New Component, Continue as Is or Cancel. "Don't ask again for this design" runs `set_hybrid_assembly` (undo step `Allow Hybrid Assembly`); the `document` query then has `"hybrid_assembly": true`, and the design file keeps `"hybrid_assembly": true`; `"allowed": false` makes the application ask again.

### Choosing an existing or new destination

The explicit Move to Component action asks for the destination before executing a command. The query is read-only and lists the dependency group that will move. Conflicts require `together: true` with a destination too: selecting a destination never implies permission to take additional bodies.

An existing component is identified by its uid and its full occurrence path from the root:

```json
{"cmd":"move_to_component","component":"C1","features":["F5"],
 "source_occurrence":"O1",
 "destination":{"kind":"existing","component":"C3","occurrence":"O2/O4"}}
```

To create the component in the same atomic move, specify its parent and optionally its name:

```json
{"cmd":"move_to_component","features":["F1"],
 "destination":{"kind":"new","parent":"C0","parent_occurrence":"","name":"Housing"}}
```

- **Placements.** The empty occurrence path is the root. Both source and target (or a new component's parent) must have one placement in the whole design; this includes repetitions through an ancestor. A repeated or unplaced component is refused (`<component> must have exactly one occurrence in the design to move features; shared or unplaced components are not supported`) rather than selecting an arbitrary instance of its shared definition. `source_occurrence` may be left out, as the source has its one placement; given, it must be that placement (`occurrence <path> is not the placement of <component>`). Source and destination paths are checked again when the command executes.
- **The picker's rows.** For the picker, `destinations` contains one row for every placed component context, including the root:

```json
{"component":"C3","name":"Bracket","occurrence":"O2/O4",
 "path":"Root/Assembly:1/Bracket:1","parent_occurrence":"O2",
 "eligible":true,"reason":"","can_create":true,"create_reason":""}
```

`eligible` and `reason` describe a move into that existing component; `can_create` and `create_reason` describe creation below it. Full uid paths remain the selection keys even if display names repeat. Supplying a `destination` in the query also adds its refusal reason to `problems`. The expanded `together` group is considered when checking destinations; `conflicts` remain separate until the caller explicitly consents. An explicit destination accepts one resulting group. Top-level `name` and `names` cannot be combined with `destination`; a new name goes inside it.

- **Coordinates.** An existing destination creates no component or occurrence. To preserve world placement, the model maps source coordinates by `inverse(destination_world) * source_world`. Origin-plane sketches keep their entities, constraints and parameters, with their stored frame rebased into the target coordinates. Numeric-distance extrudes, fillets, chamfers and combines can accompany them, and so can construction planes and sketches on them ([Construction planes moved into a component placed differently](../topics/feature-definitions.md#construction-planes-moved-into-a-component-placed-differently)). Definitions requiring other coordinate transformations (for example, a face-supported sketch or an origin-axis revolve) are refused for differing placements with the feature's name and a reason. At equal placements no frame change is needed. A new component instead receives the source's world placement relative to its chosen parent, retaining the features' local coordinates.
- **References that follow.** Sketch plane and projection links, combine and sweep body links and isolated-body paths follow the geometry to the destination, and so do comments on the moved bodies, decals on their faces (their centres and angles rewritten for the destination's coordinates when it is placed differently) and the drawings' recorded view bodies and picks of them, their hatching and the parts of cut sheets: a path that placed such a body in the source places it at the destination (from a drawing's component, the part of the destination's path below it; when the destination is not below the drawing's component the view keeps the path and says the body is gone).
- **Explode views.** Explode views' steps follow them too: in a view whose component holds the source and the destination, a step that moved every moved body moves them at the destination: as the view component's own bodies when it is the destination, with the destination's occurrence when that places nothing else (a new component, or an empty one), else those bodies alone (`placed_bodies`), so that what the destination already had stays where the view showed it. A step that moved only some of them moves those alone there. The distance, the angle and the line it turns about stay the same. A direction's or axis' geometry of the moved features is read in the destination. A move that takes no bodies along (a sketch or construction geometry alone) changes nothing a step moves. A view whose component does not hold the destination keeps them and says the bodies are gone.
- **Refused destinations.** Explicit moves refuse read-only linked components, the current owner, components created by a modelling feature, moved component-creating features, affected assembly constraint references, and contexts positioned by timeline features. Moving into an existing component is also refused when an affected feature automatically reads all local bodies: the added bodies must not silently become participants of an existing operation. These cases report a reason instead of changing geometry or dropping references.
- **One step.** Validation, optional creation, ownership and reference updates, and the successful recompute are one undo step. Cancelled or rejected commands leave the design, component counters and history unchanged. Explicit results use the full occurrence path in `components[].occurrence` (empty for the root) and include `created`. Calls without `destination` create new child components automatically, with the result without `created`; the hybrid-assembly prompt and grouped automatic moves use them.

## Moving an occurrence to another parent

`reparent_occurrence` moves one occurrence, with its component and everything placed in it, under another parent: the root or a placed component. It is a hierarchy move, not a copy: the occurrence keeps its uid, number, name, light bulb and grounding, its component keeps its uid, features, bodies, parameters and history. Only its parent changes, and its own placement, to `inverse(new_parent_world) * old_parent_world * placement` so that it stays where it is in the design at the timeline marker (through the parents the old and the new way do not share; translated and rotated parents alike).

```json
{"cmd":"reparent_occurrence","occurrence":"O1/O2","parent":""}
{"cmd":"reparent_occurrence","occurrence":"O2","with":["O3","O1"],"parent":"O4"}
{"query":"reparent_occurrence","occurrence":"O1/O2","parent":""}
```

| Command | Fields | Result |
|---|---|---|
| `reparent_occurrence` | `occurrence` (its path from the root, by uids `O1/O4` or names `Assembly:1/Part:1`), `parent` (the path of the new parent's occurrence, by uids or names; empty or left out: the root), `with` (default empty: more occurrences of the same parent that go along, by their paths from the root) | `occurrence`, `component`, `path` (the new uid path), `path_name` (the names below the root), `parent` (the component), `updated` (the references that followed it), `features` (the features that place it and went with it), `moved` (each moved occurrence's `occurrence`, `component`, `path` and `path_name`, the first one first; the other fields are the first one's) |

| Query | Fields | Result |
|---|---|---|
| `reparent_occurrence` | `occurrence`; optionally `parent` and `with`, as the command's | `occurrence`, `name`, `path`, `path_name` (`Root/Assembly:1/Part:1`), `component`, `component_name`, `parent`, `parent_path`, `grounded` (of the first occurrence), `occurrences` (every occurrence that moves: `occurrence`, `name`, `path`, `path_name`), `rigid_group` (the other members of the rigid groups that hold them, and of the groups that hold those, in the same form), `contents` (`occurrences`: the paths placed in it below it, each from its moved occurrence when several move; `components`, `bodies`, `features`: counts), `problems` (why the occurrence cannot move at all), `destinations` (every placement of the root and of each component: `component`, `name`, `occurrence`, `path`, `parent_occurrence`, `current`, `eligible`, `reason`, `reasons`); with `parent` also `plan` |

- **One undo step**, `Move Part:1 to Root` (`Move Bearing:1, Tube:1 to Holder` for several); undo and redo restore or reapply the hierarchy, the placement, the references and the carried features together.
- **The query's destinations** are listed as Move to Component lists them, with `current` (the current parent), `eligible`, `reason` and `reasons` (each blocker on its own; `reason` joins them with `; `):

```json
{"component":"C3","name":"Bracket","occurrence":"O4","path":"Root/Bracket:1",
 "parent_occurrence":"","current":false,"eligible":true,"reason":""}
```

- **The query's `plan`** (with `parent`): `eligible`, `problems` (the blockers), and for an eligible move `parent`, `parent_path`, `from`, `from_path`, `path` (the new uid path), `moved` (every moved occurrence's new path), `transform` (the first one's new placement's rows), `updates` and `features` (the carried features). The query does not recompute: a move the plan allows can still be refused by the command's recompute ([Refusals of a reparent](../topics/moving-items-between-components.md#refusals-of-a-reparent)).
- **`rigid_group`** is what Move to Component offers to move with them.
- **The root.** For the root's path the query answers `occurrence` null, `path` empty, `path_name` the root's name, `problems` and empty `destinations`.

### Several occurrences moved together

`with` lists more occurrences of the same parent (paths from the root) that go into the new parent in the same step, as Move to Component does for the selected rows or a rigid group's members. Each keeps its place in the design as one would. A feature that places only moved occurrences (a rigid group of them, a joint between two of them) goes into the new parent whole, its paths as they were; one that also places occurrences that stay is carried or split ([The features that place a reparented occurrence](../topics/moving-items-between-components.md#the-features-that-place-a-reparented-occurrence)). The result's `moved` lists them all, the first one first. Occurrences of different parents are refused (`Bearing:1 and Plate:1 are in different components; …`).

### References that follow a reparented occurrence

Occurrence paths that lead through the moved occurrence follow it in the same step: sketch planes and projections linked to other components, combine, sweep, split and extrude body links, construction plane, axis and point links (`links` and `datum_links`), cut scopes, joints and assembly constraints (their paths are relative to their component), section analyses, Isolate, the model's annotations, and the drawings: their views' occurrence subjects, chosen bodies' occurrences and the picks of their dimensions, notes, symbols and balloons, the hatching chosen on their sheets, what a local section's depth is measured to, and the parts of cut sheets. A root drawing's paths go the new way; a component's drawing keeps paths from its component, which follow while the old and the new parent both lie inside that component, and the move is refused, naming the drawing, when the occurrence would leave it (a hatching chosen for it does not refuse it). The changed drawings are listed in `updated`. Print plate items of occurrences and comment targets whose paths lead through it follow too (`updated` lists `Print plates` and `Comments`), and so do the occurrences of point clouds placed in it or below it (`updated` names each cloud) and of decals on faces of bodies placed through it (`updated` names each decal), and likewise image references, gravity, mass overrides, View › Show per occurrence, unselectable items, shown origins, the places where sketches were made (`updated` names each sketch), the CAM and joints' values in flexible occurrences ([Component links in copies and moves](../topics/component-links-in-copies-and-moves.md)). Everything is validated before anything changes, in one place (which design policies extend), and refused with the blocker named.

### The features that place a reparented occurrence

Its joints and as-built joints (it is the first occurrence of a side's path), the rows of assembly constraint sets with it, rigid groups with it, and its Moves (`move_occurrence`) and Capture Positions go with it, wherever they are in the timeline (also after the marker and suppressed). Each becomes a feature of the new parent and keeps its place in the timeline; its occurrence paths are rewritten relative to the new parent. The new parent is the one component where such a feature can still place the occurrence: a joint, constraint or rigid group moves only occurrences placed directly in its component, and a Move or Capture Position places only those, so the lowest component that holds everything the feature refers to after the move must be the new parent itself. Typical: `Joint1` of `Box` joins `Part:1` to `Box`'s own block; moving `Part:1` from `Box:1` to the root makes `Joint1` a root joint from `Part:1` to `Box:1` (its side `b`, the empty path in `Box`, becomes `O1`). Moving `Part:1` into a component that holds the geometry it is joined to (a joint to `Sub:1`'s block, `Part:1` into `Box:1/Sub:1`) makes it a joint of `Sub` to `Sub`'s own block.

- A Move turns into the new parent's coordinates: a free move (`free` matrix) by `relative * move * inverse(relative)`, where `relative` takes the old parent's coordinates into the new parent's; a move along the axes (`translate_xyz`) stays as it is when the axes agree.
- A Capture Position's placement becomes `relative * captured`.
- A rigid group of the old parent holds the moved occurrence, in the new parent (an ancestor of the old one), to the occurrence that places the old parent there (`Box:1`), which stands for the members that stay.
- A feature that also places other occurrences is split: the occurrence's rows of a constraint set (with their parameters), its position of a Capture Position, its place in a rigid group of three or more, or (for a free move) its place in a Move go into a new feature of the new parent right after it (`Constraint2`, `Position2`, `RigidGroup2`, `Move2`, in the same timeline group), the rest stays.

The query's plan and the command list them in `features`: `name`, `from` and `from_name` (its component), `to` and `to_name` (the new parent) and `split` (the new feature's name, null when the feature goes whole):

```json
{"name":"Joint1","from":"C1","from_name":"Box","to":"C0","to_name":"Root","split":null}
```

### Refusals of a reparent

- the root and an occurrence made by Pattern at Points;
- a placing feature that could not keep its meaning in the new parent (`Joint1: it joins Part:1 to Box:1, which is not in Lid; it places only occurrences placed directly in its component, so it could not place Part:1 there`; in `Root`, which holds both, it would move `Lid:1` instead). The reason ends with what to do: `Move Shaft:1 into Holder as well, or delete it and join Bearing:1 again inside Holder` when the other side is an occurrence that could go along (with `with`), else `Delete it and join Part:1 again inside Lid`; placing an occurrence inside a component by a joint of its parent is what [Flexible subassemblies](../topics/flexible-subassemblies.md) do. A rigid group whose other members stay where the new parent cannot hold them says `… which would not be in Holder. Move the whole group together`; a Move along the old parent's axes when they are turned in the new parent (`Move1: it moves Part:1 along the x, y and z axes of Assembly, which are turned in Root; …`) or by geometry of the old parent (an axis or points, which a feature of another component cannot use); a Move by values that also moves other occurrences (its parameters belong to it, so it cannot be split);
- what a carried feature depends on moving later in the timeline in a way the moved occurrence would not follow: an occurrence below the new parent on the way to geometry it is joined to, or a member of its rigid group, placed by a later feature (`Joint1: Pin:1 is placed by Move1 later in the timeline, which Part:1 in Root would no longer follow`); a parent on the way between the old and the new parent placed by a later Move, Capture Position or Pattern at Points (later joints of the new parent are solved together with the carried ones); for a Move or Capture Position, a parent on the way placed by any later feature (it works in the parent's coordinates at its point of the timeline);
- an occurrence whose solved placement differs from its own without a timeline feature that places it (`Part:1 is placed by the joints`);
- a source parent placed more than once (the occurrence is in each of them, `Assembly is placed 2 times and Part:1 is in each of them; …`) and a destination placed more than once (it would appear in each): a single occurrence move never edits other instances of a shared component; other occurrences of the moved component itself stay as they are;
- linked (read-only) source parents and destinations;
- the current parent (`Part:1 is already in Assembly`), the occurrence's own component and anything placed in it (a cycle);
- a joint or constraint whose moved occurrence would change, or whose component the occurrence would leave (`Joint1: Part:1 would no longer be in Asm:1, the occurrence it moves`);
- Pattern at Points features and instances that refer to it;
- references across the occurrence (one side through it, the other not) while an occurrence on the way from the old parent or to the new one is placed by a timeline feature (anywhere in the timeline): the relative placement could differ where the reference is evaluated (`Sketch2: Assembly:1 is placed by Move1 in the timeline, …`).

A component made by a feature (a new-component operation, Component from Bodies) can move: the feature keeps making its bodies, in that component's coordinates. The command recomputes the new state before taking it and refuses it (`the move would make features fail: …`) when a feature that built before the move fails after it, and when any occurrence would be somewhere else in the design at the marker (`the move would change where Box:1 is in the design: Joint1 would place the occurrences differently in Root`; e.g. a joint whose side `a` is the old parent's own geometry, which cannot move there, while in the new parent `a` is the old parent's occurrence, which moves first unless grounded). Carried features are also checked where they stand in the timeline, after the marker too. A refused command changes nothing.

## Body transfers: body_transfer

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
