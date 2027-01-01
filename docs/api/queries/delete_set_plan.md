# `delete_set_plan`

Tells what deleting a set of components, bodies, features and Build operations takes before anything changes: what goes, what goes along with it (screws, holes, caps, features that use it), which parts stay changed, and what cannot be deleted here and why.

A query of [Deleting Build operations](../topics/deleting-build-operations.md). Asked as `{"query": "delete_set_plan", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "components": [
    "O4"
  ],
  "operations": [
    "mount:C7"
  ],
  "query": "delete_set_plan"
}
```

## Refusals and errors

- It refuses a set in which something stays (`keep`), and then nothing is deleted: leave those out.

## In the reference

What a Build tool made in one go is one **operation**: it can be named, found at a place, and taken away again with the parts it worked on left as they were before it. `build_operations` lists them, `delete_set_plan` tells what deleting a set of components, bodies, features and operations takes before anything changes, and `delete_set` deletes the set in one undo step.

```json
{"query": "build_operations"}
→ {"count": 1, "operations": [
    {"id": "connection:C2:a|C1:slot_x+_1", "kind": "connection", "name": "Standard",
     "parts": [{"component": "C3", "name": "Plate", "occurrences": ["O3"]}],
     "features": [{"uid": "F21", "name": "Hole1", "component": "C2", "occurrences": ["O2"]}],
     "on": [{"component": "C2", "name": "Bar", "occurrences": ["O2"]},
            {"component": "C1", "name": "Post", "occurrences": ["O1"]}]}]}
```

- `id`: for the commands; the same while what the operation is made of stays.
- `kind`:

| `kind` | What it is | What deleting it leaves |
|---|---|---|
| `connection` | the connector, screws, nuts, holes and end machining of a junction, also without a connector part | the profiles; a hole that another connection needs |
| `fasteners` | the screws and nuts put on a connector | the connector |
| `mount` | a mount's joint, points, holes and hardware; `mounts:…` is every mount of one Mount Component, and each of them has `within` | the component, where it is |
| `wood_joint` | a wood joint, a mortise and tenon or a dogbone feature; the housing, notch or half lap of a junction; a panel's edge in a dado, rabbet or groove | the parts, a panel as large as before |
| `weld` | a weld feature | the parts |
| `end_cap` | an end cap or the cover of a connector | the member |
| `frame_plate` | a base, end or splice plate or a gusset, with the second one of its place, its bolts and its holes | the members, as long as before |
| `ends` | a cut end, or the two ends of a corner (`detail`: `mitre`, `butt`, `near_side`, `far_side`, `cope`, `trim`, `cut`) | the members with square ends |
| `end_holes` | the holes of a part's own ends | the part |
| `spacing_set`, `line_frame`, `timber_frame` | every member with its fasteners and caps | what they were placed on |
| `casework` | the panels, joints and hardware of a cabinet, box or drawer and its parameters that nothing else uses |  |
| `gear_drive` | the drive's component with its members |  |
| `piping_line` | the piping components joined end by end, with their bolts |  |

- `parts`: the components it made, `features` the features with the component each is in and the `occurrences` its faces stand in, `on` what it worked on, `occurrences` its own occurrences when its components may be placed elsewhere too. The faces of a feature stand in every occurrence of its component (`""` for the design itself); those of a mount's holes made in the assembly (`holes_in` `occurrence`) only in the occurrence they are drilled in. The features in `along` below have them too.
- `ends`: the ends it treats (`{"component", "end", "part"}`), whose faces `feature_faces` of the derived part `part` names `<part>:end_a` and `<part>:end_b`; `cuts`: the cuts of a wood joint that has no feature of its own (`{"component", "cut", "part"}`), their faces `<part>:joint_<cut>(…)`.
- `joints`: of each mount that made no hole and brought no hardware, its joint (`{"uid", "mounted", "component", "name", "occurrences"}`): `mounted` is the mounted component, the others the component the joint is in. Such a mount has no faces to show it by, so the application draws its joint's axes.
- With `occurrence` (a path, a uid or a name), `feature`, `point` (in the component's coordinates) or `end` (`a`, `b`): the operations there, the most particular first (what made the thing, an end's treatment, what a picked component belongs to) and a whole of several members last. Empty for a plain profile.

```json
{"query": "delete_set_plan", "components": ["O1"], "bodies": ["F4.b0"],
 "features": ["F9"], "operations": ["mount:C7"]}
→ {"delete": [{"operation": "mount:C7", "kind": "operation", "name": "Bracket"}, …],
   "along": [{"component": "C8", "name": "Screw", "occurrences": ["O9"],
              "why": "fastener", "with": 0}],
   "stays": [{"component": "C7", "name": "Bracket", "occurrences": ["O7"], "why": "unmounted"}],
   "keep": [], "components": ["C8"], "features": ["F31", "F32"]}
```

- `components`: occurrences. One goes as `delete_occurrence` takes it, a Build part as `build_remove` takes it, a mounted component with its mount, the own component of a frame along sketch lines with the frame. One inside another of them is left to it.
- `bodies`: each component's go by one Remove Body feature.
- `features`: with those that use them, as `delete_feature` with `dependents` takes them: what a joint that goes along placed stays where it is, with what is joined to it, and a joint of the list itself lets its parts go back. The derived part of a Build part stands for the part, those of all members of a frame along sketch lines for the frame.
- `operations`: ids of `build_operations`. Also `spacing:<component>` with the first mount of a Count set or of a pattern's or a mirror's mounts, whose copies name it as their `set` in `build_parts`: the copies go, as `build_remove` with `set` takes them (Delete Spacing Set in the context menu). `build_operations` lists those mounts as one mount, not as a set.
- `delete`: what goes, in the order it is deleted; `kind` is `component`, `member` (a Build part), `body`, `feature` or `operation`, and a frame along sketch lines has `profiles`, how many. `with` is the place in this list of another that takes it along: it is not deleted a second time.
- `along`: what goes with them, each once: a component (`why`: `fastener`, `cap`, `part`) or a feature (`hole`, `joint`, `dependent`) with the component it is in, and `with`, the one in `delete` that takes it. What is inside a component that goes, and the features that place it, are not listed.
- `stays`: the parts that stay and change: `freed` (no longer placed on `of`), `length` (its length no longer follows `of`), `squared` (its end `end` is square), `unmounted`, `hole` (another connection needs `feature`).
- `keep`: what of the set cannot be deleted here, with `reason` and its fields as in [`delete_plan`](../topics/what-deleting-several-features-takes.md), or `reason` `pattern`: the copy of a pattern of components, which `blocked_by` makes.
- `components`, `features`: everything gone after it, and `cam`, the nests, setups and operations that use one of the features.
- `notices`: the parts that stay where they are and the ends left square, as information, and the joints that could not be left square, in words.

`delete_set` takes the same fields and answers with the same. It refuses a set in which something stays (`keep`), and then nothing is deleted: leave those out. The application's Delete tool, its Delete key and the Delete commands of its context menus send what the plan lets go.

## Also described in

- [What deleting several features takes](../topics/what-deleting-several-features-takes.md)
