# `simulation_check`

Tells whether a simulation study can be solved, and what keeps it from being solved in words: a body that is gone, a material without the values the analysis needs, a face no body has, no supports or no loads.

A query of [Simulation studies](../topics/simulation-studies.md). Asked as `{"query": "simulation_check", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "simulation_check",
  "study": "Bracket"
}
```

## Result

`study`, `ready`, `problems` (in words), `notes` (in words, not problems)

## In the reference

A study is definition state, not a timeline feature: saved in the design file (`simulation`, `{"studies": [...]}`, left out when there are none), changed by undoable commands that recompute nothing. Its supports and loads name faces, edges and vertices by their topological names, so they follow the model; a name none of its bodies has any more stays and is reported by `simulation_check`. Values are in millimetres, newtons, megapascals and mm/s². Results are never saved in the design: they are kept in the session and, when the solve names one, in a results folder (a project's `.mitcad/cache/simulation`), each file named by the key of its inputs (a fingerprint of the study, the bodies' shape versions, the materials' values and the sources of the analysis mesher and the solver the build was made of): a changed input or a changed mesher or solver gives another key, so results of other inputs are out of date (`current: false`) and never shown as current. What is not solved is not in the key: the study's name, its probes, contacts and bolts that are `suppressed`, whether the others are `automatic`, and the name of a thermal or propeller study that it takes temperatures or loads from (that study's own key counts). So a renamed study finds its results in the folder, and `solve_simulation_study` of a copy takes them (`from_cache: true`). Results that an earlier version of MitCad kept with another mesher, solver or form of the key are not looked for: such a study is out of date once and is solved again.

- **Check** (`simulation_check`): a body that is gone, a material without a value the analysis needs (`body Body1: Young's modulus not given for Steel`; the density when the study has gravity), a face, edge or vertex none of the study's bodies has (`support Wall: face F9:top is on none of the study's bodies`), a study without supports or loads. A study is solved only when its check finds nothing.

## Also described in

- [Topology studies: directions, milling, the safety factor and occurrences](../topics/topology-studies-directions-milling-the-safety-factor-and-occurrences.md)
- [Simulation studies: copies, contours, iso-surfaces, views side by side and coordinate systems](../topics/simulation-studies-copies-contours-iso-surfaces-views-side-by-side-and-coordinate-systems.md)
- [Simulation studies: the report's chosen views and a re-solve](../topics/simulation-studies-the-reports-chosen-views-and-a-re-solve.md)
- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Simulation studies: contacts between bodies](../topics/simulation-studies-contacts-between-bodies.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation studies: contacts that open and slide, bolt preload](../topics/simulation-studies-contacts-that-open-and-slide-bolt-preload.md)
- [Simulation studies: plasticity from the material, tensile strength, plastic bodies](../topics/simulation-studies-plasticity-from-the-material-tensile-strength-plastic-bodies.md)
- [Topology studies](../topics/topology-studies.md)
- [Simulation studies: a component placed more than once](../topics/simulation-studies-a-component-placed-more-than-once.md)
- [Simulation studies](../topics/simulation-studies.md)
- [Thermal simulation studies](../topics/thermal-simulation-studies.md)
- [Simulation studies: propeller performance](../topics/simulation-studies-propeller-performance.md)
- [Simulation studies: aerodynamics of an aircraft](../topics/simulation-studies-aerodynamics-of-an-aircraft.md)
- [Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve](../topics/simulation-studies-load-cases-forces-by-geometry-reactions-and-the-mesh-before-the-solve.md)
- [Simulation studies: elastic supports, point masses, liquids and areas](../topics/simulation-studies-elastic-supports-point-masses-liquids-and-areas.md)
- [Simulation studies: fatigue](../topics/simulation-studies-fatigue.md)
- [Simulation studies: wood](../topics/simulation-studies-wood.md)
- [Simulation studies: axes that follow the design](../topics/simulation-studies-axes-that-follow-the-design.md)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
