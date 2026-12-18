# Export Face as DXF

: the Make tab's Export Face as DXF writes one body's outline for a laser, waterjet or plasma cutter, without a cut sheet:

```json
{"cmd": "export_face_dxf", "body": "F2.b0", "face": "F2:top",
 "occurrence": "O1", "path": "plate.dxf", "units": "in"}
```

The body is seen square on to its planar face `face` from outside, in the occurrence that places it (`occurrence`, uids or names; wherever it is shown when left out), and its outline is worked out as a [cut sheet](../topics/cut-sheets.md)'s part has it: the silhouette of the projection along the face's normal, outer loops on the layer `CUT_OUTER`, holes on `CUT_INNER`, at 1:1 with the lower left corner of its box at the origin, in `units` (the design's length unit when left out, DXF units). Nothing is added to the design and nothing is an undo step (class file IO). The answer: `path`, `body`, `name` (the body's), `face`, `outer` and `inner` (the loops written), `width` and `height` (the outline's box, mm) and `units` (the unit written). A face the body does not have, or a body that is gone, is refused with the reason (`F7:top is no planar face of Body1`). A cylindrical or conical face is laid flat at its own size instead.

The outline's material probes are segments along the face's normal 1 µm beside each loop. They take each face's box from its surface and its edges' curves, not from a display mesh: the window meshes its bodies for display into their own faces, and a mesh's box ends at its nodes, up to the display deflection inside a circular rim. The probes just inside a ring's outer rim then missed the top and bottom faces, so the window wrote the ring's top without its outer loop (`0 outer and 1 inner loops, 90 x 90 mm`), while `mitcad-cli`, which makes no display meshes, wrote both.
