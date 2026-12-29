# Profiles out of the sketch plane

The closed flat loops that a 3D sketch's curves make in planes other than its sketch plane, each with the profile of curves ([A 3D sketch's loop in a plane of its own](../topics/feature-definitions.md#a-3d-sketchs-loop-in-a-plane-of-its-own)) that Extrude, Revolve, Sweep and a Loft section take it by. The `profiles` query lists the regions in the sketch plane alone, as before.

| Query | Fields | Result |
|---|---|---|
| `spatial_profiles` | `sketch` (optional: a 3D sketch's uid; another feature is refused, `Sketch1 is not a 3D sketch`); or `profile_curves` (optional: a feature's, whose loops are listed) | `[{"sketch", "sketch_name", "component", "region", "profile_curves", "frame", "area", "hash"}]`, a sketch's together, in timeline order |

```json
{"query": "spatial_profiles", "sketch": "F3"}
{"query": "spatial_profiles", "profile_curves": [{"sketch": "F3", "curves": ["c13", "c14", "c15"]}]}
```

```json
[{"sketch": "F3", "sketch_name": "3DSketch1", "component": "C0", "region": "r{…}",
  "profile_curves": [{"sketch": "F3", "curves": ["c13", "c14", "c15"]}],
  "frame": {"origin": [0, 0, 0], "x_axis": [1, 0, 0], "y_axis": [0, 0.78, 0.62], "normal": [0, -0.62, 0.78]},
  "area": 288.140591, "hash": "…"}]
```

- **`profile_curves`** is what a feature stores, as it is: an `extrude`'s (a solid, or walls round the loop with `thin`), a `revolve`'s or a `sweep`'s `profile_curves`, or a `loft` section's `entries`. Its curves are the outer loop's and the holes'; `portions` are there only where the curves whole bound more than the one area (a chord across a circle).
- **`region`** names the loop among the sketch's profiles, for the `profile` query and the application's picks. It is no region of the sketch: a feature's `profiles` do not take it.
- **`frame`** is the loop's own plane in the sketch's component; `normal` is the way an extrusion goes. `area` is in mm², its holes left out; `hash` changes with the loop's shape and place.
- **What is a loop.** The sketch's own curves, joined where their ends meet or where an end lies on another curve, that close and lie in one plane. A loop inside another is its hole and a profile itself; loops that share a curve are an area each; loops that cross are each whole. An outline that is open, that lies in no one plane, or that needs a construction or a reference curve to close is none, and nothing is guessed for it: curves that only cross on the screen do not meet.
- **With `profile_curves`**: the loops that such a profile takes now, by which a panel shows an edited feature's; empty for anything else (curves of several sketches, chained ones, an area in the sketch plane, curves that make no profile).
