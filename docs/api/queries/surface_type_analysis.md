# `surface_type_analysis`

Sorts the faces of bodies, or faces given, by the type of their surface: planar, cylindrical, conical, spherical, toroidal, spline or other, a spline face lying on one of the first five counted in it; with each type's face count, area and share per body and in total. Nothing changes.

A query of [Surface type analysis](../topics/surface-type-analysis.md). Asked as `{"query": "surface_type_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (all at the marker but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when empty and no `faces`) |
| `faces` |  |  |  |  |  |
| `deviation` | value | mm |  |  | (mm; the 3MF export's 0.03 when left out) |
| `triangles` |  |  |  |  | (true; false: the numbers only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "surface_type_analysis",
  "triangles": false
}
```

## Result

`bodies`: [{`body`, `name`, `faces`, `area` (mm²), `classes`: [{`class`, `faces`, `spline_faces`, `area`, `share` (0 to 1)}, … all seven in the order above], `triangles`: {class: [[x, y, z, x, y, z, x, y, z], …], one list per class}}], and `faces`, `area` and `classes` of all of them
