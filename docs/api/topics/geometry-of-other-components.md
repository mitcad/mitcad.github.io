# Geometry of other components

A sketch belongs to its component and lies in that component's coordinates, but its plane and its projections may be geometry of another component: a planar face, a construction plane or an origin plane, and edges, faces and vertices to project. Such geometry is named with where it was picked: `occurrence`, the occurrence path from the root to its component (`"O1"`, `"O1/O4"`, `""` for the root), and optionally `context`, the path the sketch's own component is seen at (default: the first path to it). The model keeps both as an `OccurrenceLink` (`{"source": "O1", "target": "O2"}`):

- `sketch.create` with `occurrence` stores the plane's link as the sketch's `plane_link`; `sketch.project` with `occurrence` moves the picked geometry into the sketch, and a linked projection keeps the link in its record (`projections[i].link`). Geometry in the sketch's own component needs no link, and none is stored for it.
- Evaluation finds the geometry in its component at the sketch's point of the timeline and moves it by `placement(target)⁻¹ · placement(source)`, the occurrences' placements there. The sketch follows when the geometry changes or either occurrence moves; the cache keys on those placements and on the other component's bodies the evaluation read. A face's frame is the frame of every planar face, taken in the sketch's coordinates; a construction or origin plane keeps its own axes.
- A target that does not lead to the sketch's component any more (a copy, an occurrence deleted) is replaced by the first path to it; a source path that leads nowhere fails the sketch with the reason. The sketch must come after the features that make the geometry, as with any reference.
- Without `occurrence`, another component's body fails the sketch (`body F3.b0 (from Extrude2) belongs to A; …`), a construction plane of another component is refused, and `sketch.project` refuses a body of another component (`… is a body of A, not of B; pick it where an occurrence of A shows it`).

