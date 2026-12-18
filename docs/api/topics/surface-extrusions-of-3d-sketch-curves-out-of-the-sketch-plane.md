# Surface extrusions of 3D sketch curves out of the sketch plane

A surface extrusion along a `direction` of its own takes a 3D sketch's curves that leave its sketch plane: each is extruded straight along the direction where it lies, a wall without caps (the prism of the curve); the sketch plane plays no part, so the direction may also lie in it.

```json
{"cmd": "add_feature", "def": {"type": "extrude", "surface": true,
  "curves": {"sketch": "F1", "curves": ["c7"]}, "direction": [0, 0, 1],
  "extent": {"type": "distance", "distance": 3}, "operation": "new_body"}}
```

The distances run along the direction (`flip` and a second side as for other surface extrusions of curves; no taper, no end at an object). When one or more of the listed curves leave the sketch plane, all of them are taken in space, and `"chain": true` adds the curves joined to them at the 3D sketch's joints (construction curves left out). Curves all in the sketch plane are taken in the planar form as before ("Curves of 3D sketches that grow walls and surfaces"). Without a `direction` a curve out of the sketch plane still fails the feature, naming the sketch (`3DSketch1's c7 does not lie in its sketch plane: …`), as do the other features that grow from curves in their sketch's plane.

The FreeCAD import uses it for a Part extrusion of a spline in no plane: a 3D sketch holding the spline through control points fixed at its poles (the stored curve exactly) and this extrusion along FreeCAD's direction.
