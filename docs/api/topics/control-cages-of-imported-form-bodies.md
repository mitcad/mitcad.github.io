# Control cages of imported Form bodies

A body of a base feature may carry `cage`, the control cage its faces were made from (an `.f3d` file's Form body; the `.f3d` import sets it, *Form bodies and their control cages*):

```json
{"name": "Body1", "brep": {…},
 "cage": {"source": "TSpline.<uuid>.tsm", "degree": 3,
          "vertices": [{"position": [0, 0, 0], "tag": "dart"},
                       {"position": [20, 0, 0], "weight": 0.5}, …],
          "faces": [[1, 2, 0], …],
          "edges": [{"vertices": [0, 1], "knot": 2, "crease": true, "boundary": true}, …],
          "grips": [{"vertex": 2, "position": [1, 2, 3]}],
          "settings": {"end-conditions": "SUBD_CREASES"},
          "tolerance": 0.01, "geometric_tolerance": 0.001,
          "native": ["105sym 0", …]}}
```

Lengths are mm in the body's component. `vertices` are the control vertices with their own control points (`weight` when not 1; `tag` `dart`, `crease` or `corner` by the creased edges at them, absent when smooth); `faces` their rings (indices into `vertices`); `edges` with the knot interval (when not 1), `crease` and `boundary`; `grips` the secondary control points of vertices; `settings`, the tolerances and `native` (the source's other records, as written) what the source declares. The cage is saved and read with the design and does not take part in the body's evaluation (the body is its B-rep data; the cage is not in the definition's fingerprint); where it maps onto a Form's cage it opens as an editable Form ([Forms from imported cages](../topics/forms-from-imported-cages.md)). A cage whose indices name no vertex, whose numbers are not finite or whose knot intervals are not positive fails the feature's check.
