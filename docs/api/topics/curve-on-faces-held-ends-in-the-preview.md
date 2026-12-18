# Curve on Face's held ends in the preview

A preview (`add_feature` or `edit_feature`) of a `curve_on_face` with a held end reports where its curve starts or ends there, at what holds it, under `curve_on_face`, in the feature's component's coordinates (as the preview's `curve`):

```json
{"curve_on_face": {"start": [12.0, 8.0, 20.0]}}
```

`start` is given when `start` is held (Coincident, Tangent or Curvature), `end` when `end` is; a free end is left out, and a curve with both ends free, or a preview that failed, reports no `curve_on_face`.
