# Export Face as DXF of cylindrical and conical faces

`export_face_dxf` (Export Face as DXF) also takes a face of the body that is not planar: a cylindrical or conical face (stored so, or as a spline within 1e-6 mm of one; also an oblique cone, straight lines from one apex over a circle) is laid flat at its own surface and written at its own size, with no material allowance:

```json
{"cmd": "export_face_dxf", "body": "F1.b0", "face": "F1:side0", "path": "tube.dxf"}
```

- **Planar faces** go as before: the body's outline seen along the face (`face_plane` gives the face a plane). A face the body does not have is refused as before.
- **The development** is the kernel's `face_development`: the chart of `sheet_face_development` (Convert to Sheet Metal's) with the neutral surface on the face itself. A cylinder's face lies flat as `(angle round the axis × radius, length along the axis)`, a cone's as the development about its own apex (its circles arcs about the apex as long as they are, its straight lines lines from the apex). A cone's face that reaches its apex is laid flat too (the apex at the sector's centre); one that meets the apex more than once is refused. Edges along the straight lines and round the axis are lines and arcs from their exact ends; other edges are B-splines through their exact development within 1e-8 mm, written to the file as those B-splines.
- **The seam:** a face that runs all the way round its axis opens at its own seam (where the face's angle round the axis is least; the same place on every export), with no Corner Gap; a hole across the seam is a notch at each end of the outline.
- **Seen from outside the body:** the outline shows the face as seen from the side its outward normal points to (a cylinder's chart turned over for a bore, a cone's for an outer face), turned over again where the occurrence mirrors the body (`developed_face_regions`).
- **The file** is the planar face's: exteriors on `CUT_OUTER`, holes on `CUT_INNER`, 1:1 with the lower left corner of the box at the origin, in `units` (`developed_part_view`). The answer has `"laid_flat": true` (false for a planar face) besides its other fields.
- **Refused before anything is written**, in words: a face curved two ways (its Gaussian curvature times its size squared above 1e-6, by `face_bending`: "The face is curved two ways, as a sphere or a torus is, so it cannot be laid flat without stretching: …"), and a face the development cannot follow ("The face cannot be laid flat: <why>. …"). Each refusal has the face (with its body) as its place and the face's name and the kernel's reason as its detail, so the application's message paints the face on hover.

Convert to Sheet Metal of the same face, then Export Flat Pattern, is the rolled sheet's blank at its neutral surface with its Corner Gap; the face's own size is this command's.
