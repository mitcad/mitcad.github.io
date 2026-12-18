# Points as a sweep's profiles

A `sweep` takes points as profiles beside its profile, so that it ends in a sharp tip at each (MitCad Cloud report "a point is a profile"):

```json
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]},
 "profile_points": [{"sketch": "F1", "point": "p2"}, {"sketch": "F1", "point": "p3"}],
 "operation": "new_body"}
```

| Field | Value |
|---|---|
| `profile_points` | points (a sketch point `{"sketch", "point"}`, a vertex `{"body", "vertex"}`, a construction point `{"datum"}`, the origin or a fixed point `{"point": [x, y, z]}`), each within 0.01 mm of an end of the open path, at most one at each end; left out: none |

The rules, in words when broken:

- A point lies at an end of the path as the sweep runs it (after `flip`), within 0.01 mm: else `a point can only be a profile at an end of the path` (also on a closed path, which has no ends). Two points at one end: `only one point can be a profile at each end of the path`; the same point twice: `a point is selected twice as a profile`; more than two: `a sweep takes at most two points as profiles, one at each end of the path`.
- Beside a profile that is not a point (`profiles`, `profile_curves` or `profile_face`): else `a point can only be a profile beside a profile that is not a point`. The profile has no holes (`a sweep to a point takes a profile without holes`; one area: the geometry refuses several apart, `a sweep to a point takes one profile without holes`). A point at the end of the path where the profile lies leaves nothing to narrow: `a point can only be a profile at the end of the path away from the profile`.
- A solid sweep: not `surface`, `curves` or `fixed_curves` (`a surface sweep takes no points as profiles`); no guide rail or guide surfaces (`a sweep to a point takes no guide rail or guide surfaces`); a taper other than 0 or an end scale other than 1 is refused (`a sweep to a point takes no taper or end scale: the point sizes the profile`).

What it builds: the whole path on a point's side of the profile, that side's fraction of `extent` not used (`fraction` for a point at the end, `fraction2` at the start); the other side as `extent` says. Each side of the profile is swept on its own and the sides are fused into one solid. With a `twist_angle` (the perpendicular orientation, no frame or fixed binormal) the profile's copies along the side are turned and shrunk in proportion to the length run and lofted to the point. A side without a point is swept as the sweep's own. Faces: `side(<segment>)` from the profile's segments; no cap at a tip; the other caps as a sweep's: with the profile inside the swept part `start` ends side one (beyond the profile) and `end` side two, with the profile at an end of the path `start` is at the profile.

The preview's `sweep_path` has `start_tip` and `end_tip` (true, else left out) for the path's ends with a point, so that the Sweep panel hides that side's Distance.

A Loft through a point, a profile and a point along a centre line (the reproduction: the path's start point, the profile, the path's end point, the path as the centre line) builds one solid with a tip at each point; nothing in it changed.
