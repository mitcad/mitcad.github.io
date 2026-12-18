# `drawing_shading_check`

Checks that the shaded views of a drawing sheet show the nearest face at each point: for each shaded view, its triangles, the polygons it paints and the sample points where a face behind another one shows.

A query of [Shaded drawing views › The nearest face in front](../topics/shaded-drawing-views.md#the-nearest-face-in-front). Asked as `{"query": "drawing_shading_check", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  | (0) |
| `view` |  |  |  |  | (every shaded view of the sheet when left out) |
| `samples` |  |  |  |  | (1 to 4000, 400: sample points along the longer side of each view's faces) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "drawing": "Drawing1",
  "query": "drawing_shading_check",
  "samples": 400,
  "view": 5
}
```

## Result

`views` (each `view`, `triangles`, `polygons`, `samples`, `hidden_shown`, `unpainted`, `worst`), `errors` (by view: why a view chosen could not be drawn)

## In the reference

`drawing_shading_check` tells whether a sheet's shaded views show the nearest face, for tests and for a report on a view that looks wrong. Each shaded view is drawn as the sheet draws it and its triangles are sampled on that grid: at each point inside a triangle, whether the polygon painted last there is of the nearest triangle. Points on a triangle's edge are left out.

```json
{"query": "drawing_shading_check", "drawing": "Drawing1", "view": 5, "samples": 400}
```

## Also described in

- [Shaded drawing views › The nearest face in front](../topics/shaded-drawing-views.md#the-nearest-face-in-front)
