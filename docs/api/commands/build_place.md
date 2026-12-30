# `build_place`

Places a part: a profile on a side or an end of another, a mate on a frame, or the first part on a plane, point or face.

A command of [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands). Run as `{"cmd": "build_place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `part` | object |  |  | yes | The part: {"source": "S<n>", "config"} reuses a source of the design; {"library", "component", "config"} takes a component of a library installed in MitCad |
| `along` | object |  |  | no | A member along a straight edge, lying on a face beside it, or along one sketch line; the reference's Members along an edge |
| `at` | object |  |  | no | Where it goes; the fields are in the reference's Placement |
| `both_ends` | boolean |  | `true` | no | With connection: also where the other end meets a profile |
| `connection` | object |  |  | no | A library's connection made with the profile where its end meets another's slot (along sketch lines: at every joint); a place that cannot take it is named in the warnings and the profile is placed without it |
| `flip` | boolean |  | `false` | no | The other end first |
| `grade` | string |  |  | no | The part's own grade (a timber member's) |
| `length` | number or string or object |  |  | no | Its length; left out: the source's default: a value, or {"bind": {"occurrence", "geometry"}, "mode": "face"/"centre"/"through", "add"}, or to a picked face {"mode": "to_face", "face": {"occurrence", "geometry"}, "offset"}, or in parallel the target's {"match": "target"}; geometry is a text ("xy", "F4" a plane or a joint origin) or an object: {"mount": "F7:mount(end_b)"} a placed part's frame, {"body": "F7.b0", "face": "F7:end_b"} a face, {"body", "edge"} an edge |
| `lie` | object |  |  | no | How a member by two points lies about its axis |
| `limits` | object |  |  | no | A part that slides on another (a carriage on its rail): its travel limits |
| `lines` | object |  |  | no | One member along each picked sketch line ({"curves": [sketch lines or sketches], "chain", "align", "corners": "mitre" (default), "butt" or "none", "existing": true to join profiles placed earlier along lines of the same sketch too}), the joints' conditions kept with them; the reference's Along sketch lines |
| `mitre` | object |  |  | no | A miter at the corner: {"angle", "cut": "new"/"existing"/"shared"/"none"} |
| `name` | string |  |  | no | Its name |
| `parameters` | object |  |  | no | Other source parameters by name: values or expressions |
| `rotate` | number or string | mm or rad |  | no | Its turn about its axis: 0, 90, 180 or 270 deg: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `spacing` | object |  |  | no | The member repeated as a spacing set; the reference's Spacing sets |
| `tilt` | number or string | mm or rad |  | no | On a side: the lean along the host, -80 to 80 deg, positive towards its end B: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `to` | object |  |  | no | A member by two points: where it ends (at.point its start); the reference's Members by two points |

- MCP runs it with part.source, a source the design has ("S1": the library_parts query lists them), with part.library and part.component, a component of a library installed in MitCad (the installed_libraries query lists them; read from this computer, never fetched), or with part.section, a closed region of a sketch of the design, without spacing.fastener beside it; a library that is not installed is refused: install it in MitCad first.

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
  "cmd": "build_place",
  "part": {
    "config": "48x148",
    "source": "S1"
  }
}
```

```json
{
  "at": {
    "from": "middle",
    "occurrence": "C3",
    "offset": 100,
    "place": "side"
  },
  "cmd": "build_place",
  "part": {
    "source": "S1"
  },
  "rotate": "90 deg"
}
```

```json
{
  "at": {
    "direction": [
      1,
      0,
      0
    ],
    "point": [
      0,
      0,
      0
    ]
  },
  "cmd": "build_place",
  "length": 500,
  "part": {
    "component": "p30x30",
    "library": "example-profiles"
  }
}
```

## Result

