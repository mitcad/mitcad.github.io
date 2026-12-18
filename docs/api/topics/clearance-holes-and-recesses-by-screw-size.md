# Clearance holes and recesses by screw size

: the clearance holes and the screw head recesses of the ISO metric screw sizes M1.6 to M24 (the sizes of MitCad's fastener tables), which the Hole panel's Hole Tap Type Clearance fills its fields from. The data file has one section per standard, each naming it:

- ISO 273 (ISO 20273): the clearance hole of the fine, medium and coarse series; the panel's Fit Normal is the medium series.
- DIN 974-1, series 1: the counterbore for an ISO 4762 socket head without a washer; its depth is ISO 4762's head height k plus an allowance (0.2 mm for M1.6 to M2.5, 0.4 mm for M3 to M6, 0.6 mm for M8 to M20, 0.8 mm for M24). A counterdrill takes the counterbore's diameter and depth, its cone 90°.
- ISO 10642: the theoretical head diameter dk of the 90° countersunk socket head (M3 to M20), and ISO 15065: the countersink diameter for the heads of ISO 7721 (M1.6 to M10). A size's countersink is the larger of the two, so that either head is at or just below the face; M24 has none.
- A tapped hole's countersink: 1.1 times the thread's major diameter, rounded to 0.1 mm and at least 0.1 mm over it, at 90°.

For printed parts:

- ISO 4032 (hexagon regular nuts, style 1): the nut's width across flats s and its height m (max), M1.6 to M24, the same values as MitCad's nut library. A nut pocket is the nut with a clearance on both: MitCad's own default of 0.3 mm, or the query's `nut_clearance`.
- The Fit: Normal is the published hole; Fine (an inch insert's Close) 0.1 mm smaller on the diameter, a firmer grip in a soft material; Coarse (Loose) 0.1 mm larger, for a stiff material or a printer whose holes come out small: MitCad's own allowances, the same for every size. Other inserts need other holes: type the values in.

Licences: every number of the table is MitCad's own data under the MIT licence (each section naming its source): dimensions tabulated from the standards named (ISO 273, DIN 974-1 with ISO 4762's head heights, ISO 10642, ISO 15065, ISO 4032) and from the insert maker's published product dimensions. These are facts; no text, table layout or drawing of a source is copied. The clearances and allowances (a counterbore's depth allowance, the tapped countersink's factor, the nut pocket's clearance, the insert hole's depth allowance) are MitCad's own choices.

| Query | Fields | Result |
|---|---|---|
| `hole_sizes` | `size` (`M6`, case and spaces ignored; every size when left out), `major` (a thread's major diameter, mm), `thread` (a tapped hole's thread as `thread_sizes` names it, `standard`, `iso_metric` when left out, `size` (`6`) and `designation` (`M6x1`, optional)) | For printed parts each size also has `nut` (`across_flats`, `height`: ISO 4032's), `nut_pocket` (`across_flats`, `depth`: the nut with the clearance) and, in the insert series, `insert` (`diameter`, `depth`, `length`: the hole and the insert; `fits`: `fine`, `normal`, `coarse`, the hole of each Fit, an inch size's too, 1/4 and 3/8); the answer has `nut_clearance` (the clearance used: the field `nut_clearance`, mm, 0 or more, else 0.3) and `standards` also `nut` and `insert` (naming the insert's source). A size the table lacks is refused (`no clearance hole for the screw size M7: the metric sizes are M1.6, …; the inch sizes are #0, …`; the inch sizes and `family`: Inch clearance holes), and so are a `major` not greater than zero and a negative `nut_clearance` |

Lengths are millimetres, angles degrees. A hole stores the values the panel filled in as plain values, and names its size and fit in `clearance` (hole); the table does not change a hole later.
