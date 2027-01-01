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

`parts`: for each BUILD component, `component`, `name`, `role`, `source`, `part`, `joint`, `designation`, `supplier`, `part_number`, `config`, `length`, `ends`, `bound` (`{feature, parameter, to: {occurrence, geometry}, mode, add}`, `add` the value in mm, a length to a face's offset; or null), `flip`, `rotate`, `tilt` (radians, 0 square), `machining` (its own, as `build_edit` takes it), `added_by`, `adds`, `junction`, `from` (a part on a side or a rail: `a`, `b`, `middle` or `gap`, else null), `gap` (from `gap`: the two profiles it is centred between, `[a, b]`, null for an end; else null), `offset` (a part on a side or a rail: its offset from `from` in mm, as `build_edit`'s `at.offset` takes it; a part that slides with no `from` recorded, a bearing on a shaft: from end A; a part on a plane or a face: its offset along the normal; else null), `from_ends` (a part whose `from` is set: `{a, b}`, where the axis of the part it is on meets its end A and its end B, in the design, `b` null when that has no length; else null), `ground` (true for a part on a plane or a face), `slides` (true for a part that slides on another by its joint, a carriage on its rail), `limits` (such a part on a part cut to length: `{min, max, default_min, default_max}` in mm from the target's end A to the part's frame, `min` and `max` the joint's, null when its joint has none; else null); and by what the part is: `along` ([Members along an edge](../topics/build-timber-construction.md#members-along-an-edge), [Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)), `parallel` ([Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)), `kind`, `grade`, `set`, `spacing`, `cuts` and `board` ([Lists](../topics/build-timber-construction.md#lists)), `seating` ([Wood fasteners](../topics/build-timber-construction.md#wood-fasteners)), `frame`, `member`, `framing` and `frame_component` ([BUILD: timber frames](../topics/build-timber-frames.md)), `frame_name` and `frame_kind` ([A frame along sketch lines](../topics/a-frame-along-sketch-lines.md)), `end_cap`, `end_caps`, `cut_back` and `slotted` ([End caps](../topics/build-profile-assemblies.md#end-caps)), `trims` ([Ends trimmed to a face](../topics/ends-trimmed-to-a-face.md)), `grain` ([Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)), `edge_banding` ([A panel's grain in the view and edge banding](../topics/panels-in-the-cut-list-and-wood-grain.md#a-panels-grain-in-the-view-and-edge-banding)), `section` (`{sketch, region}` for a profile whose section is a sketch's region, else null, [A sketch's region as a profile's section](../topics/a-sketchs-region-as-a-profiles-section.md))

## Also described in

- [Discard History](../topics/discard-history.md)
- [Mount Component › Hole kinds and hardware](../topics/mount-component.md#hole-kinds-and-hardware)
- [Mount Component › Replacing Build and mounted parts](../topics/mount-component.md#replacing-build-and-mounted-parts)
- [BUILD: profile assemblies › Placement](../topics/build-profile-assemblies.md#placement)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Length to a face](../topics/build-profile-assemblies.md#length-to-a-face)
- [BUILD: profile assemblies › Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)
- [BUILD: profile assemblies › Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)
- [BUILD: profile assemblies › Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)
- [BUILD: profile assemblies › Carriages that move together](../topics/build-profile-assemblies.md#carriages-that-move-together)
- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
- [BUILD: profile assemblies › A connector's side and slot: Flip and Slot](../topics/build-profile-assemblies.md#a-connectors-side-and-slot-flip-and-slot)
- [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps)
- [BUILD: timber construction › Members along an edge](../topics/build-timber-construction.md#members-along-an-edge)
- [BUILD: timber construction › Spacing sets](../topics/build-timber-construction.md#spacing-sets)
- [BUILD: timber construction › Lists](../topics/build-timber-construction.md#lists)
- [BUILD: timber construction › Profiled boards](../topics/build-timber-construction.md#profiled-boards)
- [BUILD: timber frames](../topics/build-timber-frames.md)
- [Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)
- [Panels in the cut list and wood grain › A panel's grain in the view and edge banding](../topics/panels-in-the-cut-list-and-wood-grain.md#a-panels-grain-in-the-view-and-edge-banding)
