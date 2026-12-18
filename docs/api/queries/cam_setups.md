# `cam_setups`

Lists the CAM setups with their operations, work coordinates and stock.

A query of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Asked as `{"query": "cam_setups", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "cam_setups"
}
```

## Result

`setups`: each setup's fields (`visible` always) with `operations` (each with its `state`), `work` (`{origin, x, y, z}` in model coordinates, `stock_min`, `stock_max`, `bodies_top`, `safe_z` in work coordinates; or `{error}`), `effective_dialect` and, when the setup cannot be computed, its own `error` (its work's, or no machine while it has an operation to compute); `machines`: `[{id, name, controller, tools}]`

## In the reference

- **Eye** (`visible`, default true; the file writes it only when false): the setup's toolpaths drawn in the view, the Browser's eye, kept in the design. `cam_setup_edit` with `{"visible"}` alone is one undo step named as a body's eye (`Hide Setup 1`, `Show Setup 1`), checks nothing else and marks no toolpath out of date; `cam_setups` reports it on every setup.

## Also described in

- [A setup's chosen program units](../topics/a-setups-chosen-program-units.md)
- [CAM: a setup without a machine gives its error](../topics/cam-a-setup-without-a-machine-gives-its-error.md)
- [Nest Parts](../topics/nest-parts.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](../topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [CAM: Turning limits and the spun target](../topics/cam-turning-limits-and-the-spun-target.md)
- [Reverse Z on a lathe setup](../topics/reverse-z-on-a-lathe-setup.md)
- [CAM: Points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: A lathe job without a model end to end](../topics/cam-a-lathe-job-without-a-model-end-to-end.md)
- [CAM: each failed operation of a Generate marked](../topics/cam-each-failed-operation-of-a-generate-marked.md)
- [CAM: a height picked in the model (2026-12-12)](../topics/cam-a-height-picked-in-the-model-2026-12-12.md)
- [CAM: work zero on a point of the stock's box or of the model's (2026-12-12)](../topics/cam-work-zero-on-a-point-of-the-stocks-box-or-of-the-models-2026-12-12.md)
