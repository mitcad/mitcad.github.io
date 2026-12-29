# `filament_change_preview`

Gives the colored bands that the filament changes paint on the printed bodies, as the view draws them while the changes are edited.

A query of [Filament changes at print heights](../topics/filament-changes-at-print-heights.md). Asked as `{"query": "filament_change_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (uids; when left out every shown printed body, a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) only when a plate has it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "filament_change_preview"
}
```

## Result

What Send to Slicer draws over the view while its Filament changes section is open: `bands` (`[{color: "#RRGGBB", triangles: [x, y, z, …]}]`, nine numbers per triangle, design mm: each shown placement cut at its plate's layer boundaries in the colours it prints with, as `print_colors`), `rings` (six numbers per segment: where each change's boundary crosses the placement), `notes` (events left out)