The `sketch` query shows `plane_link`. Other features take geometry of another component the same way: a combine's tools (tools in occurrences or `tool_links`, [combine](../topics/feature-definitions.md#combine)), an extrusion's and a revolution's objects (`object_links`, [extrude](../topics/feature-definitions.md#extrude), [revolve](../topics/feature-definitions.md#revolve)), a sweep's path and guide surfaces (`body_links`, [sweep](../topics/feature-definitions.md#sweep)), a pulley's or gear's shaft (a seat's `link`, [Seats on shafts](../topics/seats-on-shafts.md)), an Isoparametric Curve's face, its picked point moved with it (`links`, the Isoparametric Curve in sketch-3d.md), a [derive](../topics/feature-definitions.md#derive)'s bodies, a [Reference Geometry](../topics/feature-definitions.md#reference_faces-reference_edges)'s sources and a profile reference ([Sketch profiles of another component](../topics/geometry-of-other-components.md#sketch-profiles-of-another-component)).

## Sketch profiles of another component

A feature of one component may take the closed planar regions of a sketch of another component. A profile reference then carries the occurrence link it was picked at, as other references to another component's geometry do:

```json
{"sketch": "F1", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
 "link": {"source": "O2", "target": "O3"}}
```

`source` is the occurrence path the region was picked at (one of the sketch's component), `target` the one the feature's component is seen at; an empty path (the root) is left out, as in other links. The sketch is evaluated in its own component and its frame moved into the feature's coordinates by `T = placement(target)⁻¹ · placement(source)` at the feature's point of the timeline, so the feature follows the sketch's edits and both occurrences' placements. The feature and its bodies stay in the feature's component (the active one for `add_feature`), the sketch in its own. Without `link` a profile is its own component's, and a sketch of another component is refused (`Sketch1 is in Support; a feature of Avant cannot use it`); only a Sweep's or a Loft's region beside a path linked to the same sketch gets the path's link ([Paths along curves of another component](../topics/paths-along-curves-of-another-component.md)). The `feature` query and the design file keep the link as given.

- Where: `profiles` of Extrude, Revolve, Sweep, Patch, Emboss, Helix, Cell Grid, Sheet Face (with its panel slots), Sheet Cut and Perforate's `outline`, a Flex item's `profile`, and a Loft's `profile` section (`{"type": "profile", "sketch": …, "region": …, "link": {…}}`).
- The regions of one sketch are picked at one place: a feature whose profiles of one sketch carry different links is refused (`the profiles of one sketch must be picked at one place of the design`).
- A link whose `source` leads nowhere (the occurrence deleted) fails the feature (`the occurrence the profiles were picked at is no longer in the design`); one that leads to another component than the sketch's fails too (`… no longer shows their sketch`). Another occurrence is never taken in its place.
- A sketch on a curved face gives its profiles to features of its own component only (`a sketch on a curved face gives its profiles to features of its own component only`).
- The design policy counts the link as a reference: the feature's component needs `reference_others`, the sketch's `references_from_others` (a new feature that breaks it is refused, `Extrude1 in Avant cannot reference geometry of Support: …`).
- The feature's other picks in the same sketch (a Revolve's axis on one of its lines) are moved by the same link.

### Profile links through copies, moves, saves and replacements

A profile reference's `link` is kept, or rewritten as the other occurrence links are, by every edit that moves occurrences, features or components, in every feature that takes profiles (the list above). The body stays where the design shows the regions:

- **A copy of a component** (`paste_new`, a copy inserted from the design): a feature of the copy whose sketch is outside the copied component keeps that sketch and the occurrence it was picked at, and is seen from the copy's occurrence; a sketch copied with it (a component holding both copied) is replaced by its copy, seen at the copy's occurrence.
- **An occurrence moved into another component** (`reparent_occurrence`, where it stays in the design): the links through it take its new path, on either side, in every feature that takes profiles.
- **Move Features into a Component** (`move_to_component`, into a new component or an existing one with `destination`): a moved sketch is read through its new occurrence; a moved feature sees the regions from its new component. An Extrude with a distance extent moves into an existing component placed elsewhere and keeps its body where it was.
- **Save Component as Design** (`save_component_as_design`), and a design edited in place: a sketch outside the saved component whose profiles a feature of it takes is copied into the new design as a sketch of the feature's component, right before it, on a fixed frame where the link shows the sketch then (its linked projections as fixed curves, its own dimensions copied); the feature takes the copy, without a link, and the references list it as `{"kind": "profile", "frozen": true, …}` ("Extrude1: its profiles of Support:1, frozen at its current geometry"). A Loft's sections of one sketch picked at two occurrences each take a copy of their own. A sketch on a curved face, a 3D sketch, or one without a result, cannot be copied so: the save is refused, as with other references it cannot carry, and the refusal names the feature, the occurrence and the reason ("Extrude1: its profiles of Support:1, left out: a sketch on a curved face cannot be copied"). What a Sweep or a Loft takes of a sketch its path runs along is copied with it ([Paths along other components' curves](../topics/paths-along-curves-of-another-component.md)). Regions bounded by the face the sketch lies on are not carried by the copy. A sketch inside the saved component keeps its link, by the new design's paths.
- **Replace Component** (`replace_component`): a profile reference picked at a replaced occurrence names the matching sketch of the replacement (by name and type, then by order, as the other picks), with the same link. Without a matching sketch it keeps the old one and fails with `… no longer shows their sketch`.

## Assembly projections and Freeze Projection

While a design is edited in place (Edit in Place), what a command picks of the assembly around it is fixed where it is at that time. A projection of an edge, a face or a vertex of the assembly can instead stay linked to the assembly's **file** (Link to Assembly), so that the design, a file of its own that opens on its own, follows a change of the assembly when it is updated explicitly.

```json
{"cmd": "sketch.project", "sketch": "F4", "source": "F1:import(3)", "body": "F1.b0",
 "occurrence": "O5", "linked": true, "assembly_link": true}
{"cmd": "sketch.freeze_projection", "sketch": "F4", "entities": ["c7"]}
{"query": "assembly_projections", "base": "/designs", "design": "/designs/part.mitcad"}
{"query": "assembly_projection_sources", "requests": […], "check_names": false}
{"cmd": "update_assembly_projections", "assembly": "holder.mitcad",
 "file": "/designs/holder.mitcad", "sources": […], "repair": false}
```

An update goes in three steps: the design's `assembly_projections` query says what each projection needs; the assembly's document answers it with `assembly_projection_sources`; the design takes the answer with `update_assembly_projections`.

| Query | Fields | Answer |
|---|---|---|
| `assembly_projections` | `design` (optional: the design's file, which the assembly must link), `base` (optional: the design's folder; left out, the one it was read from) | (query of the design) `assemblies`, one per assembly file: `assembly` (the recorded path), `file` (where it is followed to, null when it is not there), `problem` (why not, in words: moved or deleted, outside the project), `sketches`, and `requests`, what each projection needs: `sketch`, `index`, the record's places, `direction` (the sketch's normal in the design) and `design` |
| `assembly_projection_sources` | `requests` (the `requests` of `assembly_projections`); `check_names` (default false; a repair: the placements must have the names they had) | (query of the assembly's document) `sources`, for each request in its order: `sketch`, `index`, `curves` in the design's coordinates (`{"line": …}`, `{"conic": …}`, `{"point": …}`, as `Curve3` serializes), `transform`, or `problem` in words: the linked component or its placement gone, the design not linked there any more, the placement, body, face or edge gone, a circular reference (below); with `check_names` also placements of other names |

| Command | Fields | Result |
|---|---|---|
| `update_assembly_projections` | `assembly` (the assembly's path as the projections record it); `file` (the file the assembly's document was read from; with `repair`, the file that takes its place); `sources` (the `sources` of `assembly_projection_sources`); `repair` (default false); `base` (optional: the design's folder; left out, the design file's) | (command of the design) `updated` (sketches), `messages`, `label`, `kept`; one undo step `Update Assembly Projections`, none when nothing moved |
| `sketch.freeze_projection` | `sketch`; `entities` (curves and points of the projections, `c<n>`, `p<n>`) | the sketch edit's report with `frozen`, `linked` and `assembly` (how many of each went); one undo step `Freeze Projection in <sketch>`, which Undo takes back |

- **`begin_edit_in_place`** takes `path`, the holder's file. Without it (an assembly not saved) Link to Assembly is refused.
- **`sketch.project` with `assembly_link`** (implies `linked`): the projections of the assembly around the design that the command made are kept as the sketch's `assembly_projections` instead of being frozen, in the command's undo step; the answer has `assembly_projections` (how many) and a line in `in_place_notices`.
  - A record holds `assembly` (the assembly's file, relative to the design's folder when it is in the design's project, as a link path is recorded; rewritten by Save As as links are), `component` (the linked component in the assembly that stands for the design), `edited` (the placement of it the design was edited in: the first one, the reference from then on), `occurrence`, `body` and `source` (the source's placement, body and face, edge or vertex by the **assembly's** names, found by geometry, below), `outline`, `target` (the design's occurrence path to the sketch's component), `transform` (from the source body into the design, as the last update found it), `names` (the placements' names, which a repair checks) and `entities`.
  - The entities are fixed reference entities: they keep their last geometry at every evaluation; their ids stay through updates, so profiles, constraints and features on them stay. A vertex's entity is a fixed reference point.
  - Refused in words, the projection taken back: outside the mode; a section (Intersect), a chain or anything but a body's edge, face or vertex (`only edges, faces and vertices of the assembly's bodies can be linked to the assembly …`); geometry of another placement of the design itself (a second component linked from the same file) or an assembly the design itself links (`linking this geometry would make a circular reference …`), or geometry made from the design through other designs (below); an assembly not saved, or outside the design's project. The design policy's Reference Others applies as to any linked projection: a Component design must allow it for the reference.
  - Without `assembly_link` a pick of the assembly is fixed.
- **`update_assembly_projections`**: the entities of every projection recorded with `assembly` follow the curves `sources` give, each the fresh curve of its kind most like it (as a linked projection follows its source); a vertex's point moves to where the vertex is. A source with a problem, or curves that find nothing like them, keep their last geometry with a line in `messages` (counted in `kept`). The file must be where `assembly` is followed to. With `repair`, `file` takes the place of a moved or missing assembly: the records take its path, in one undo step `Repair Assembly Projections`, refused as a whole (`the chosen file cannot take the place of the assembly: …`) unless every source is there, under the same names.
- **`sketch.freeze_projection`**: every linked projection and assembly projection that lists one of `entities` does not follow its source from then on; all their entities stay where they are, reference geometry with the Fix constraint (`fixed`), so the sketch's shape and what uses it stay. Refused when none of them follows a source (`nothing to freeze: none of the selected entities follows a source`) or an entity does not exist.
- Convert to Unlinked Sketch Geometry and Delete leave the entities they take out of their assembly projections, as out of linked projections.
- The `sketch` query lists a sketch's `assembly_projections`.

### The assembly's names, found by geometry

The body shown around the design is a moved copy of the assembly's, read again with names of its own. The picked face, edge or vertex is recorded by the name of the assembly's item with the same kind of surface or curve, the same area or length, and the same curves (a face's boundary, an edge's curve, a vertex's point) moved into the design within 0.000001 mm; a vertex by the faces that meet there, each found so, its point checked. The item the kernel lists in the same place is taken only among several alike; geometry the assembly has nowhere is refused (`the picked geometry has no lasting name in the assembly …`).

### Circular references through other designs

They are refused at Link to Assembly (`linking this geometry would make a circular reference: it is made from this design through another design of the assembly …`) and not given by `assembly_projection_sources` (`problem`: `the projected geometry is made from this design through another design of the assembly: a circular reference cannot be updated`):

- a placement of the design inside a design the assembly links with its components (that design's file read for which of its components the body is);
- a design linked as one set of bodies that links the design;
- a design whose own assembly projections have, in the same sense, a source made from the design (A projects from B, whose geometry follows a projection of A).

An assembly's own bodies are not taken as made from the designs it links, so a design projecting the assembly's own geometry is no cycle. The designs met are read from their files without their B-rep data, each once per check.
