# Exact sides along a path's lines and arcs

A Sweep (perpendicular, without a frame the user picks, twists, tapers, end scales or guides) or a Pipe along a smooth path in no plane that runs straight somewhere (a Blend Curve's straight end) carries its frames along the path, and the geometry kernel approximates every side of such a sweep as a B-spline surface, also where the path is a line or an arc. Each side along a straight or circular piece of the path is then put on the surface the profile edge sweeps there exactly: along a line a cylinder (a circle square to it), a plane (a line) or the edge's extrusion surface; along an arc a torus (a circle centred on the path), a cylinder, cone or plane (a line) or the edge's surface of revolution. Only the sides along spline pieces of the path keep their B-spline surfaces. The body has one side per piece of the path and profile edge, as before, with the same names; later booleans and roundings meet the analytic surfaces. A side whose built surface lies farther than twice the sweep's tolerance (0.2 µm) from the exact one, or whose body does not check valid on it, stays as built; with `MITCAD_SWEEP_TRACE` set a `sweep-trace:` line on standard error says which and why. Along a path in a plane, a helix, and in the other frame modes the kernel builds those sides exact already, or the frame turns the profile along them. Surface Sweep does the same for its sheets (see [Surface Sweep: exact sides along a path's lines and arcs](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md)).

```json
{"type": "sweep", "profiles": [{"sketch": "F6", "region": "r{c2}"}],
 "path": {"feature": "F7"}, "operation": "new_body"}
```

(F7 a Composite Curve of a line, a Blend Curve and a line in no plane: the sides along the lines are cylinders, the Blend Curve's a B-spline.)
