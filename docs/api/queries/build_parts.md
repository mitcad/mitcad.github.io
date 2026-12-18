# `build_parts`

Lists the BUILD components with their roles, sources, designations, suppliers, lengths and ends.

A query of [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries). Asked as `{"query": "build_parts", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "build_parts"
}
```

## Result

`parts`: for each BUILD component, `component`, `name`, `role`, `source`, `part`, `joint`, `designation`, `supplier`, `part_number`, `config`, `length`, `ends`, `bound` (`{feature, parameter, to: {occurrence, geometry}, mode, add}`, `add` the value in mm, a length to a face's offset, or null), `flip`, `rotate`, `tilt` (radians, 0 square), `machining` (its own, as `build_edit` takes it), `added_by`, `adds`, `junction`, `from` (a part on a side or a rail: `a`, `b`, `middle` or `gap`, else null), `gap` (from `gap`, the two profiles it is centred between, `[a, b]`, null for an end; else null), `offset` (a part on a side or a rail: its offset from `from` in mm, as `build_edit`'s `at.offset` takes it, a part that slides with no `from` recorded, a bearing on a shaft: from end A, a part on a plane or a face: its offset along the normal, else null), `ground` (true for a part on a plane or a face), `slides` (true for a part that slides on another by its joint, a carriage on its rail), `limits` (such a part on a part cut to length: `{min, max, default_min, default_max}` in mm from the target's end A to the part's frame, `min` and `max` the joint's, null in a design saved without them; else null)

## Also described in

- [Wood grain in the view and edge banding](../topics/wood-grain-in-the-view-and-edge-banding.md)
- [Discard History](../topics/discard-history.md)
- [Mount Component: slot nut, set edit, Replace set up later](../topics/mount-component-slot-nut-set-edit-replace-set-up-later.md)
- [BUILD: profile assemblies › Placement](../topics/build-profile-assemblies.md#placement)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Length to a face](../topics/build-profile-assemblies.md#length-to-a-face)
- [BUILD: profile assemblies › Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)
- [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps)
- [BUILD: timber construction › Members along an edge](../topics/build-timber-construction.md#members-along-an-edge)
- [BUILD: timber construction › Spacing sets](../topics/build-timber-construction.md#spacing-sets)
- [BUILD: timber construction › Lists](../topics/build-timber-construction.md#lists)
- [BUILD: timber construction › Profiled boards](../topics/build-timber-construction.md#profiled-boards)
- [BUILD: timber frames](../topics/build-timber-frames.md)
- [BUILD: drags and travel limits](../topics/build-drags-and-travel-limits.md)
- [BUILD: profiles in parallel](../topics/build-profiles-in-parallel.md)
- [BUILD: carriages that move together](../topics/build-carriages-that-move-together.md)
- [Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)
