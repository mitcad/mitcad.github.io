# `build_preview`

Tells what placing a BUILD part, a panel or a connection would make (its frame, length and ends), without changing anything.

A query of [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries). Asked as `{"query": "build_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `build_place` |  |  |  |  | 's, `build_panel`'s or `build_connect`'s fields, a frame's with `frame` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": {
    "point": [
      200,
      0,
      100
    ]
  },
  "part": {
    "source": "S1"
  },
  "query": "build_preview"
}
```

## Result

what the command would do, without changing anything. A placing: `frame` (the new part's own axes at its end A, z running from A to B), `axis`, `lifted` and `note` ([What a placing answers of the part](../topics/what-a-placing-answers-of-the-part.md)), `place` (`side`, `end`, `frame`, `geometry`, `grounded`, `points`, `edge`, `lines` or `parallel`, as `auto` decided), `length` (`value`: the length given, else what the part's ray gives in `mode`, else the source's default; `default`; `target`: what the ray meets first, `{occurrence, geometry}` with a frame of another BUILD part facing it, or the `bind` given, null when nothing; and `mode`), `ends` (`a`, `b`: `{angle, tilt}` or null; `target`: the target's end cut), `tilt` (radians), `snaps` (on a side: `{kind, offset, point}` for each place a click snaps to: `kind` `end_a`, `end_b`, `middle`, `gap`, `grid`, `inline` or `flush_face` (with `with`: `{component, occurrence, name}`, the profile it lines up with), `offset` the new part's near face from end A, `point` where its middle then stands on the slot, in the design), `side` (on a side: `{kind, from, offset, point, width, gap, with, across}`: the snap the click took (`end_a`, `end_b`, `middle`, `gap`, `grid`, `inline`, `flush_face`; `with` the profile of a line-up, else null), null between snaps, or `clamped` when the placement was kept within the target; the reference and the offset from it the click resolved to, or the typed ones, as `at.from` and `at.offset` take them; where the part stands; its width along the slot; `across`, how it stands across a side with several slots (`middle`, `slot`; null on a side with one slot); `foot`, where the part's frame meets the slot, a tilted part's foot long point, in the design; null elsewhere), `end` (on an end: `{zone, direction, turns, offset, mitre}`: `zone` `straight` or `edge` (what the click chose) or `given` (`at.direction`); `direction` the new part's axis in the host's coordinates; `turns` the four unit vectors square to the target in the host's coordinates, +x, +y, -x, -y of its end frame; `offset` a corner's offset, null when straight; `mitre` `{cut, angle}` the placement will use, the default resolved (`cut` `none`, `new`, `existing` or `shared`, `angle` in radians or null); null elsewhere), `closing` ([Frames of members](../topics/build-timber-construction.md#frames-of-members)), `points` ([Members by two points](../topics/build-timber-construction.md#members-by-two-points)), `spacing` ([Spacing sets](../topics/build-timber-construction.md#spacing-sets)), `lines` ([Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)), `parallel` ([Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)), `host` (as `build_host` answers), `designation`, `warnings`. A panel: `frame`, `fits`, `reason`, `width`, `height`, `bound`. A connector: `frame`, `junction`, `fasteners` (`{frame, at}`), `fastener_parts`, `machining` (`{component, at, point, diameter, depth, thread}`), and a slot connector's `flip`, `flipped`, `flips`, `slot`, `slots`, `slot_frame`, `leans` and `frames` ([A connector's side and slot: Flip and Slot](../topics/build-profile-assemblies.md#a-connectors-side-and-slot-flip-and-slot)); wood fasteners' `size` ([Wood fasteners](../topics/build-timber-construction.md#wood-fasteners)); joinery's `cuts` ([Joinery](../topics/build-timber-construction.md#joinery)). A frame: [BUILD: timber frames](../topics/build-timber-frames.md), *Preview*. All: `body` (`"see analysis_shape"`) and `problems` (the refusal the command would give, then nothing else)

## Refusals and errors

- All: `body` (`"see analysis_shape"`) and `problems` (the refusal the command would give, then nothing else)

## Also described in

- [BUILD: profile assemblies › Placement](../topics/build-profile-assemblies.md#placement)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › Length to a face](../topics/build-profile-assemblies.md#length-to-a-face)
- [BUILD: profile assemblies › Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)
- [BUILD: profile assemblies › Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)
- [BUILD: profile assemblies › A connector's fasteners in its holes](../topics/build-profile-assemblies.md#a-connectors-fasteners-in-its-holes)
- [BUILD: profile assemblies › A connector's side and slot: Flip and Slot](../topics/build-profile-assemblies.md#a-connectors-side-and-slot-flip-and-slot)
- [BUILD: timber construction › Face sides](../topics/build-timber-construction.md#face-sides)
- [BUILD: timber construction › Members by two points](../topics/build-timber-construction.md#members-by-two-points)
- [BUILD: timber construction › Members along an edge](../topics/build-timber-construction.md#members-along-an-edge)
- [BUILD: timber construction › Spacing sets](../topics/build-timber-construction.md#spacing-sets)
- [BUILD: timber construction › Wood fasteners](../topics/build-timber-construction.md#wood-fasteners)
- [BUILD: timber construction › Joinery](../topics/build-timber-construction.md#joinery)
- [BUILD: timber construction › Frames of members](../topics/build-timber-construction.md#frames-of-members)
- [BUILD: timber construction › Resting, lying as the host, typed corners](../topics/build-timber-construction.md#resting-lying-as-the-host-typed-corners)
- [BUILD: timber frames](../topics/build-timber-frames.md)
- [A sketch's region as a profile's section](../topics/a-sketchs-region-as-a-profiles-section.md)
- [A sketch's region as a profile's section › Connector fasteners kept clear](../topics/a-sketchs-region-as-a-profiles-section.md#connector-fasteners-kept-clear)
- [Connections](../topics/connections.md)
