# `joints`

Lists the joints and as-built joints in timeline order with their types, the occurrences they join, their motions, limits and positions and their state.

A query of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Asked as `{"query": "joints", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "joints"
}
```

## Result

`joints`: every joint and as-built joint in timeline order: `uid`, `name`, `type`, `kind`, `slide_axis` (sliders), `component`, `a` and `b` {`occurrence` (path name), `path` (uids)}, `motions`, `limits` (per motion `min`, `max`, `rest` as values), `position` (per driven motion its value), `status` and `error` (the feature's), `state` (`placed`, `satisfied`, or the status: `failed`, `suppressed`, `rolled_back`), `solved` (it holds at the marker), `message` (why not), `moved` (occurrences placed), `values` (per free motion, at the marker; null when the joint does not hold there), `within_limits`, `beyond_limits`, `frames` {`a`, `b`: `origin`, `x_axis`, `y_axis`, `z_axis` in the joint's component, at the marker; an as-built joint's motion frame as each side carries it}; `rigid_groups`: `uid`, `name`, `component`, `occurrences` (each member's occurrence, the last of its path), `paths` (the members' paths from the component), `names`, `active`, `status`, `error`; `dof`: per component with joint features, `component`, `total`, `overconstrained`, `redundant` and `conflicting` (joint uids), `units` (`occurrences` moving as one, `names`, `grounded`, `dof`, `mobile`, `joints`, `under` inside a flexible occurrence); `flexible` ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies))

also `constraints`: every constraint set in timeline order: `uid`, `name`, `type`, `component`, `rows` (`row` from 1, `type`, `a` and `b` {`occurrence`, `path`}, `holds` at the marker, `value` of a row with limits, `moved_off_by`: the uid of the later feature that moved a row that held off it, Constraint rows a later Move moves off), `status`, `error`, `state` (`placed`, `satisfied`, or the status), `moved`, `solved` (every row holds)

also `links`: per link `uid`, `name`, `component`, `coupling`, `a` and `b` (`joint`, `name`, `motion`), `reverse`, `status`, `error`, `state` (`placed`, `satisfied`, `failed`, `suppressed`), `solved` (b follows a at the marker), `ratio` (a linear coupling's b per a), `offset`, `values` (`a`, `b` at the marker), `moved`

## Also described in

- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Joints › What each side is on](../topics/joints.md#what-each-side-is-on)
- [Import and export › .f3d import with the timeline](../topics/import-and-export.md#f3d-import-with-the-timeline)
- [Import and export › .f3d import with the timeline › Components of other documents](../topics/import-and-export.md#components-of-other-documents)
- [Casework](../topics/casework.md)
- [A joint origin on a point aimed along a direction](../topics/a-joint-origin-on-a-point-aimed-along-a-direction.md)
- [A new linked subassembly starts Flexible](../topics/a-new-linked-subassembly-starts-flexible.md)
- [Positions of an assembly](../topics/positions-of-an-assembly.md)
- [Constraint rows a later Move moves off](../topics/constraint-rows-a-later-move-moves-off.md)
- [Positions with flexible occurrences](../topics/positions-with-flexible-occurrences.md)
- [An as-built slider along a picked line](../topics/an-as-built-slider-along-a-picked-line.md)
- [Rigid groups on the parts of Flexible placements](../topics/rigid-groups-on-the-parts-of-flexible-placements.md)
- [Rigid groups across levels](../topics/rigid-groups-across-levels.md)
- [.sldasm mates as joints](../topics/sldasm-mates-as-joints.md)
- [Joints drawn in the view by their eyes](../topics/joints-drawn-in-the-view-by-their-eyes.md)
- [A row holds as well as its solve has it](../topics/a-row-holds-as-well-as-its-solve-has-it.md)
- [BUILD: profile assemblies › Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)
- [Notices](../topics/notices.md)
- [Import reports: row statuses and the verdict](../topics/import-reports-row-statuses-and-the-verdict.md)
- [BUILD: drags and travel limits](../topics/build-drags-and-travel-limits.md)
