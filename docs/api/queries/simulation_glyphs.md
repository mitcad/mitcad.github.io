# `simulation_glyphs`

Gives where a simulation study's supports, loads and contacts are drawn on its bodies: their faces' triangles, edges and vertices, the supports' symbols with the surface's outward normal, and the loads' arrows scaled to their values, for showing them in the view. Nothing changes.

A query of [Simulation studies: BUILD joints, sheet metal shells and member diagrams](../topics/simulation-studies-build-joints-sheet-metal-shells-and-member-diagrams.md). Asked as `{"query": "simulation_glyphs", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_glyphs",
  "study": "Bracket"
}
```

## Refusals and errors

- A sliding joint at a member is refused: "joint Rigid2 lets Tube:2 slide on the part it is joined to: a beam is joined rigidly or pinned only".
- A contact that opens and slides stays refused by the study's check; the solver refuses one too ("contact Contact1 opens and slides: a model with beams or shells takes bonded contacts only").
- Each point is carried by its member's or shell's node, so the held directions are combinations of the node's displacement and rotation; a node held two ways by two supports is refused ("supports Pin1 and Slide1 hold one node in different ways").
- Refused in words: a study without beams ("Simulation1 has no beams, so it has no member diagrams") and a section ("a member's diagram has no section: show a displacement or a stress to cut the results").

## In the reference

BUILD joints, sheet metal shells and member diagrams (after [beams, shells and mixed models](../topics/simulation-studies-beams-shells-and-mixed-models.md); the solver's `structure` and `structural_results` modules). What changes from that section:

- **Connections from BUILD's joints.** A study body of a BUILD part placed by a joint (`build_place`'s `joint`) and a study body of the part it is placed on are joined as the joint leaves them free: no motion free (each driven to its value, as BUILD places its parts) is **rigid**, turns only **pinned**, a slide **sliding**. A joint of two members acts on the placed member's end where it meets the other member, else on the other's end where it meets the placed one's side; a joint of a member and a shell or a solid on the member's end nearest that body. The end is then pinned or rigid as its joint says, whatever the member's `pinned`; `pinned` sets the ends at no joint (it applied to both ends before). A sliding joint at a member is refused: "joint Rigid2 lets Tube:2 slide on the part it is joined to: a beam is joined rigidly or pinned only". The joints are part of the results' key, so moving a part or changing its joint makes the results old.
- **Bonded contacts between solid bodies** in a study with beams or shells: the study's bonded contacts (found automatically or added) whose two sides are solid bodies are tied as in a solid study (the mortar tie); one with a beam or shell body on a side is left out (the member's connection joins it). A contact that opens and slides stays refused by the study's check; the solver refuses one too ("contact Contact1 opens and slides: a model with beams or shells takes bonded contacts only").
- **Supports on beams and shells:** besides Fixed and Displacement along the global axes, **Frictionless** (each point of the picked faces held along the face's normal), **Pin** (each point of the picked cylindrical faces held radially, tangentially and along the axis as the pin holds them) and **Displacement along other axes** (by 0 only: "Support1: a beam or shell is moved along other axes than the global ones by 0 only"). Each point is carried by its member's or shell's node, so the held directions are combinations of the node's displacement and rotation; a node held two ways by two supports is refused ("supports Pin1 and Slide1 hold one node in different ways"). Frictionless and Pin take faces, not a beam's edges.
- **Loads on beams and shells:** besides forces, pressures and gravity, **Moment** (about its axis), **Remote** (a force and a moment at a point: the force shared by the nodes, the moment about their middle with the force's moment about it) and **Bearing** (on a beam its force, at its end or along it; on a shell the force spread over the face's nodes facing its direction by the cosine). On a beam an end face loads that end's node, another face every node; on a shell the face's mid-surface nodes (a moment as forces square to their offsets from their middle, the part about a line the nodes lie along as nodal moments). A beam's edge takes a force only ("Load1: an edge of a beam takes a force only; pick a face for this load"). A force, a moment, a remote or a bearing load is a total: all the faces it names, of beams, shells and solid bodies and in every placement, share it by their areas (edges alike). A bearing load on a tube's outer face presses the half that faces the force. Gravity picks no faces ("Gravity1: gravity loads every body; pick no faces for it").
- **Shells of sheet metal bodies:** a sheet metal body modeled as a shell takes the mid-surface from its sheet metal model: its faces are paired only within one panel (the faces in the panel's plane or the plane the thickness off it) or one bend (the cylinders on the bend's axis at its inside radius and that plus the thickness), and the thickness is its Sheet Rules'. `thickness` may be left out (or 0) for such a body; a thickness given must be the Sheet Rules' ("its Sheet Rules make it 1.5 mm thick: leave the shell's thickness out to take it"). A body that is not sheet metal needs a thickness: without one it stays solid, and the results say why ("body Plate stays solid: its mid-surface cannot be found: it is no sheet metal body, so its shell needs a thickness").
- **Member diagrams:** `simulation_field` takes the quantities `axial_force`, `shear_force_1`, `shear_force_2`, `torque` (N) and `bending_moment_1`, `bending_moment_2` (N·mm), along the section's principal axes 1 and 2, and `size` (mm: how far the largest value stands off its member; a tenth of the box around the members' lines when left out). The answer is the usual one, undeformed (`scale` 0): the member bodies' surfaces valued as their member is where they lie along it, and each member's diagram as a band of triangles standing on its line (a shear force along its own axis, a bending moment along the axis it bends the member towards, the axial force and the torque along axis 1), its points valued as their stations; plus `diagrams`, each `name`, `base` and `outline` (the line's and the diagram's points, x, y, z after each other, one per station) and `values`. Refused in words: a study without beams ("Simulation1 has no beams, so it has no member diagrams") and a section ("a member's diagram has no section: show a displacement or a stress to cut the results").
- **Results:** `simulation_results`' `members` add `start`, `end` (the member's line) and `axes` (its section's principal axes 1 and 2); `beams_and_shells` adds `contacts` (the bonded contacts tied) and `joints` (`joint`, `member`, `other`, `connection`: each joint applied). The results file's version 8 stores each member's line, axes and the range of its body's surface points (a file of an older version is not read: the study is solved again).
- **`simulation_studies`** adds `idealised_bodies` to a study with idealisations: each idealisation with the body's `name`, `sheet_metal` (its shell takes the sheet metal model) and `joints` (`joint`, `other` (the other body's name), `connection`), for the Browser's rows.
- **`simulation_glyphs`** adds a glyph of kind `member` per beam (`type` `beam`: its line) and per shell (`type` `shell`: the edges of its mid-surface) in `segments`.

| Extends | Fields | Answer |
|---|---|---|
| `add_simulation_study`, `edit_simulation_study` | a shell idealisation's `thickness` may be left out on a sheet metal body | as before |
| `simulation_field` | `quantity` also `axial_force`, `shear_force_1`, `shear_force_2`, `torque`, `bending_moment_1`, `bending_moment_2`; `size` | also `diagrams` |
| `simulation_results`, `solve_simulation_study` | as before | `members` also `start`, `end`, `axes`; `beams_and_shells` also `contacts`, `joints` |
| `simulation_studies` | as before | also `idealised_bodies` |
| `simulation_glyphs` | as before | also `member` glyphs |

## Also described in

- [Simulation studies: glyphs, probes, sections, whole-body mesh sizes and the mesher's reference](../topics/simulation-studies-glyphs-probes-sections-whole-body-mesh-sizes-and-the-meshers-reference.md)
- [Simulation studies: elastic supports, point masses, liquids and areas](../topics/simulation-studies-elastic-supports-point-masses-liquids-and-areas.md)
