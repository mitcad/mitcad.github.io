# `wing_structure_comparison`

Compares two wing structures, such as one of balsa and one of plywood in the same wing: whether they are made to the same outer shape, each one's parts, ribs, length of spars, volume, mass, center of gravity and inertia, and what changes from the first to the second.

A query of [Linked wings](../topics/linked-wings.md). Asked as `{"query": "wing_structure_comparison", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "wing_structure_comparison",
  "structures": [
    "Wing Structure1",
    "F7"
  ]
}
```

## Refusals and errors

- A feature that is no wing is refused (`Wing: what it is linked to is no wing`).

## In the reference

A surface of an `aerodynamics` study can take its shape from a **Wing** or a **Wing Structure** of the design instead of having it read off its bodies: the study then flies the wing as it is evaluated, whatever it is made of.

```json
{"cmd": "edit_simulation_study", "name": "Aircraft1", "aerodynamics": {
  "surfaces": [{"name": "Wing", "role": "wing", "mirror": true, "wing": "Wing Structure1"},
               {"name": "Tailplane", "role": "tailplane", "bodies": ["Tail"]}],
  "controls": [{"name": "Elevator", "kind": "elevator", "surface": "Tailplane", "from": 0, "to": 1, "hinge": 0.7}]}}
```

`wing` is the uid or the name of the feature, or `{"feature", "occurrence", "controls"}`: `occurrence` is the path to the placement of its component (the first one when left out), `controls` false leaves out the control surfaces of the Wing Structure. The study keeps it in that second form. A feature that is no wing is refused (`Wing: what it is linked to is no wing`). A surface without `wing` is read off its bodies as before; so is every imported or directly modelled wing.

**The shape.** The stations are the wing's own: the root, every section with its chord, its place by sweep and dihedral, its twist and its airfoil, and places between them where a chord distribution bends the edges. An open rib structure has the outer shape of the wing it is made in. `forward` and `up` are the wing's when the study does not give them. `stations`, `section` and `section_source` of the surface go on top as for any other.

**The control surfaces.** Those of a Wing Structure are the aircraft's, by their names, with their ends along the span and their hinge axis: an `aileron` on a wing or a tailplane; a `flap` on a wing, which on a tailplane is the `elevator`; on a fin every one is a `rudder`. One of the study's `controls` with the same `surface` and `name` takes the place of the wing's value by value: the `from`, `to` and `hinge` it leaves out stay the wing's. One of another name is added and needs all three.

**What is approximated** is told in the surface's `notes`:

- a wingtip counts by its outline seen from above, with the last section's airfoil; one that reaches less than 2 % of the half span past the last section is left out;
- a wingtip that rises out of the wing's surface by more than half its reach, a winglet, is left out: what it does to lift, drag and stability is not counted;
- a hinge that follows no one share of the chord counts at the middle of its two ends, and a control surface's neutral angle is not counted.

A wing that begins beside the plane of symmetry goes on to it with its root's section.

**The mass.** The bodies that are the wing now join the study: the parts of the Wing Structure, and the Wing's own body only where the design keeps it as a physical one (`source_use`). Each counts once with its own material. The wing a structure is made in, the outlines and the stock that parts are cut from, and the other half of a wing with both halves in the design are not counted beside them. With one half in the design `mirror` counts it a second time as its mirror image; without it the notes say that the other half flies and weighs nothing. With both halves `mirror` changes nothing. `mass`, `center_of_gravity` and `added_masses` of the study go before what is counted, as always. A structure that changes, one with more ribs too, needs no edit of the study.

`simulation_surfaces` gives each surface's `linked`: null, or `feature`, `name` and `type`, `occurrence`, `controls`, and `bodies`, those that weigh as this surface now.

**What follows a change.** The results are `current: false` after a change of the wing, its structure and control surfaces, a part's material or the placement, and current again when it is undone. `simulation_surfaces`, `simulation_flight` and `simulation_flight_modes` always have the wing as it is; solving again brings the results after it. A link to a wing that is deleted stays in the study, and `simulation_check` names it (`Wing: the wing it is linked to is gone`); a suppressed or failed one is told too. A surface that has a Wing Structure's parts as its `bodies` cannot be read off them: the message says to link it.

**Two structures of one wing.** `wing_structure_comparison` puts two Wing Structures side by side:

```json
{"query": "wing_structure_comparison", "structures": ["Wing Structure1", "F7"]}
→ {"same_shape": true,
   "structures": [{"uid": "F2", "name": "Wing Structure1", "wing": "Wing1", "parts": 10, "rib_count": 8,
                   "spar_length": 1402.5, "volume": 143000, "mass": 0.062,
                   "center_of_gravity": [12.1, 9.8, 310.4], "inertia": [[…], …], "notes": []}, …],
   "change": {"parts": 0, "rib_count": 0, "spar_length": 0, "volume": 48000, "mass": 0.0077,
              "center_of_gravity": [1.2, 0.1, -9.7]},
   "notes": ["Both are made to the same outer shape: in the air they are the same wing, and only their mass and balance differ."]}
```

`same_shape` compares the evaluated wings without the names of their sections; `change` is the second less the first. Lengths are in mm, volumes in mm³, masses in kg, `inertia` in kg·mm² about the center of gravity along the design's axes; of the bodies the structures have, each once. `notes` of a structure name the parts without a material, which count as steel. To compare how the aircraft flies with each, link the study to one, solve it and keep the result (`keep_simulation_result`), link it to the other and solve again: `simulation_comparison` has both.

A wing's values as parameters for formulas are [Measured Parameters](../topics/feature-definitions.md#measured_parameter).

## Also described in

- [Wing Structure: ribs and spars › Bodies, components and materials › A structure in studies and formulas](../topics/wing-structure-ribs-and-spars.md#a-structure-in-studies-and-formulas)
