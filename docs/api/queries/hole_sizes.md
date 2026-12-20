# `hole_sizes`

Lists the clearance holes and recesses for screw sizes, or for one size or thread.

A query of [Clearance holes and recesses by screw size](../topics/clearance-holes-and-recesses-by-screw-size.md). Asked as `{"query": "hole_sizes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `size` |  |  |  |  | (`M6`, case and spaces ignored; an inch size as written, [Inch sizes](../topics/clearance-holes-and-recesses-by-screw-size.md#inch-sizes); every size of `family` when left out) |
| `family` |  |  |  |  | (`metric` when left out, `inch` or `all`; ignored with `size`) |
| `major` | value | mm |  |  | (a thread's major diameter, mm) |
| `thread` |  |  |  | no | (a tapped hole's thread as `thread_sizes` names it: `standard`, `iso_metric` when left out, `size` (`6`) and `designation` (`M6x1`, optional)) |
| `nut_clearance` | value | mm |  |  | (mm, 0 or more; 0.3 when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "hole_sizes",
  "size": "M6"
}
```

## Result

`sizes` (smallest first; with `family` `all` the metric sizes, then the inch ones): `size`, `family` (`metric`, `inch`), `diameter` (the thread's nominal d; an inch size's basic major diameter), `clearance` (`fine`, `normal`, `coarse`), `counterbore` (`diameter`, `depth`), `counterdrill` (`diameter`, `depth`, `angle` 90), `countersink` (`diameter`, `angle` 90, an inch size's 82; left out for M24), `iso_10642_head` and `iso_15065` (the two diameters a metric countersink is the larger of, where the standard has the size); a metric size's `nut` (`across_flats`, `height`: ISO 4032's), `nut_pocket` (`across_flats`, `depth`: the nut with the clearance), from M3 to M12 `thin_nut` and `thin_nut_pocket` (ISO 4035's), in the insert series `insert` (`diameter`, `depth`, `length`: the hole and the insert; `fits`: `fine`, `normal`, `coarse`, the hole of each Fit; an inch size's too, 1/4 and 3/8), with a rivet nut `rivet_nut` ([Rivet nut holes](../topics/feature-definitions.md#rivet-nut-holes)); `fits` (`fit`, `title`: `fine` Fine, `normal` Normal, `coarse` Coarse), `default_fit` (`normal`), `default_size` (`M6`), `family` (the standard of its `fits` and `default_size`: the size's, else `inch` for `family` `inch`, else `metric`), `families` (`family`, `title` Metric or Inch, `fits` with their titles: Fine, Normal, Coarse or Close, Normal, Loose, and `default_size`: `M6`, `1/4`), `nut_clearance` (the clearance used), `standards` (the sections' titles: `clearance`, `counterbore`, `countersink_head`, `countersink`, `nut`, `insert` naming the insert's source, `rivet_nut`, and `inch` with `clearance`, `counterbore`, `countersink_head`); with `major` also `tapped_countersink` (`diameter`, `angle` 90); with `thread` also `tapped_countersink` (from the size's major diameter unless `major` is given; 90° also for an inch thread), `thread_size` (the screw size of an ISO metric size's nominal diameter, `6` is `M6`, or of a Unified size the inch screw (`1/4` for 1/4-20 UNC: the counterbore 7/16 in, 1/4 in deep), as an entry of `sizes`: a tapped hole's counterbore and counterdrill; left out for a size the table lacks (`5.5`, `#12`, `9/16`) and for the other standards) and `thread_bore` (the designation's basic minor diameter D1, the tapped hole's bore; left out without a designation the standard has). A size neither standard has is refused with both lists (`no clearance hole for the screw size M7: the metric sizes are M1.6, …; the inch sizes are #0, …`), and so are a `major` not greater than zero and a negative `nut_clearance`

## Refusals and errors

- A size neither standard has is refused with both lists (`no clearance hole for the screw size M7: the metric sizes are M1.6, …; the inch sizes are #0, …`), and so are a `major` not greater than zero and a negative `nut_clearance`

## Also described in

- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Feature definitions › hole › Heat-set insert holes and Hole presets](../topics/feature-definitions.md#heat-set-insert-holes-and-hole-presets)
- [Feature definitions › hole › Rivet nut holes](../topics/feature-definitions.md#rivet-nut-holes)
- [Clearance holes and recesses by screw size › Inch sizes](../topics/clearance-holes-and-recesses-by-screw-size.md#inch-sizes)
- [Component libraries › Rivet nuts](../topics/component-libraries.md#rivet-nuts)
