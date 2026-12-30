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

- [Topology studies: directions, milling and safety](../topics/topology-studies-directions-milling-and-safety.md)
- [Simulation: copies, contours and views side by side](../topics/simulation-copies-contours-and-views-side-by-side.md)
- [Simulation: report views and a re-solve](../topics/simulation-report-views-and-a-re-solve.md)
- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Simulation: contacts between bodies](../topics/simulation-contacts-between-bodies.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation: sliding contacts, bolt preload](../topics/simulation-sliding-contacts-bolt-preload.md)
- [Simulation: plasticity and tensile strength](../topics/simulation-plasticity-and-tensile-strength.md)
- [Topology studies](../topics/topology-studies.md)
- [Simulation: a component placed repeatedly](../topics/simulation-a-component-placed-repeatedly.md)
- [Simulation studies](../topics/simulation-studies.md)
- [Thermal simulation studies](../topics/thermal-simulation-studies.md)
- [Simulation: propeller performance](../topics/simulation-propeller-performance.md)
- [Simulation: aerodynamics of an aircraft](../topics/simulation-aerodynamics-of-an-aircraft.md)
- [Simulation: load cases, forces and reactions](../topics/simulation-load-cases-forces-and-reactions.md)
- [Simulation: supports, point masses and liquids](../topics/simulation-supports-point-masses-and-liquids.md)
- [Simulation: fatigue](../topics/simulation-fatigue.md)
- [Simulation: wood](../topics/simulation-wood.md)
- [Simulation: axes that follow the design](../topics/simulation-axes-that-follow-the-design.md)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
