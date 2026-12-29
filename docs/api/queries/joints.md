# `joints`

Lists the joints and as-built joints in timeline order with their types, the occurrences they join, their motions, limits and positions and their state.

A query of [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries). Asked as `{"query": "joints", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dof` | boolean | ° | `true` | no | (default true; false leaves the degrees of freedom out, for a caller that only wants the joints and their motions) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "dof": false,
  "query": "joints"
}
```

## Result

`joints`: every joint and as-built joint in timeline order: `uid`, `name`, `type`, `kind`, `slide_axis` (sliders), `component`, `a` and `b` (`occurrence` (path name), `path` (uids) and what the side is on: [What each side of a joint is on](../topics/joints.md#what-each-side-of-a-joint-is-on)), an as-built joint's `origin`, `slide_direction` (as `origin` is given) and `slide_reverse`, `motions`, `limits` (per motion `min`, `max`, `rest` as values, `"return_on_release": true` for such a motion), `position` (per driven motion its value), `status` and `error` (the feature's), `level` and `notices`, `state` (`placed`, `satisfied`, or the status: `failed`, `suppressed`, `rolled_back`), `solved` (it holds at the marker), `message` (when it does not: `the joint does not hold at the marker: a later feature moved a side`), `moved` (occurrences placed), `values` (per free motion, at the marker; null when the joint does not hold there), `within_limits`, `beyond_limits` (the motions past their limits), `frames` {`a`, `b`: `origin`, `x_axis`, `y_axis`, `z_axis` in the joint's component, at the marker; an as-built joint's motion frame as each side carries it, turned along its `slide_direction`}, `offset_from` (per offset measured from faces, `a` and `b` as the sides are listed) and `offsets` (`x_offset`, `y_offset`, `offset`: the plain offsets along the joint's axes the joint is placed with, what its offsets and their references give; [Offsets measured from faces](../topics/offsets-measured-from-faces.md)), `threads` (of two threaded ends; [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)); `rigid_groups`: `uid`, `name`, `component`, `occurrences` (each member's occurrence, the last of its path), `paths` (the members' paths from the component), `names`, `active`, `status`, `error`, `level`, `notices` ([Rigid groups](../topics/rigid-groups.md)); `constraints`: every constraint set in timeline order: `uid`, `name`, `type`, `component`, `rows` (`row` from 1, `type`, `a` and `b` (and `a2`, `b2` when given) as a joint's sides, `holds` at the marker, `value` of a row with limits, `moved_off_by`: the uid of the later feature that moved a row that held off it, [Constraint rows a later Move moves off](../topics/assembly-constraints.md#constraint-rows-a-later-feature-moves-off)), `status`, `error`, `state` (`placed`, `satisfied`, or the status), `moved`, `solved` (every row holds) ([Assembly constraints](../topics/assembly-constraints.md)); `links`: per motion link `uid`, `name`, `type`, `component`, `coupling`, `a` and `b` (`joint`, `name`, `motion`; `occurrence` and `occurrence_name` for a joint inside a flexible occurrence), `reverse`, `status`, `error`, `state` (`placed`, `satisfied`, `failed`, `suppressed`), `solved` (b follows a at the marker), `ratio` (a linear coupling's b per a), `offset`, `values` (`a`, `b` at the marker), `moved` ([Motion links](../topics/motion-links.md)); `dof` (left out with `"dof": false`): per component with joint features (and each parent of a flexible occurrence), `component`, `total`, `overconstrained`, `redundant` and `conflicting` (joint uids), `units` (`occurrences` moving as one, `names`, `grounded`, `dof`, `mobile`, `joints`, `held` (why a part BUILD placed does not drag, in words), `under` (the flexible occurrence it lies in) and `within` (nested: the chain of flexible occurrences' uids, outermost first)); `flexible`: per flexible occurrence `occurrence`, `name`, `component`, `parent`, `values` (its own values of its component's joints at the marker, per joint uid) ([Flexible subassemblies](../topics/flexible-subassemblies.md))

## Also described in

- [Notices](../topics/notices.md)
- [Design policy](../topics/design-policy.md)
- [Separating a joint](../topics/separating-a-joint.md)
- [Gear Drive](../topics/gear-drive.md)
- [Joints › Joint origins › Origins on a point aimed along a direction](../topics/joints.md#origins-on-a-point-aimed-along-a-direction)
- [Joints › Joint commands and queries › What each side of a joint is on](../topics/joints.md#what-each-side-of-a-joint-is-on)
- [Joints › Joint drags › Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)
- [Joints › Joints drawn in the view](../topics/joints.md#joints-drawn-in-the-view)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Assembly constraints › How constraint sets recompute](../topics/assembly-constraints.md#how-constraint-sets-recompute)
- [Assembly constraints › Constraint rows a later feature moves off](../topics/assembly-constraints.md#constraint-rows-a-later-feature-moves-off)
- [Assembly constraints › Constraint set commands and queries](../topics/assembly-constraints.md#constraint-set-commands-and-queries)
- [Rigid groups › Rigid group command](../topics/rigid-groups.md#rigid-group-command)
- [Rigid groups › Rigid groups across levels](../topics/rigid-groups.md#rigid-groups-across-levels)
- [Flexible subassemblies › Joints of a flexible occurrence in its parent's solve](../topics/flexible-subassemblies.md#joints-of-a-flexible-occurrence-in-its-parents-solve)
- [Flexible subassemblies › Where the occurrences inside a flexible occurrence are](../topics/flexible-subassemblies.md#where-the-occurrences-inside-a-flexible-occurrence-are)
- [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly)
- [Assembly poses and positions › Positions of an assembly › Positions with flexible occurrences](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)
- [Motion studies and contact sets › Motion previews](../topics/motion-studies-and-contact-sets.md#motion-previews)
- [Motion links › Motion link commands and queries](../topics/motion-links.md#motion-link-commands-and-queries)