component, occurrence, name, part (its derived part, F7), mounts (its mount frames' names: F7:mount(end_b) is part, :mount( and the name), features, joint, bound, adds, warnings, place; for a part cut to length axis (start, direction) and, when it was lifted to rest on its plane, lifted (distance in mm, direction) and a note. model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement).

`component`, `occurrence`, `name`, `features` (everything it added), `joint`, `bound`, `adds`, `warnings`, `part` and `mounts` (its derived part and that part's mount frames), `axis` and for a lying part `lifted` and `note` ([What a placing answers of the part](../topics/what-a-placing-answers-of-the-part.md)), `place` (`side`, `end`, `frame`, `geometry`, `grounded`, `points`, `edge` or `lines`); a set adds `set`, `count` and `fasteners`, sketch lines `members`, `count` and `frame` ([A frame along sketch lines](../topics/a-frame-along-sketch-lines.md)); undo step `Place <designation>` (a set's `Place <designation> x<count>`, sketch lines' `Place <part> along sketch lines: <n>`)

## Refusals and errors

- It is from -80° up to 80°; more is refused (`the tilt is 85 degrees; it is from -80 up to 80`).
- **Refusals.** The command changes nothing when:
- `part` (`{"library", "url", "rev", "component", "config", "parameters"}`, or `{"source": "S1", "config", "parameters"}` to reuse a source, or `{"section": {"sketch", "region"}}`, a sketch's closed region as the section, [A sketch's region as a profile's section](../topics/a-sketchs-region-as-a-profiles-section.md); `part.parameters`, {option: expression}, beside `part.config`: the command's own `parameters` win for a name in both, and the cut length is `length`'s; an option of a closed table in either chooses its row as `config` does, and values no row has together are refused), `at` (below: where it goes; `at.place` `parallel`: [Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)), `rotate` (an angle: 0, 90, 180 or 270 deg on a part's side or end, any angle on a plane or a face; a number is radians), `flip` (true: the other end first), `length` (a value, or `{"bind": {"occurrence", "geometry"}, "mode": "face"/"centre"/"through", "add"}`, or to a picked face `{"mode": "to_face", "face": {"occurrence", "geometry"}, "offset"}`, [Length to a face](../topics/build-profile-assemblies.md#length-to-a-face), or `{"match": "target"}` in parallel; left out: the source's default), `mitre` (`{"angle", "cut": "new"/"existing"/"shared"/"none"}`; left out: none on a square corner, `shared` on a corner at another angle at offset 0; every cut keeps the lengths as long points and a shared one makes the outer corners meet; *Mitres* below), `tilt` (on a side: an angle from -80 to 80 deg, positive towards the target's end B; *Tilt* below), `parameters` (other source parameters), `name`, `limits` (a part that slides on another, a carriage on its rail: `{"min", "max"}`, lengths from the target's end A to the part's frame, each left out or null for its default; refused for another part; [Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)), `to` and `lie` (a member by two points, [Members by two points](../topics/build-timber-construction.md#members-by-two-points)), `along` (a member along an edge, [Members along an edge](../topics/build-timber-construction.md#members-along-an-edge)), `lines` (a member along each sketch line, [Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)), `spacing` (a set of members, with `spacing.fastener` and `spacing.fastener_count`: [Spacing sets](../topics/build-timber-construction.md#spacing-sets), [BUILD: choosing and swapping fasteners](../topics/build-choosing-and-swapping-fasteners.md)), `grade` (a member's own grade, [Lists](../topics/build-timber-construction.md#lists)), `connection` and `both_ends` (how it is joined to the profile it meets, [Connections](../topics/connections.md))

## In the reference

**Tilt.** A profile on a side can lean along its host: a brace. `tilt` (an angle, `build_place`, `build_preview`, `build_edit`; 0 or left out: square) leans it in the plane of the host's axis and the side's normal, positive towards the host's end B, negative towards end A, never across the slot. It is from -80° up to 80°; more is refused (`the tilt is 85 degrees; it is from -80 up to 80`). Only a part on a side tilts (a profile standing on the slot with an end); on an end its direction turns it, and a tilted part takes no `mitre`.

**Refusals.** The command changes nothing when:

- the role cannot go there (a panel, a connector or a fastener through `build_place`: they have `build_panel`, `build_connect` and their connector);

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Ground first component](../topics/ground-first-component.md)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › Length to a face](../topics/build-profile-assemblies.md#length-to-a-face)
- [BUILD: profile assemblies › Along sketch lines](../topics/build-profile-assemblies.md#along-sketch-lines)
- [BUILD: profile assemblies › Profiles in parallel](../topics/build-profile-assemblies.md#profiles-in-parallel)
- [BUILD: profile assemblies › Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)
- [BUILD: profile assemblies › A part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)
- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
- [BUILD: timber construction › Face sides](../topics/build-timber-construction.md#face-sides)
- [BUILD: timber construction › Members by two points](../topics/build-timber-construction.md#members-by-two-points)
- [BUILD: timber construction › Members along an edge](../topics/build-timber-construction.md#members-along-an-edge)
- [BUILD: timber construction › Spacing sets](../topics/build-timber-construction.md#spacing-sets)
- [BUILD: timber construction › Lists](../topics/build-timber-construction.md#lists)
- [BUILD: timber construction › Profiled boards](../topics/build-timber-construction.md#profiled-boards)
- [BUILD: timber construction › Frames of members](../topics/build-timber-construction.md#frames-of-members)
- [BUILD: choosing and swapping fasteners](../topics/build-choosing-and-swapping-fasteners.md)
- [A frame along sketch lines](../topics/a-frame-along-sketch-lines.md)
