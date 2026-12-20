# `print_overhangs`

Finds the faces of bodies that overhang more than an angle in a print direction, with their areas and triangles.

A query of [Print analysis](../topics/print-analysis.md). Asked as `{"query": "print_overhangs", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `down` |  |  |  |  | ([x, y, z], any length) or `bed_face` (a face reference; not both; neither: the one analysed body's print orientation when it is a direction, in design coordinates, else [0, 0,… |
| `angle` |  |  |  |  | (45) |
| `deviation` | value | mm |  |  | (mm; the 3MF export's 0.03 when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "down": [
    0,
    0,
    -1
  ],
  "query": "print_overhangs"
}
```

## Result

`down` (unit), `angle`, `bodies`: [{`body`, `name`, `area` (mm²), `overhang_area` (mm²), `share` (0 to 1), `triangles`: [[x, y, z, x, y, z, x, y, z], …]}], `overhang_area`, `area` and `share` of all of them

## In the reference

- **Cancellation:** run inside a model job (the job's `RecomputeMonitor`, Progress and cancellation), `print_overhangs` and `print_thickness` check the job between bodies and the rays check it every 256 triangles; a canceled one is rejected with `the computation was canceled` and keeps nothing. Without a job (`mitcad-cli`) they run to the end.

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Print analysis](../topics/print-analysis.md)
- [A body's print orientation](../topics/a-bodys-print-orientation.md)
