# Plane Lying Along Path and Plane Normal to Line

Two `construction_plane` definitions of MitCad's own, and sketch paths along any curve:

- **Plane Lying Along Path**: `{"type": "lying_along_path", "path": <path>, "distance": <fraction>}` (with `"physical": true` the distance is a length in mm), the slots as `along_path`'s. The plane goes through the path's point there, its `x_axis` the path's tangent, and stands square to the plane the path turns in, facing out of the way the path turns in all: the path's directions are read at 16 even steps along it (a step that turns a right angle or more is halved), the turns between neighbouring ones, each counted the same way round as the widest, give the path's plane, and their sum which way it turns (on a loop out of the loop; an open path that turns as much each way faces out of its first bend). On a path of a body's edges, a face beside the edge at the point whose outward normal lies within 60 degrees of that normal decides the side instead: the plane faces out of the material, on a hole's rim too. It is worked out again on every recompute, so it follows the path. A straight path is refused ("a straight path turns in no plane for the plane to lie in"), and so is a point where the path runs square to its plane. The path is any path `along_path` takes.
- **Plane Normal to Line**: `{"type": "normal_to_line", "line": <line>, "point": <point>}`: through the point, its normal along the line's direction, with the default x axis. The line is an axis reference: a construction or origin axis, a straight edge or sketch line, a circular edge or a face of revolution (its axis), a fixed axis.
- **Sketch paths along any curve**: a path of a sketch's curve or curves (`{"sketch", "curve"}`, `{"sketch", "curves"}`) may hold ellipses, elliptical arcs and splines (control-point and fit-point ones), measured along them as a 3D sketch's path is; lines, arcs and circles alone are measured exactly as before. Plane and Point Along Path, Normal at Point and Plane Lying Along Path take them.

```json
{"type": "construction_plane", "definition": {"type": "lying_along_path",
 "path": {"body": "F2.b0", "edges": ["E{F2:end(r{c1})|F2:side(c1)}"]},
 "distance": 0.25}}
{"type": "construction_plane", "definition": {"type": "normal_to_line",
 "line": "F4", "point": {"point": [3, 4, 6]}}}
```

The `.solidcraft` import maps SolidCraft's plane lying along its path and its plane square to a construction axis, a round face's or a round edge's axis (formats 80 and 64) onto them; the Construct menu has no tool for them yet.
