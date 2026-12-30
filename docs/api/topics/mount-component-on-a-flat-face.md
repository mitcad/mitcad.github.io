# Mount Component on a flat face

`build_mount` puts a component on any flat face of a solid body: of a component, of a component in a subassembly, of an imported STEP body, of a body of the Build host itself (`at` without an `occurrence`). A pick on a long side of a profile placed with the Build tab stays a mount on that side with the same fields, joint and record ([Mounting](../topics/mount-component.md#mounting)), unless the request has `place`, `center`, `existing` or `measure_from`, which are of a face only; so is a click with `snap` near holes of the side that the component's mount holes fit.

```json
{"cmd": "build_mount", "component": "Bracket",
 "at": {"occurrence": "O2", "geometry": {"body": "F5.b0", "face": "F5:top"}, "point": [31, 42, 10]},
 "place": {"edge1": {"body": "F5.b0", "edge": "..."}, "offset1": 30,
           "edge2": {"body": "F5.b0", "edge": "..."}, "offset2": "margin", "angle": "30 deg"},
 "hole": {"kind": "drill", "depth": "through"}, "holes_in": "occurrence"}
```

Refused in words with nothing changed: a face that is not flat, a mesh, a surface body, a face of the component being mounted or of what it holds, a component that holds the one being mounted.

## Where it lies

The place puts the **middle of the component's mount holes** (the center of the rectangle around their centers; the origin of its mount face's frame when it has none), and the component turned by the angle about the face's normal: 0 lines it up with the face's longest straight edge.

- **`place`** `{edge1, offset1, edge2, offset2, angle}`: a placement as the definitions' `at` gives it ([Placement by picked geometry](../topics/placement-by-picked-geometry.md)): the distances from two straight edges of the face, numbers or expressions. It takes no `offset`, `flip` or `align`. With both edges, neither distance and a point in `at`, the distances are those of the point, each square to its own edge whatever the angle between the two: the preview answers how far a point of the face lies from two edges. Parallel edges are refused in words.
- **`center`** in place of the edges: `middle`, the face's middle (the middle of its outline along and across its longest straight edge), or `circle`, the center of a round face's outer circle; `offset1` and `offset2` are then distances from it along that edge's direction and square to it (0 when left out). A face that changes its size keeps the component in its middle.
- **`existing`** `[{hole, edge}]`: over holes that are there, each of the component's hole frames (`hole`, its name) with the rim (`edge`) of the hole it lies over. The first two fix the place and the turn, so that the component follows those holes; with one hole `place.angle` turns it.
- **None of them:** the click (`at.point`). With `at.snap` (mm) it goes to the nearest place where every mount hole in use lies over a round hole of the face, axis on axis within 0.01 mm, or into the face's middle, when one is within that distance; else it is measured from the two nearest straight edges, on a round face from its center.
- **`measure_from`** `{edge, reference}` with any of them: another straight edge to measure from. The component stays where the other fields put it, with its turn, and `edge` takes the place of `edge1` (`reference` 1) or `edge2` (2), the distances measured anew; without `reference` that of the one it runs with most nearly. An edge parallel to the reference that would stay is measured beside the one it replaces. A component on the face's middle, a round face's center or existing holes gets the two straight edges nearest to it first. The preview's `on_face` gives the new `edges`, `distances` and `fields` to send; `build_mount` takes it too and keeps only what came of it.

The component is held by a **Rigid** joint whose origin B is the face with a `place` of its own (`edge1`, `edge2` or `center`, `distance1`, `distance2`, `align`, `toward`): it follows the face when the face moves, and keeps its distances when the face changes its size. `build_mounts` lists `place`, `center` and `existing` in `mount` as `build_mount` takes them.

## Where the holes go

- **Into the component it is mounted on**, as linked points and Hole features there, when it is placed once and not linked: the holes of a profile, on the face.
- **Into the assembly** (the Build host) when it is linked or inside a linked component, so that its file is not changed; when its design policy allows no references to others; and by `holes_in` `occurrence`. They are [assembly cuts](../topics/assembly-cuts.md) that follow their references: a hidden construction plane on the component's mount face, linked points and Hole features of the assembly whose `cut_scope` names the occurrence and has `follows`. The holes go with the component when its mount or joint is edited, and with the target when it is moved by its joint, an earlier edit, Drive Joint or a drag. Update Link cuts them again. The Cut List lists them for a profile's occurrence.
- **`holes_in`** `occurrence` (the default: only the occurrence clicked) or `all` (every occurrence: into the component) is for a component that is not linked and is placed more than once, or is in a subassembly that is. Given for another it is not read. A mount made before this field, with its holes in such a component, keeps them there.

The preview says which: `holes_in_assembly`, `holes_in` (null where there is no choice) and `holes_note` (`Machined in this assembly; its own design stays as it is.`, or the policy's reason; null for holes in the component).

## Hole kinds on a face

Drill, Tapped, Rivet nut, None, the depths and the hardware are those of [Hole kinds and hardware](../topics/mount-component.md#hole-kinds-and-hardware), measured in the clicked body alone; First wall in a solid block goes through the block. A slot nut on a face is refused (`a slot nut goes into a slot of a Build profile: choose Drill or Tapped here`).

With `hole.kind` left out nothing is cut where a hole is there already; a component over two of four holes gets the other two. A kind given is cut as given. The screw of a hole that is there goes by what it is: a threaded hole by its thread, known from its feature; an imported hole whose diameter is between the minor diameter and the tap drill of an ISO coarse thread by that thread; another through hole as a clearance hole, with a nut when `nut` is on. Its length stays within a blind hole. A hole the screw does not fit gets none, with a warning in words.

## What does not fit

Each hole's `fit` in the preview is `fits`, `breaks_edge` (a warning: `a hole breaks through the edge of the face`) or `no_material`: its axis meets no material of the face, past its edge or over an opening. With one of those `build_mount` is refused in words (its hole frames and places are the error's data for agents) and the preview has `blocked` `{message, holes: [{index, frame, at}]}`; with `hole.kind` `none` it is a warning. A component that reaches over the edge gets no message.

`repeat` on a face goes along the direction of the first reference (of `edge1`; else of the face's longest straight edge), each copy with its own holes and screws; one that does not fit is refused by its number (`copy 3 does not fit: …`), in the preview as its entry's `blocked`. A pattern's copy lands on a flat face of the same component, or on a profile's side.

## The preview's `on_face`

`on_face` is null on a profile's side, else, in the design's coordinates:

- `measured_from`: `edges`, `middle`, `circle` or `existing`;
- `geometry`: the face; `fields` `{place, center, existing}`: the place as `build_mount` takes it, for a click as where the click put it;
- `frame` (`origin`, `x`, `y`, `z`: the place without its angle), `at` (the middle of the mount holes), `from` (the face's middle or center);
- `edges` `[{geometry, ends}]`, `distances` (mm) and `ways` (the unit directions in which the distances grow; null on existing holes);
- `angle` (radians), also where existing holes give it;
- `matches`: every place over holes that are there, the nearest to the click first: `at`, `angle`, `existing` (to send) and `holes` `[{centre, diameter}]`.

A hole's `existing` is `{diameter, thread, size, imported, depth}` (`depth` null through) for one that is there and used as it is, else null. `thread` names its thread, a coarse one by its size alone (`M5`, but `M8x1`).

```json
{"query": "build_mount_preview", "component": "Bracket",
 "at": {"occurrence": "O2", "geometry": {"body": "F5.b0", "face": "F5:top"},
        "point": [60.5, 40.2, 10], "snap": 4}}
```

The same component measured from another edge, where it is:

```json
{"query": "build_mount_preview", "component": "Bracket",
 "at": {"occurrence": "O2", "geometry": {"body": "F5.b0", "face": "F5:top"}, "point": [60.5, 40.2, 10]},
 "measure_from": {"edge": {"body": "F5.b0", "edge": "E{F5:side1|F5:top}"}}}
```

## Failed features of a placed part's source

A placed library part or linked design can lose a piece: a feature of its source fails in the values the part has, or since the design was changed, while other bodies of the source are still built. What is built is placed, and what failed is a warning, so existing designs open as before. A source with no body left fails the part as before ("its design builds no bodies (…)"), and an update that finds none keeps the saved bodies.

- The feature that holds the placed component's bodies (a derived part, or a link's base feature) has a warning for each failed feature: "<feature> in <source> could not be built: <reason>". The source is named by the library part's designation or name, else by the design file's name without its ending. They are among the feature's `notices` in the `timeline` query and its `warnings` in the `feature` query, and stay while the source fails.
- The answer of the command that brings the failure in names each once, the component before it: in `link_messages` of an insert (also when it places a component the design has again) and of `set_component_parameters`, in `messages` of `update_link`, `update_links` and `set_link_parts`. A change of options names it for each component it reaches (the component's variants, the parts inserted with it), and `set_occurrence_parameters` for the component the occurrence moves to. A parameter edit that a part's options follow has them in `warnings`, as any feature's new warning; a line there is not repeated in `warnings`.
- The `components` query gives the component's `source_failures`: `source`, `feature` (the feature here that warns) and `failures` (each `feature`, `message` and, where it says more, `detail` with the source's names and ids). Left out when nothing failed.
- Counted: failed features in a component the source shows. Left out: one that would only make or change bodies the source hides, and, for a link of chosen parts or one part of a library design of several, one that does not concern them. A suppressed, rolled back or deleted feature did not fail; one that fails because another is suppressed did.
- Two components with the same source and values both warn, though the source is evaluated once. Undo and Redo give the warning back with the geometry.
- A plain link keeps what failed when its design was last read. The design file has it at its top level, `linked_failures`, by the uid of the link's feature, so that a MitCad without it opens the design; opening the design does not read the source for it. A design saved by a MitCad without it has none until its links are next read.

```json
{"cmd": "insert_component", "library": {"id": "mitcad-parts", "component": "star-knob-d25-m5"},
 "parameters": {"D": "15 mm"}}
→ {"component": "C1", …,
   "link_messages": ["Star knob D25 M5: Lobe 1 in Star knob D25 M5 could not be built: the cylinder does not touch any participant body", …]}
```
