# Spacing beyond the brims

Two neighbours, in a row along X and between rows along Y, lie apart by the **spacing** plus how far each one's first layer reaches past it by the settings it prints with (a plate's pieces by the plate's, profile < plate < component < occurrence < body):

- its brim: `brim_width` plus `brim_separation` (the brim's gap from the piece), unless `brim_type` is `no_brim` or `inner_only`; `auto_brim` (and no `brim_type` at all) counts, as the slicer adds that brim to tall, narrow pieces;
- a skirt of its own (`skirt_per_object` on, `skirts` loops above 0): `skirt_distance` plus a nozzle's width (the printer's `nozzle_diameter`, else 0.4 mm) per loop;
- the further of the two; 0 without either. A piece of several bodies reaches as far as its furthest.

So two pieces with an 8 mm brim lie 8 + 5 + 8 = 21 mm apart, two without one 5 mm. The rows are wrapped and centred with the brims counted, and the warning that pieces do not fit on the bed gives their size with them (`… (they take 300 x 40 mm with their brims): …`).

`export` with `on_bed` (implied by `plates` and `plate`) takes `spacing`: the clearance in mm between two neighbours beyond their brims, 0 to 1000, 5 when left out, for slicer settings the export cannot see. Refused without `on_bed` and outside its range.

```json
{"cmd": "export", "path": "kit.3mf", "plates": "one_file", "dialect": "bambu_studio", "spacing": 8}
```
