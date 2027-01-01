# `add_simulation_study`

Adds a simulation study of bodies of the design: their supports, loads, load cases, material overrides and mesh and solver settings, kept with the design. One undo step that recomputes nothing.

A command of [Simulation studies](../topics/simulation-studies.md). Run as `{"cmd": "add_simulation_study", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `aerodynamics` | object |  |  | no | An aircraft study's aircraft, its flight and its mass; the whole object replaces the study's. A body named here that the study does not have joins it; the study's other bodies (a battery, a motor) count in the mass |
| `airflow` | object |  |  | no | The incoming flow of a study of kind airflow, External Flow in the app; the whole object replaces the study's, each value left out takes its default |
| `auto_contacts` | boolean |  | `true` | no | Whether touching faces are found again when the study's bodies or contact tolerance change |
| `bodies` | array of string |  |  | no | The study's bodies by uid (F1.b0) or name |
| `bolts` | array of object |  |  | no | Bolts preloaded before the loads: the solve's first case is the preload, every load case follows it with the bolts locked; each given list replaces the study's |
| `contact_tolerance` | number | mm | `0.1` | no | The distance (mm) within which faces of different bodies count as touching |
| `contacts` | array of object |  |  | no | Contacts between the bodies; each given list replaces the study's |
| `convergence` | boolean or object |  |  | no | A static study's mesh convergence: true for the defaults, false to turn it off, or its settings |
| `cooling` | object |  |  | no | A cooling study's heat, air, fans and vents; the whole object replaces the study's, each value left out takes its default. The bodies conduct by their materials |
| `drop` | object |  |  | no | A drop test's fall on a hard floor or a hard ball's knock, solved in time; the whole object replaces the study's. It needs a height or a speed, and each body's material its density. A falling study takes no supports, and no drop study uses its loads |
| `eigen` | object |  |  | no | A modal or buckling study's settings; left out: the defaults |
| `fan` | object |  |  | no | A fan study's operating point and what may be set right about the fan found; the whole object replaces the study's. The study needs the rotor and its housing, a blower's lid too |
| `fatigue` | object |  |  | no | A fatigue study's static study, how its loads repeat and what makes the part weaker than the material's smooth specimen; the whole object replaces the study's, each value left out takes its default. A fatigue study has no bodies, supports, loads or mesh of its own |
| `flight` | object |  |  | no | How an aircraft study's test flight starts; the whole object replaces the study's and changing it keeps the results current |
| `idealisations` | array of object |  |  | no | Bodies of a static study modeled as beams (along their long axis, their section the body cut across its middle) or shells (on their mid-surface, of the given thickness) instead of solids; the list given replaces the study's, an empty one makes every body solid again |
| `infill` | boolean or object |  |  | no | A print strength study's infill optimization: the wall loops and the infill in zones that make the part stiffest for its loads at the mass its own print has, or the lightest print that carries them (target lightest). Takes a study of one body without gravity. true: the defaults (or the settings it has); false: off; the whole object replaces the study's |
| `kind` | one of `static`, `modal`, `buckling`, `thermal`, `thermal_stress`, `nonlinear`, `topology`, `print_strength`, `propeller`, `wind_turbine`, `fan`, `airflow`, `pump`, `aerodynamics`, `fatigue`, `vibration`, `drop`, `cooling` |  |  | no | The analysis (default static): linear static, modal, buckling, thermal, thermal stress, nonlinear, topology (Topology Optimization in the app), print strength, a propeller's performance, what a wind turbine's rotor takes from the wind, a fan's pressure over its flow (axial, ducted or a blower, with its housing), airflow: the flow of air, water or another fluid around the bodies (External Flow in the app), a pump impeller's performance, how a fixed-wing aircraft flies (aerodynamics; Aircraft in the app), the fatigue of a static study's bodies under repeated loads, the vibration of the bodies over a range of frequencies (a harmonic response or a random vibration), a drop (Drop Test in the app): the bodies fall on a floor or are struck by a ball, or the temperatures of bodies cooled by still or moving air |
| `load_cases` | array of object |  |  | no | Load cases: loads with factors; none: one case of every load |
| `loads` | array of object |  |  | no | The loads |
| `materials` | array of object |  |  | no | Material overrides: a body by uid or name and a material id of the design |
| `mesh` | object |  |  | no | The mesh's sizes (the analysis mesher) |
| `name` | string |  |  | no | The study's name; left out: its type's next free name, Static1, Modal1, Thermal2 when Thermal1 exists |
| `nonlinear` | object |  |  | no | A nonlinear study's load steps, displacements and plastic bodies; the whole object replaces the study's. A body whose material has a rubber law (properties.rubber) follows it, and contacts that open and slide are paired anew as the bodies move; both need large displacements |
| `over_time` | one of `false` or object |  |  | no | A thermal study's warming up and cooling down over time, or false: steady (the default); the whole object replaces the study's. Each body's material then needs its density and specific heat |
| `print` | object |  |  | no | A print strength study's own print values; each one left out comes from the first body's print settings (the build direction from its print orientation, else +Z); the whole object replaces the study's, {} takes every value from the print settings again |
| `probes` | array of object |  |  | no | Points whose values the results view labels and the report lists; the list given replaces the study's, an empty one clears them; changing them keeps the results current |
| `propeller` | object |  |  | no | A propeller study's operating point and what may be set right about the blades found; the whole object replaces the study's |
| `pump` | object |  |  | no | A pump study's operating point; the whole object replaces the study's |
| `solver` | object |  |  | no | The linear solver |
| `supports` | array of object |  |  | no | The supports |
| `temperatures` | object |  |  | no | A thermal stress study's temperatures: a thermal study's (study) or one for every body (uniform) |
| `thermal` | array of object |  |  | no | A thermal study's conditions |
| `topology` | object |  |  | no | A topology optimization's settings: minimum compliance for a target share of the design space's volume (or a target mass), or the lightest shape that carries the loads (target), with kept regions, obstacles and manufacturing constraints; the whole object replaces the study's |
| `vibration` | object |  |  | no | A vibration study's shaking, frequencies and damping; the whole object replaces the study's, each value left out takes its default. The bodies, materials, supports, bonded contacts, point masses and mesh are the study's own |
| `wind_turbine` | object |  |  | no | A wind turbine study's operating point and what may be set right about the rotor found; the whole object replaces the study's |

## Example

```json
{
  "bodies": [
    "Body1"
  ],
  "cmd": "add_simulation_study",
  "loads": [
    {
      "faces": [
        "F1:side1"
      ],
      "force": [
        0,
        0,
        -100
      ],
      "name": "Tip",
      "type": "force"
    }
  ],
  "mesh": {
    "max_size": 2.5
  },
  "name": "Bracket",
  "supports": [
    {
      "faces": [
        "F1:side3"
      ],
      "name": "Wall",
      "type": "fixed"
    }
  ]
}
```

## Result

name.

`name`; undo step `Add Bracket`

## Also described in

- [Modal and buckling studies](../topics/modal-and-buckling-studies.md)
- [Simulation: contacts between bodies](../topics/simulation-contacts-between-bodies.md)
- [Simulation: mesh convergence, mortar tie](../topics/simulation-mesh-convergence-mortar-tie.md)
- [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md)
- [Simulation: sliding contacts, bolt preload](../topics/simulation-sliding-contacts-bolt-preload.md)
- [Simulation: bolts found on the design](../topics/simulation-bolts-found-on-the-design.md)
- [Topology studies](../topics/topology-studies.md)
- [Simulation: beams, shells and mixed models](../topics/simulation-beams-shells-and-mixed-models.md)
- [Simulation: bodies in their occurrences](../topics/simulation-bodies-in-their-occurrences.md)
- [Simulation: a component placed repeatedly](../topics/simulation-a-component-placed-repeatedly.md)
- [Simulation: glyphs, probes, sections and mesh sizes](../topics/simulation-glyphs-probes-sections-and-mesh-sizes.md)
- [Simulation: BUILD joints, shells and members](../topics/simulation-build-joints-shells-and-members.md)
- [Thermal simulation studies](../topics/thermal-simulation-studies.md)
- [Simulation: print strength](../topics/simulation-print-strength.md)
- [Simulation: an optimized infill](../topics/simulation-an-optimized-infill.md)
- [Simulation: propeller performance](../topics/simulation-propeller-performance.md)
- [Simulation: airflow](../topics/simulation-airflow.md)
- [Simulation: pump performance](../topics/simulation-pump-performance.md)
- [Simulation: aerodynamics of an aircraft](../topics/simulation-aerodynamics-of-an-aircraft.md)
- [Simulation: test flight](../topics/simulation-test-flight.md)
