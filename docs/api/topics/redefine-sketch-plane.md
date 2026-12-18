# Redefine Sketch Plane

(.) `sketch.redefine_plane` moves a sketch to another plane or planar face and places it there: an offset along the plane's normal, a move in the plane, a rotation about the normal and a flip. The sketch's geometry keeps its own 2D coordinates; only its frame moves, and the features built on it (extrudes, revolves, holes, sweeps, …) follow at the recompute. One undo step, `Redefine Plane of Sketch1`.

```json
{"cmd": "sketch.redefine_plane", "sketch": "F1",
 "plane": {"face": "F2:end(r{c1})", "body": "F2.b0"}, "occurrence": "",
 "offset": "5 mm", "x": 10, "y": "Gap * 2", "angle": "30 deg", "flip": false,
 "upright": true}
```

- `plane`: as `sketch.create` takes it (an origin plane, a construction plane `"F5"`, a planar face); left out, the sketch keeps its plane and only its placement changes. `occurrence` and `context` are as in `sketch.create`: a plane of another component is linked (`plane_link`), from the sketch's component.
- A plane made by a feature at or after the sketch in the timeline (a construction plane, a face of a later feature, of a feature built on the sketch itself) is refused with the reason: `Sketch1 cannot lie on a plane or face of Plane1: Plane1 comes after Sketch1 in the timeline, and a sketch's plane must be made before it`. A plane the sketch does not find where it is evaluated (a face that is not planar or is gone) is refused too (`Sketch1 cannot use this plane or face: …`, the evaluation's reason), unless the sketch failed before (it does not solve); so is a plane whose link or feature is not found (`Sketch1 cannot use this plane: …`). The document is then unchanged.
- On another plane the own frame (`frame`) of the old plane is dropped. With `upright` the sketch gets the own frame that shows the design upright on the new plane, as Create Sketch's (see An upright sketch frame), in the same undo step. The same plane again keeps the own frame.
- `offset`, `x`, `y` and `angle` are values (numbers or expressions with units, parameters by name): the sketch keeps them as its own parameters in `placement` (slots `placement.offset`, `placement.x`, `placement.y`, `placement.angle`), so a parameter moves the sketch and a later `sketch.redefine_plane` or the parameters table changes them. A value left out stays; a plain zero (`0`, `"0 mm"`, an expression without parameters that is zero) takes it away with its parameter. `flip` (left out: kept) turns the sketch over.
- The placement acts on the base frame (the plane's frame with the own frame): the origin moves by `x` and `y` along the base's x and y axes and by `offset` along its normal; the axes then turn by `angle` counter-clockwise about the normal; a flip then reverses the y axis, and with it the normal, keeping the x axis. A sketch without placement keeps none in the file; files without one read as before.
- Linked projections and section curves (Project, Intersect) follow their sources from the new plane at the recompute; those that cannot say so in the sketch's `warnings` (and in the result's). Projections that are not linked keep their geometry in the sketch's coordinates.
- The result: `uid`, `name`, `plane`, `plane_link`, `placement` (the parameters by name, null without one), `plane_changed`, `label`, `parameters` (those made), `warnings` (the sketch's) and `frame` (the sketch's frame now, when it evaluated); `failed_features` names the later features the move breaks.
- `origin`: the origin chosen on the plane, or `"plane"`; the placement acts from it. See A sketch's origin on its plane.
- The `sketch` query's `frame` is the placed frame. Reorient Design turns the base frame and keeps the placement.

Classes: the model's.
