# `simulation_studies`

Lists the design's simulation studies with their bodies, materials, supports, loads, load cases and mesh and solver settings.

A query of [Simulation studies](../topics/simulation-studies.md). Asked as `{"query": "simulation_studies", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "simulation_studies"
}
```

## Result

each study in its file form, with `body_names`; a study this version of MitCad cannot open has only `name`, `identity`, `available` (false) and `why` (in words): it stays in the design as it is, and `delete_simulation_study` alone takes it

## Also described in

- [Simulation: plasticity and tensile strength](../topics/simulation-plasticity-and-tensile-strength.md)
- [Simulation: a component placed repeatedly](../topics/simulation-a-component-placed-repeatedly.md)
- [Simulation: BUILD joints, shells and members](../topics/simulation-build-joints-shells-and-members.md)
- [Simulation: each study's material of a body](../topics/simulation-each-studys-material-of-a-body.md)
- [Simulation: print strength](../topics/simulation-print-strength.md)
- [Simulation: propeller performance](../topics/simulation-propeller-performance.md)
- [Simulation: pump performance](../topics/simulation-pump-performance.md)
- [Simulation: aerodynamics of an aircraft](../topics/simulation-aerodynamics-of-an-aircraft.md)
- [Simulation: fatigue](../topics/simulation-fatigue.md)
- [Simulation: vibration](../topics/simulation-vibration.md)
- [Simulation: drop](../topics/simulation-drop.md)
- [Simulation: whose results they are](../topics/simulation-whose-results-they-are.md)
- [Simulation: wind turbine performance](../topics/simulation-wind-turbine-performance.md)
- [Simulation: fan performance](../topics/simulation-fan-performance.md)
