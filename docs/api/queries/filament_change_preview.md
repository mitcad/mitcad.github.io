# `filament_change_preview`

Gives the colored bands that the filament changes paint on the printed bodies, as the view draws them while the changes are edited.

A query of [Filament changes at print heights › Filament changes at planes and faces](../topics/filament-changes-at-print-heights.md#filament-changes-at-planes-and-faces). Asked as `{"query": "filament_change_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (uids; every shown printed body when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

What Send to Slicer draws over the view while its Filament changes section is open: `bands` (`[{color: "#RRGGBB", triangles: [x, y, z, …]}]`, nine numbers per triangle, design mm: each shown placement cut at its plate's layer boundaries in the colours it prints with, as `print_colors`), `rings` (six numbers per segment: where each change's boundary crosses the placement), `notes` (events left out)
