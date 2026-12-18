# Moving features into components

A design often starts in the root: sketches, extrudes and fillets made there, and components only later. The root then holds modelled bodies and components (a hybrid assembly), and Create Components from Bodies moves a body into a component without the features that made it. `move_to_component` moves the features themselves into new components placed where they were, as if they had been made there:

- **Everything** (no `bodies`, `features` or `groups`): every modelled feature of `component` (default the root) goes into one new component, placed in it at the identity and grounded; the component keeps only components and the features that place or relate them (Move and Position of occurrences, joints, rigid groups, assembly constraints). A feature that makes a component (a new-component operation, Component from Bodies) goes too when it uses what goes; the component it made stays placed where it is.
- **Bodies, features, groups:** `bodies` and `features` go into one new component with the features that made those bodies; `groups` (lists of bodies) into a component each, named after the body when it is one (otherwise `Component<n>`; `name` or `names` choose). Which features go follows the last recompute (the bodies each feature set, removed or read) and the references (for features after the marker, suppressed or failed): a feature goes with the features it refers to, those that refer to it and those that work on the same bodies.
- **Conflicts:** a feature that would belong to two components, or works on a body that stays (a combine or a cut through bodies of two groups, a sketch on a face of a body that stays, a sketch two groups use), refuses the move with the reason (`Combine1 ties Body1, Body2, which would go into different components; …`), unless `"together": true` keeps such bodies in one component (a body that would stay goes along). A feature that stays and uses what would go, which no occurrence path can follow (a Move of occurrences about an edge of a moving body), refuses it in every case.
- **Nothing moves:** features keep their uids, timeline order, parameters and the topological names of what they make. References from elsewhere take the new occurrence into their paths: sketch planes and projections of other components and combines' tools ([Geometry of other components](../topics/geometry-of-other-components.md)), joint and constraint origins, Isolate, comments on the moved bodies and the drawings' recorded view bodies and picks of them; a moved feature's own links are seen from the new occurrence. The move is refused when a feature that worked fails after it, or a definition that checked no longer does.
- **Cut scopes follow**: a moved extrusion's `cut_scope` (also a saved one of an extrusion that does not cut) takes the destination as its `context` (the component and its occurrence path) and so do its targets in the component it left; any scope's `excluded_bodies` of the bodies that went name their new place. What the component keeps stays named where it is: an automatic scope's exclusion of it, and another component's cut into it, then name both places. The same holds for an explicit `destination` and for `move_history_into_component`.
- `move_history_into_component` with `feature`, a `component_from_bodies`: the features that made its bodies go into the component it made, which then has their history (Paste New copies it), and the feature goes. Refused when one of them also works on a body that stays.
- Each command is one undo step (`Move Features of Root into Component1`, `Move History into Body1`).

| Command | Fields | Result |
|---|---|---|
| `move_to_component` | `component` (default the root), `bodies`, `features`, or `groups`; `name` or `names`; `together` (default false); optional `source_occurrence` and `destination` below | `components`: `component`, `occurrence`, `name`, `bodies`, `features`; explicit destinations also return `created` |
| `move_history_into_component` | `feature` | `component`, `name`, `features` |
| `set_hybrid_assembly` | `allowed` (default true) |  |

| Query | Fields | Result |
|---|---|---|
| `move_to_component` | as the command, without the top-level `name` and `names` | `component`, `name`, `everything`, `bodies` (the component's at the marker: `uid`, `name`), `hybrid_assembly`, `groups` (`bodies` with names, `features` with `uid`, `name`, `type`), `conflicts` (`feature`, `name`, `groups` (indices), `staying` bodies, `message`), `together` (the expanded groups, or null), `problems`, `destinations`, `keep_together` (the requested boolean) |
| `feature_references` | `def` (a definition as `add_feature` takes it) | `features` it refers to, `components` they are in |

The application asks before it makes a component in a root with modelled bodies: Move into a New Component, Continue as Is or Cancel. "Don't ask again for this design" runs `set_hybrid_assembly` (undo step `Allow Hybrid Assembly`); the `document` query has `"hybrid_assembly": true` then, and the design file keeps `"hybrid_assembly": true`.

## Choosing an existing or new destination

The explicit Move to Component action asks for the destination before executing a command. The query is read-only and lists the dependency group that will move. Conflicts still require `together: true`: selecting a destination never implies permission to take additional bodies.

An existing component is identified by its UID and its full occurrence path from the root:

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

The empty occurrence path is the root. `source_occurrence` may be omitted when there is exactly one placement of the source. Both source and target (or a new component's parent) must have one placement in the whole design; this includes repetitions through an ancestor. A repeated or unplaced component is refused rather than selecting an arbitrary instance of its shared definition. Source and destination paths are checked again when the command executes.

For the picker, `destinations` contains one row for every placed component context, including the root:

```json
{"component":"C3","name":"Bracket","occurrence":"O2/O4",
 "path":"Root/Assembly:1/Bracket:1","parent_occurrence":"O2",
 "eligible":true,"reason":"","can_create":true,"create_reason":""}
```

`eligible` and `reason` describe a move into that existing component; `can_create` and `create_reason` describe creation below it. Full UID paths remain the selection keys even if display names repeat. Supplying a `destination` in the query also adds its refusal reason to `problems`. The expanded `together` group is considered when checking destinations; `conflicts` remain separate until the caller explicitly consents. An explicit destination accepts one resulting group. Top-level `name` and `names` cannot be combined with `destination`; a new name goes inside it.

An existing destination creates no component or occurrence. To preserve world placement, the model maps source coordinates by `inverse(destination_world) * source_world`. Origin-plane sketches keep their entities, constraints and parameters, with their stored frame rebased into the target coordinates. Numeric-distance extrudes, fillets, chamfers and combines can accompany them, and so can construction planes and sketches on them (commands.md, "Construction planes moved into a component placed differently"). Definitions requiring other coordinate transformations (for example, a face-supported sketch or an origin-axis revolve) are refused for differing placements with the feature's name and a reason. At equal placements no frame change is needed. A new component instead receives the source's world placement relative to its chosen parent, retaining the features' local coordinates.

Sketch plane/projection links, combine/sweep body links and isolated-body paths follow the geometry to the destination, and so do comments on the moved bodies, decals on their faces (their centres and angles rewritten for the destination's coordinates when it is placed differently) and the drawings' recorded view bodies and picks of them: a path that placed such a body in the source places it at the destination (from a drawing's component, the part of the destination's path below it; when the destination is not below the drawing's component the view keeps the path and says the body is gone). Explode views' steps follow them too: in a view whose component holds the source and the destination, a step that moved every moved body moves them at the destination (as the view component's own bodies when it is the destination, else with the destination's occurrence and everything it places), and a direction's or axis' geometry of the moved features is read in the destination; a step that moved only some of them, or a view whose component does not hold the destination, keeps them and says the bodies are gone. Explicit moves refuse read-only linked components, the current owner, components created by a modelling feature, moved component-creating features, affected assembly constraint references, and contexts positioned by timeline features. Moving into an existing component is also refused when an affected feature automatically reads all local bodies: the added bodies must not silently become participants of an existing operation. These cases report a reason instead of changing geometry or dropping references.

Validation, optional creation, ownership and reference updates, and the successful recompute are one undo step. Cancelled or rejected commands leave the design, component counters and history unchanged. Explicit results use the full occurrence path in `components[].occurrence` (empty for the root) and include `created`. Calls without `destination` retain the original automatic child-creation behaviour and result format, used by the hybrid-assembly prompt and grouped automatic moves.
