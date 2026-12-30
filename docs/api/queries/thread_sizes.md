# `thread_sizes`

Lists the thread sizes of every thread standard, or of one, with their diameters and pitches.

A query of [Queries](../topics/queries.md). Asked as `{"query": "thread_sizes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `standard` |  |  |  |  | (`iso_metric`, `unified`, `whitworth`, `npt`, `tyre_valve`, `forming_screw`, `trapezoidal`, `iso_taper`, `iso_parallel` or `custom`; all when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "thread_sizes",
  "standard": "iso_metric"
}
```

## Result

`standards`, ISO metric first, then Unified, Whitworth (bolt sizes, then the pipe sizes `G 1/4`), NPT, tyre valve, forming screw and trapezoidal threads (`Tr8x1.5`, the preferred pitch first), ISO 7-1's taper threads (`R`, `Rc`) and its parallel internal ones (`Rp`, `"internal_only": true`: for holes only), and last `custom` (`"custom": true`, no sizes and no classes; its size is given): `standard`, `title` (the thread type's name), `default` (true for ISO metric), `sizes` (smallest first: `size` as the table names it, `10`, `1/4`, `#10`; `major_diameter` mm; `designations`, the coarse pitch or UNC first, each one `thread` and `hole` accept; `"pitch_required": true` where the standard has no coarse pitch, so that the size alone, `M65`, is no designation), `classes_external`, `classes_internal`, `default_class_external` (6g, 2A, Medium, Standard, 7e), `default_class_internal` (6H, 2B, Medium, Standard, 7H); a taper pipe thread's size also `tap_drill` (mm: the minor diameter of the internal thread its effective length into it, NPT's L2 and ISO 7-1's gauge length); a size whose designations name the side (ISO 7-1's taper threads) also `designations_external` (a shaft's: `R 1/4`) and `designations_internal` (a hole's: `Rc 1/4`)

## Also described in

- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Feature definitions › thread](../topics/feature-definitions.md#thread)
- [Feature definitions › thread › Custom threads with a basis, a designation and a class](../topics/feature-definitions.md#custom-threads-with-a-basis-a-designation-and-a-class)
- [Feature definitions › thread › Thread libraries of one's own](../topics/feature-definitions.md#thread-libraries-of-ones-own)
- [Clearance holes by screw size](../topics/clearance-holes-by-screw-size.md)
- [Clearance holes by screw size › Inch sizes](../topics/clearance-holes-by-screw-size.md#inch-sizes)
- [Turn Threading from the thread table](../topics/turn-threading-from-the-thread-table.md)
- [Parallel internal pipe threads Rp](../topics/parallel-internal-pipe-threads-rp.md)
- [Finer metric pitches of ISO 261](../topics/finer-metric-pitches-of-iso-261.md)
- [Third choice and lock nut threads](../topics/third-choice-and-lock-nut-threads.md)
- [CAM: Drill and holes › The holes of a setup's bodies](../topics/cam-drill-and-holes.md#the-holes-of-a-setups-bodies)
- [CAM: Drill and holes › Make Hole Operations](../topics/cam-drill-and-holes.md#make-hole-operations)
- [CAM: turning on a lathe › Turning operations](../topics/cam-turning-on-a-lathe.md#turning-operations)
- [CAM: Thread Milling › A Thread Milling's kind](../topics/cam-thread-milling.md#a-thread-millings-kind)
