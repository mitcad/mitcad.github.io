# `build_edit`

Edits a placed part, or changes several to another part at once (part with components).

A command of [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands). Run as `{"cmd": "build_edit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `along` | object |  |  | no | A member along an edge: its edge, face and offsets; along a sketch line also its align |
| `at` | object |  |  | no | Its place again: offset, from (a, b, middle, gap), point (a member by two points: its start), across (in parallel: middle, slot) |
| `component` | string |  |  | no | The part's component (uid or name); or components |
| `components` | array of string |  |  | no | Instead of component: several placed parts changed together, in one undo step, all or none, with part, config and parameters only |
| `config` | string |  |  | no | Its configuration row |
| `connection` | object or null |  |  | no | With set (or the frame's own component): a library's connection at every joint of the frame along sketch lines in place of what connects it now, null for none; a joint that cannot take it is named in the warnings |
| `corners` | one of `mitre`, `butt`, `none` |  |  | no | With set (or the frame's own component): every joint of the frame along sketch lines treated anew as a placing with these corners treats it, alone or with part or config |
| `cuts` | one of `refit` |  |  | no | refit: its joinery cut anew from where the members are |
| `edge_banding` | object or null | mm |  | no | A panel's edge banding: its banded edges (width_1, width_2 along its width; height_1, height_2 along its height) and the band's thickness in mm (default 1, at most 10); null or no edges: none |
| `ends` | object |  |  | no | Its end cuts: {"a": {"angle", "tilt"}, "b": ...}; null squares an end, left out keeps it |
| `fasteners` | boolean |  |  | no | A connector's, on its own: false takes its nuts and screws off, true puts them into it anew where it stands (read from its library, which MCP refuses) |
| `flip` | boolean |  |  | no | Which end meets; a slot connector: its legs swapped between the two profiles from where the default puts them (its side wall on the other edge) |
| `frame` | object |  |  | no | The timber frame it is in, laid out again with these fields |
| `grade` | string or null |  |  | no | Its own grade; null clears it |
| `grain` | one of `width`, `height`, `null` |  |  | no | A panel's grain: along its width or height; null: along its longer side |
| `joint` | object |  |  | no | On its own: the condition of the joint an end of a profile along a sketch line is in, kept with the joint (the build_end_meets query reports it); the reference's Joint conditions |
| `length` | number or string or object |  |  | no | Its length: a value detaches, a bind binds: a value, or {"bind": {"occurrence", "geometry"}, "mode": "face"/"centre"/"through", "add"}, or to a picked face {"mode": "to_face", "face": {"occurrence", "geometry"}, "offset"}, or in parallel the target's {"match": "target"}; geometry is a text ("xy", "F4" a plane or a joint origin) or an object: {"mount": "F7:mount(end_b)"} a placed part's frame, {"body": "F7.b0", "face": "F7:end_b"} a face, {"body", "edge"} an edge |
| `lie` | object |  |  | no | A member by two points: its lie again |
| `limits` | object |  |  | no | A part that slides on another (a carriage on its rail): its travel limits again, both sent (each null for its default) |
| `machining` | array of object |  |  | no | The part's own end machining, replacing the whole list ([] takes it away): [{"end": "a"/"b", "hole": {"diameter", "depth", "thread"}}] |
| `parameters` | object |  |  | no | Other source parameters by name: values or expressions |
| `part` | object |  |  | no | Another part for placed profiles cut to length, wherever they stand (on a plane, a side, an end, by two points, in parallel, in a spacing set, along a line or an edge): the components stay with their joints, places, lengths, end cuts and what is on them, and the size may be another. The new part's options are its defaults, then parameters. A timber frame's member is changed with frame: {"source": "S<n>", "config"} reuses a source of the design; {"library", "component", "config"} takes a component of a library installed in MitCad |
| `rotate` | number or string | mm or rad |  | no | Its turn about its axis: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `set` | boolean |  |  | no | Every member of the frame along sketch lines the part is in, edited together: their part, config and parameters; the frame's own component as component does the same |
| `shared_mitre` | one of `a`, `b` |  |  | no | On its own: the shared miter at this end with the profile end it meets, as a corner placement makes; of two profiles along sketch lines kept as the joint's condition "mitre" |
| `slot` | integer |  |  | no | A slot connector on a side with two or more slots: the slot it goes on, counted from 1 by the slot frames' numbers |
| `spacing` | object |  |  | no | The spacing set it is in: its fields changed |
| `tilt` | number or string | mm or rad |  | no | A part on a side: its tilt again; 0 squares it: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `to` | object |  |  | no | A member by two points: its end again |

- component or components, one of them.
- part is a source the design has, or a component of a library installed in MitCad (read from this computer, never fetched); a library that is not installed is refused: install it in MitCad first.
- MCP refuses the forms that read fasteners from a library: with frame (a timber frame laid out again), with spacing.fastener, or with fasteners true.

## Example

```json
{
  "at": {
    "from": "a",
    "offset": 100
  },
  "cmd": "build_edit",
  "component": "C2"
}
```

```json
{
  "cmd": "build_edit",
  "component": "C2",
  "ends": {
    "a": null
  },
  "length": 600
}
```

```json
{
  "cmd": "build_edit",
  "component": "C2",
  "config": "60x40x3",
  "part": {
    "source": "S2"
  },
  "set": true
}
```

## Result

changed (offset, from, rotate, flip, slot, fasteners, detached, length, bound, tilt, ends, config, parameters, machining, limits, joint, along, part, frame, corners, connection; with part or components also components, each with what changed and its warnings, and unmatched: what named the old part's geometry and found none on the new, with the feature, its field and the reason; a frame along sketch lines edited with set: frame with its members, and warnings for the joints its corners or connection could not make as asked; warnings and clashes when a connector's fasteners touch after flip, slot, fasteners or a fastener's new size). model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement); another part: model_reference {"section": "Another part for placed profiles"}.

`changed` (`offset`, `from`, `rotate`, `flip`, `slot`, `fasteners`, `detached`, `length`, `bound`, `tilt`, `ends`, `config`, `parameters`, `machining`, `limits`, `grain`, `along`, `lie`, `across`, `spacing`, `frame`; a shared miter: `ends`, `length`, `moved`; a joint's condition: `joint`, `along`, `ends`); a set's edit adds `set` and `count`, a frame's answers as `build_frame`, a frame along sketch lines' adds `frame` and, when its `corners` could not make a joint as asked, `warnings` ([A frame along sketch lines](../topics/a-frame-along-sketch-lines.md)); undo step `Edit <name>`, a shared miter's `Shared miter of <name> and <name>`, a joint's `Joint of <name> and <name>: <condition>`; a part's automatic name follows its new designation in the same step ([A part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name))

## Refusals and errors

- A wall's `from` (*timber frames*) is never `gap` (refused).
- It is from -80° up to 80°; more is refused (`the tilt is 85 degrees; it is from -80 up to 80`).
- `part` with `component` or `components` (placed profiles made from another part, [Another part for placed profiles](../topics/another-part-for-placed-profiles.md)); or `component`, and any of `at.offset`, `at.from` (on a side or a rail: `a`, `b` or `middle`, on a side `gap`; an offset alone is from the part's reference, a `from` alone keeps the part where it is and recomputes its offset; on a plane or a face `at.offset` is off it along its normal as `build_place` takes it, a bound length's ray moving with it, and a `from` is refused), `at.across` (in parallel, [Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)), `rotate` (quarter turns on a side or an end, any angle on a plane or a face), `flip` (true or false: which end meets; a slot connector: its legs swapped, [A connector's side and slot: Flip and Slot](../topics/build-profile-assemblies.md#a-connectors-side-and-slot-flip-and-slot)), `slot` (a slot connector's slot, on its own with `flip`), `fasteners` (a connector's, on its own: [A connector's fasteners off and on](../topics/a-sketchs-region-as-a-profiles-section.md#a-connectors-fasteners-off-and-on)), `length` (a value detaches, a `bind` binds, `{"match": "target"}` in parallel), `ends` (`{"a": {"angle", "tilt"}, "b": ...}`; null squares an end; the length stays the long point), `tilt` (a part on a side: its tilt again, its ends recut; 0 squares it), `config`, `parameters` (an option of a closed table chooses its row as `config` does: the part's own values that go with the row it leaves are the new row's), `machining` (`[{"end": "a"/"b", "hole": {"diameter", "depth", "thread"}}]`: the part's own end machining, not a connector's; it replaces the whole list, an empty list takes it away), `shared_mitre` (`a` or `b`, on its own: the shared miter with the end this end meets, *Ends that meet* below), `limits` (a part that slides on another: its travel limits again, as `build_place` takes them, each left out or null for its default; an offset outside the limits is refused), `joint` (`{"end", "condition", "through"}`, on its own: the condition of the joint an end of a profile along a sketch line is in, [Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)), `to`, `at.point` and `lie` (a member by two points, placed anew from them, [Members by two points](../topics/build-timber-construction.md#members-by-two-points)), `along` and `lie` (a member along an edge or a sketch line, [Members along an edge](../topics/build-timber-construction.md#members-along-an-edge), [Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)), `spacing` (a whole set laid out anew, [Spacing sets](../topics/build-timber-construction.md#spacing-sets)), `frame` (a whole timber frame laid out anew, [BUILD: timber frames](../topics/build-timber-frames.md)), `set`, `part` and `corners` (every member of a frame along sketch lines at once, `corners` every joint of it treated anew; another part for a member along a sketch line or an edge, [A frame along sketch lines](../topics/a-frame-along-sketch-lines.md)), `connection` (with `set`: how every joint of such a frame is joined, null for none, [Connections](../topics/connections.md)), `cuts` (`"refit"`: its joinery cut anew, [Joinery](../topics/build-timber-construction.md#joinery)), `grade` (text; null clears), `grain` (a panel's: `width`, `height` or null, [Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)), `edge_banding` (a panel's, [A panel's grain in the view and edge banding](../topics/panels-in-the-cut-list-and-wood-grain.md#a-panels-grain-in-the-view-and-edge-banding))

## In the reference

- `build_edit`'s `at.offset` and `at.from` are measured the same way: an offset alone is from the part's reference; a `from` alone keeps the part where it is and recomputes the offset from the new reference (its `changed` has `offset` and `from`).

A part on the side can be centred in a free stretch and stay centred there:

- `build_edit`'s `at.from` `gap` keeps the part in place, centred in the free stretch it stands in between the other profiles on its side (its offset the distance from that stretch's middle); a profile whose place follows the part's (one centred against it, one it carries) is left out, so no cycle is made. An offset alone on a part from `gap` is from the middle of the stretch it stands in. A wall's `from` (*timber frames*) is never `gap` (refused).
- A design saved before the profiles that only touch a side counted opens with its parts where they were: `build_parts`' `offset` is then how far such a part is from the middle of its free stretch as it is now (-25.4 for one centred from end A instead of from a 50.8 member across it), and `build_edit` with `at.offset` 0 centres it.
- `tilt` and `build_edit`'s `at.offset`, `at.from` and `tilt` work on it as on a slot.

**Tilt.** A profile on a side can lean along its host: a brace. `tilt` (an angle, `build_place`, `build_preview`, `build_edit`; 0 or left out: square) leans it in the plane of the host's axis and the side's normal, positive towards the host's end B, negative towards end A, never across the slot. It is from -80° up to 80°; more is refused (`the tilt is 85 degrees; it is from -80 up to 80`). Only a part on a side tilts (a profile standing on the slot with an end); on an end its direction turns it, and a tilted part takes no `mitre`.

- The cuts are ordinary end cuts (`ends`): the cut list shows them and `build_edit`'s `ends` changes them. `build_edit`'s `tilt` sets the tilt again and cuts both ends anew (0: square, square ends); a turn, a flip or a new length of a tilted part keeps its tilt and recuts its ends.
- The cut's `tilt` comes from the two axes at the moment of placing and is stored in each part's `ends`: the target's end leans towards the new part's axis, the new part's end towards the target's. On a side the new part's end leans along the slot. Later rotations do not change it; `build_edit` does.
- Every cut (`new`, `existing`, `shared`, the Ends command's and `build_edit`'s `ends`) keeps the part's length as its long point (*Ends* of the derived part): a mitred part never reaches past its length, and `build_cut_list`'s `length` is the length the body has on its long side.

**Ends that meet**. Two profiles placed apart (one on the other's side near its end, a square corner on an end face, two parts placed on planes) meet in a corner when an end of each touches, overlaps or comes within 5 mm (`near`) of the other's section, their axes at an angle and less than 0.5 mm apart across the corner's plane (`build_end_meets`). `build_edit`'s `shared_mitre` (`a` or `b`) makes there the shared miter a corner placement makes: both ends cut on the bisector, each by half the angle between the axes and leaning towards the other part, and each end moved to the outer corner, its length the long point:

- a part's free end moves by its length;
- the end it is placed by moves by its joint's frame on the other side (`frame_override.shift`, along that frame's axes) and its length, so that its other end stays: a part on a side runs through to the other part's outer side;
- a grounded part's end A moves its occurrence and its length;
- a member along an edge or a sketch line (*Members along an edge*, *Along sketch lines*) moves its end by its edge frame's `start` (end A) or `end` (end B) offset, so that it still follows the edge or the line (`changed` lists `along`); two members along sketch lines of one component get the condition `mitre` kept with their joint instead (*Joint conditions*), their ends following the lines.

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Convert to Features](../topics/convert-to-features.md)
- [Replace Component](../topics/replace-component.md)
- [Mount Component › Mounting](../topics/mount-component.md#mounting)
- [Mount Component › Editing and keeping a mount up to date](../topics/mount-component.md#editing-and-keeping-a-mount-up-to-date)
- [Mount Component › Replacing Build and mounted parts](../topics/mount-component.md#replacing-build-and-mounted-parts)
- [BUILD: profile assemblies › Sources](../topics/build-profile-assemblies.md#sources)
- [BUILD: profile assemblies › bound_length](../topics/build-profile-assemblies.md#bound_length)
- [BUILD: profile assemblies › Placement](../topics/build-profile-assemblies.md#placement)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › Length to a face](../topics/build-profile-assemblies.md#length-to-a-face)
- [BUILD: profile assemblies › Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)
- [BUILD: profile assemblies › Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)
- [BUILD: profile assemblies › Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)
- [BUILD: profile assemblies › Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)
- [BUILD: profile assemblies › Carriages that move together](../topics/build-profile-assemblies.md#carriages-that-move-together)
- [BUILD: profile assemblies › A part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)
