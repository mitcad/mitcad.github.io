# Silhouette Curve from a draft analysis

`draft_silhouette` tells which [`silhouette_curve`](../topics/editing-curves-in-a-3d-sketch.md#silhouette_curve) the bodies and the pull of a [draft analysis](../topics/draft-analysis.md) start. The analysis colors triangles; the curve is computed on the exact faces, so the analysis' `angle` and `refinement` have no part in it. The query changes nothing and reads no mesh.

| Query | Fields | Result |
|---|---|---|
| `draft_silhouette` | `bodies` (at least one), `pull`, `occurrence`, `flip`, as a draft analysis has them | `left_out`: the bodies that are no solids, such as mesh bodies, and either `component` and `definition`, or `reason` |

```json
{"query": "draft_silhouette", "bodies": ["F2.b0", "F4.b0"], "flip": true}
{"component": "C0", "left_out": ["F4.b0"],
 "definition": {"type": "silhouette_curve", "bodies": ["F2.b0"], "direction": "z", "flip": true}}
```

- **`definition`** is a feature of `component`, the bodies' own: activate it before `add_feature`. It has no `angle`, so it is the silhouette; an `angle` in it is measured along the pull, as the analysis measures it.
- **The direction is the analysis' pull**, brought from design coordinates into the component through the occurrence that the analysis reads the bodies at. `flip` is worked out from the two directions, not copied: a planar face pulls along its outward normal in the analysis and points into its material in the curve.
- **What names it:** the pull's own reference when that is geometry of the component, and the curve then follows it; else the component's origin axis along the pull (`"z"` for a body of the root and no `pull`), which does not follow a pull reference in another component or a later turn of the occurrence. A fixed vector is never written.
- **`reason`**, when no curve starts: `no_solid` (no analyzed body is a solid), `several_components` (the solids are in more than one component), `no_direction` (the pull is not along the component's own reference or one of its origin axes, within 1e-9: a component turned by 30 degrees and a pull along the design's Z).
- A body or a pull reference that is gone answers `{"error": ...}`, as `draft_analysis` does.

In the application: *Open Silhouette Curve after OK* in the panel of Draft Analysis (app/command-notes/draft-silhouette.md).
