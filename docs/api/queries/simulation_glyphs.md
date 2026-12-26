# `simulation_glyphs`

Gives where a simulation study's supports, loads and contacts are drawn on its bodies: their faces' triangles, edges and vertices, the supports' symbols with the surface's outward normal, and the loads' arrows scaled to their values, for showing them in the view. Nothing changes.

A query of [Simulation studies: what is drawn over the results](../topics/simulation-studies-what-is-drawn-over-the-results.md). Asked as `{"query": "simulation_glyphs", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_glyphs",
  "study": "Bracket"
}
```

```json
{
  "load": {
    "faces": [
      "F1:top"
    ],
    "force": [
      0,
      0,
      -400
    ],
    "name": "Force1",
    "type": "force"
  },
  "query": "simulation_glyphs",
  "replaces": "Force1",
  "study": "Bracket"
}
```

## Refusals and errors

- Refused: both at once, and a `replaces` the study does not have.
- A grid of more than 600 planes is refused: "the grid size is too small for these bodies: give a larger one".

## In the reference

- **Places of the glyphs** (`simulation_glyphs`): the places on a support's or a load's faces are spread evenly by area, four to twelve on its faces in each body together, a larger face more of them and a small one at least one. A load's arrows each stand for an equal piece of the face, so a rectangle has them in rows; a held face has its symbols at its corners (where its border turns by more than 30 degrees) and at its middle first, then between them. Of more than 16 held faces each has its middle alone, and of more than 48 faces the largest 48 have places.
- **A support or a load that is not in the study yet**: `simulation_glyphs` takes `support` or `load`, one of either in its file form, and draws it as if the study had it, its arrows as long as its value makes them among the study's others. `replaces` names the support or load it stands in for; left out, it is one more. Nothing changes. Refused: both at once, and a `replaces` the study does not have.

```json
{"query": "simulation_glyphs", "study": "Bracket", "replaces": "Force1",
 "load": {"name": "Force1", "faces": ["F1:top"], "type": "force", "force": [0, 0, -400]}}
```

- **Over the results**: `simulation_field` takes three more, each answered only when asked for:

| Field | Takes | Answers |
|---|---|---|
| `mesh_edges` | true: the edges of the solid elements' outside faces | `mesh_edges`, two vertex numbers a line |
| `grid` | a size in mm, above zero: lines where the planes x, y and z = every whole multiple of it cross the undeformed bodies' surfaces | `grid`, two vertex numbers a line |
| `glyphs` | true: the study's supports and loads (of the load case shown), where the drawn shape has their places | `glyphs`, as `simulation_glyphs` gives them |

The lines' own vertices come after the surface's in `points` and `values`, in the same order at every `scale`, so that a view that moves the vertices moves the lines. `min` and `max` stay those of the surface. Behind a `section` the lines are cut with the bodies, and the cut face has none. A result `beside` has its own lines and glyphs. A place more than 2 % of the bodies' box off the mesh (a remote load's point) stays where it is. A grid of more than 600 planes is refused: "the grid size is too small for these bodies: give a larger one". Diagrams of members have no `mesh_edges`, and their `grid` is on the bodies. Flow studies (propeller, pump, airflow, aerodynamics) take none of the three and leave them out. Where a drop study's elements broke, the lines are on the surface that is left.

```json
{"query": "simulation_field", "study": "Bracket", "quantity": "von_mises",
 "mesh_edges": true, "grid": 10, "glyphs": true}
```

## Also described in

- [Simulation studies: glyphs, probes, sections, whole-body mesh sizes and the mesher's reference](../topics/simulation-studies-glyphs-probes-sections-whole-body-mesh-sizes-and-the-meshers-reference.md)
- [Simulation studies: BUILD joints, sheet metal shells and member diagrams](../topics/simulation-studies-build-joints-sheet-metal-shells-and-member-diagrams.md)
- [Simulation studies: elastic supports, point masses, liquids and areas](../topics/simulation-studies-elastic-supports-point-masses-liquids-and-areas.md)
