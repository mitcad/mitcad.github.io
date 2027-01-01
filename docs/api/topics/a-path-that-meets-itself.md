# A path that meets itself

A Sweep's or Pipe's `path` and a Loft's `rails` and `centerline` are refused in words before the geometry kernel runs when the path crosses or touches itself, and a solid Sweep or a Pipe when the part of the path it covers passes closer to itself than the profile is wide around the path (the Sweep's `profile_width`, under the same conditions as for a 3D Equation Curve) or than the Pipe's section is wide. This holds for every path: a 3D sketch's curves, a planar sketch's curves and a chain of edges as well as a 3D Equation Curve. Its pieces are checked against each other away from their joints, and each piece against itself; a 3D Equation Curve's piece against itself keeps its own check, wording and tolerance, and a helix's turns keep the Pipe's turns check. Two parts of the path meet when they come within 0.01 mm of each other (a 3D Equation Curve's tolerance where it is larger) and lie further apart than that along the path both ways round a closed one; a near pass counts only where the path between the two parts leaves the ball of the width about their middle, so a bend, however tight, is no near pass.

The messages (the place painted on hover, no names or coordinates in the text; the detail names the path pieces and the points):

- `the path crosses or touches itself, so the sweep along it would cross itself there; change the path so that it does not` (Pipe: `the pipe along it`; a rail: `a rail crosses or touches itself, so the loft through it would cross itself there; change the rail so that it does not`; a center line: `the center line …; change the center line so that it does not`);
- `the path comes within 10 mm of itself, closer than the profile's 12 mm width around the path, so the sweep would pass through itself there; keep the parts of the path further apart or make the profile narrower around the path`, and for a Pipe `… closer than the pipe's section of 12 mm is wide, so the pipe would pass through itself there; make Section Size smaller than 10 mm or keep the parts of the path further apart` (the two nearest points are the places);
- for a chained path (`"chain": true`) whose Chain Selection added curves to the picked ones, the advice is `Chain Selection also took the curves joined to the picked ones; turn it off to sweep along the picked curves alone` (Pipe: `to run the pipe along the picked curves alone`, Loft: `to follow the picked curves alone`). A fit-point spline drawn through the corners of lines that run between its ends is such a case: Chain Selection joins the lines to it into a closed loop that touches itself at the corners.

```json
{"type": "sweep", "profiles": [{"sketch": "F3", "region": "r{c2}"}],
 "path": {"spatial_sketch": "F1", "curves": ["c12"], "chain": true}, "operation": "new_body"}
```
