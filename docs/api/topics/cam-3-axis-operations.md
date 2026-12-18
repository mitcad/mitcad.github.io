# CAM: 3-axis operations

Three operation kinds of a setup that machine the bodies' surfaces from their triangle meshes (each body meshed within 0.005 mm, `CAM_SURFACE_DEVIATION`, in the setup's work coordinates), added and edited with `cam_operation_add` and `cam_operation_edit` like the others (the design in docs/cam.md, "3-axis machining").

- **Inputs:** `{"kind": "body", "body", "occurrence"}` for each body machined (the setup's bodies when none is given), and faces or sketch profiles (`face`, `region`) as the **boundary**, the area the tool's center stays in (the stock's outline when none: for roughing and raster finishing; waterline finishing runs round everything). Edges, curves and points are refused for them, and bodies for the other kinds.
- **Boundary faces of any shape**: planar faces level with the work plane give their outlines, as for the 2D operations. A face seen edge-on (a vertical wall) adds nothing; when nothing else bounds the operation, it is refused: "The faces picked as the Boundary cover no area seen from above (walls seen edge-on): pick faces that face up or down, or a sketch profile." Sketch profiles stay regions of their own. The 2D operations keep their face rules.
- **Defaults:** the top is the stock's top, the bottom the stock's bottom; stepover and stock to leave as for the others.
- **Out of date:** the fingerprint covers the bodies they read, the setup's bodies (their versions and placements) when they pick none.

| Kind (`kind`) | Fields | What it does |
|---|---|---|
| `{"type": "roughing_3d", "adaptive"}` | `depths` (`step_down`: the smaller of the flutes and the diameter), `stepover` (40 % of the diameter), `stock_to_leave`, `direction`, `entry`; `adaptive` true: each level by adaptive clearing | Levels from the top down, at most the step down apart, and at each floor of the bodies raised by the stock to leave; each level a pocket of where the tool's cylinder (grown by the stock to leave) may go, inside the boundary. A flat or bull nose end mill |
| `{"type": "raster_finish", "angle", "slope"}` | `angle` (degrees from the work X; 0), `slope` (cut only where the surface is at most this steep, degrees from the horizontal; every slope), `stepover` (a tenth of the diameter), `stock_to_leave`, `depths.bottom` (the lowest the tool goes where nothing is under it) | Parallel passes back and forth over the boundary, the tool dropped onto the surfaces (exact for flat, ball and bull nose end mills), within 0.01 mm between its points |
| `{"type": "waterline_finish", "slope"}` | `slope` (cut only where the surface is at least this steep; every slope), `depths` (`step_down`: a tenth of the diameter), `stock_to_leave`, `direction` | At each level the loops where the tool just touches the surfaces, climb milling round the bodies by default; only their stretches inside a boundary |

Refused in words: a drill or V-bit (raster and waterline: "The operation needs a flat, ball or bull nose end mill."), a ball for roughing, a slope outside 0 to 90 degrees, a retract height the bodies reach up to, ramp and helix entries on the finishing kinds, nothing to cut ("The raster finishing has nothing to cut within its boundary.").
