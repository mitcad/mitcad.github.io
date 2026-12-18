# Reference Geometry curves kept through Detach

The rest of [Reference Geometry: curves picked, a lone body's STEP part](../topics/reference-geometry-curves-picked-a-lone-bodys-step-part.md): a detached `reference_faces` keeps its curves' own names beside its faces' names, so a sweep or pipe path, a loft rail, a projection or an Intersect on a curve of the body still finds it after `detach_reference`, while the sources change or are deleted, through undo and redo, and after saving and reopening.

```json
"detached": {"brep": {...}, "faces": [],
             "curves": ["F2:inst1(F2:curve(E{F1:bottom|F1:side0}))"]}
```

- **`curves`**: the own name of each free curve of the body (the `<curve>` of its edge name `E{<curve>|<curve>}`) in the kernel's order of its free curves, the order its B-rep data keeps; `null` for a curve without one. Left out when no curve has a name (a body without curves), and in files written before: their detached curves come back without names, as they did (link the reference again, or pick the curve again).
- Names that are not one per free curve, or a name given twice, are refused in words; the reference then fails with "the kept shape of this detached reference does not match its curve names".
- `link_reference` drops the kept shape as before; the linked curves are named as they were.
