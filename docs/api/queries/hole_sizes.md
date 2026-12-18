# `hole_sizes`

Lists the clearance holes and recesses for screw sizes, or for one size or thread.

A query of [Clearance holes and recesses by screw size](../topics/clearance-holes-and-recesses-by-screw-size.md). Asked as `{"query": "hole_sizes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `size` |  |  |  |  | (`M6`, case and spaces ignored; every size when left out) |
| `major` | value | mm |  |  | (a thread's major diameter, mm) |
| `thread` |  |  |  | no | (a tapped hole's thread as `thread_sizes` names it, `standard`, `iso_metric` when left out, `size` (`6`) and `designation` (`M6x1`, optional)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

For printed parts each size also has `nut` (`across_flats`, `height`: ISO 4032's), `nut_pocket` (`across_flats`, `depth`: the nut with the clearance) and, in the insert series, `insert` (`diameter`, `depth`, `length`: the hole and the insert; `fits`: `fine`, `normal`, `coarse`, the hole of each Fit, an inch size's too, 1/4 and 3/8); the answer has `nut_clearance` (the clearance used: the field `nut_clearance`, mm, 0 or more, else 0.3) and `standards` also `nut` and `insert` (naming the insert's source). A size the table lacks is refused (`no clearance hole for the screw size M7: the metric sizes are M1.6, …; the inch sizes are #0, …`; the inch sizes and `family`: Inch clearance holes), and so are a `major` not greater than zero and a negative `nut_clearance`

## Refusals and errors

- A size the table lacks is refused (`no clearance hole for the screw size M7: the metric sizes are M1.6, …; the inch sizes are #0, …`; the inch sizes and `family`: Inch clearance holes), and so are a `major` not greater than zero and a negative `nut_clearance`

## Also described in

- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Inch clearance holes](../topics/inch-clearance-holes.md)
- [Inch clearance holes over 1 in](../topics/inch-clearance-holes-over-1-in.md)
- [Thin nuts and insertion slots to a face](../topics/thin-nuts-and-insertion-slots-to-a-face.md)
- [Heat-set insert holes and Hole presets](../topics/heat-set-insert-holes-and-hole-presets.md)
- [Rivet nuts: library parts and the Hole's Rivet Nut](../topics/rivet-nuts-library-parts-and-the-holes-rivet-nut.md)
