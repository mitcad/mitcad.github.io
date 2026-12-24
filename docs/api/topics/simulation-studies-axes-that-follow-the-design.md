# Simulation studies: axes that follow the design

A `pin` support and a `moment`, `bearing` or `rotation` load take `axis_reference`, the geometry their axis is taken from:

```json
{"name": "Spin", "type": "rotation", "speed": 10000,
 "axis": {"origin": [0, 0, 0], "direction": [0, 0, 1]},
 "axis_reference": {"reference": {"body": "F1.b0", "face": "F1:side0"}, "occurrence": "O1"}}
```

- **`reference`** is a round face (its axis), an axis, a straight or a circular edge, in a feature's form. **`occurrence`** is where it was picked when its component is placed more than once; without it the reference is where the study has its body.
- The axis is worked out on the design as it is when the study is keyed, solved, drawn and reported. A rotor that was moved still turns about itself, and its results are out of date. `axis` is still required: it keeps the numbers of the pick and does not count beside a reference.
- Geometry that is gone is a problem of `simulation_check` (`load Spin: its axis: ...`); adding or changing the axis itself is refused then. An item without an axis takes none.
- **An axis that is numbers only** stays where it was typed, as before. The `notes` of `simulation_check` say so of a rotation, and of a pin or a bearing load on cylindrical faces when its axis is that of none of them (more than 0.01 mm off).
