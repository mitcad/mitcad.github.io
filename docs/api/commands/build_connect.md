# `build_connect`

Connects the members of a junction with a connector or fastener, or cuts joinery. A slot connector's fasteners go into its holes, moved along elongated ones so that their heads keep clear of each other.

A command of [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands). Run as `{"cmd": "build_connect", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `connection` | object |  |  | no | A library's connection instead of part: its connector, its screws and its holes in both profiles, for a profile's end on another's slot |
| `count` | integer |  |  | no | How many screws or nails (default 2) |
| `disconnect` | boolean |  | `false` | no | Only takes what connects them away, with its holes in both profiles |
| `end` | object |  |  | no | A post base's member end |
| `fasteners` | boolean |  | `true` | no | Its fasteners too |
| `flip` | boolean |  |  | no | A slot connector: its legs swapped between the two profiles from where the default puts them (its side wall on the other edge); build_preview's leans says which way its body leans |
| `joint` | object |  |  | no | Joinery instead of a part |
| `junction` | string |  |  | no | A junction (an id from the build_junctions query); a post base names end instead |
| `junctions` | array of string |  |  | no | More junctions connected the same way, in one undo step |
| `machining` | boolean |  | `true` | no | The holes it needs |
| `name` | string |  |  | no | Its name |
| `part` | object |  |  | no | The connector or wood fastener; left out with joint: {"source": "S<n>", "config"} reuses a source of the design; {"library", "component", "config"} takes a component of a library installed in MitCad |
| `replace` | boolean |  | `false` | no | What connects the profiles there now goes first, with its own holes; without it a connected junction is refused |
| `side` | one of `x+`, `x-`, `y+`, `y-` |  |  | no | An angle bracket's side of member a |
| `slot` | integer or one of `each` |  |  | no | A slot connector on a side with two or more slots: the slot (counted from 1 by the slot frames' numbers), or each (one connector on each slot, one undo step); left out, the first slot across the side |

- MCP runs it with part.source, a source the design has ("S1": the library_parts query lists them), or with part.library and part.component, a component of a library installed in MitCad (the installed_libraries query lists them; read from this computer, never fetched); a library that is not installed is refused: install it in MitCad first. Joinery (joint) reads no library; a connection is read from the libraries on this computer.

## Example

```json
{
  "cmd": "build_connect",
  "junction": "C5:end_a|C3:face_xp",
  "part": {
    "source": "S2"
  }
}
```

```json
{
  "cmd": "build_connect",
  "joint": {
    "kind": "half_lap"
  },
  "junction": "C7:end_b|C6:side"
}
```

```json
{
  "cmd": "build_connect",
  "connection": {
    "id": "standard-i5",
    "library": "mitcad-parts"
  },
  "junction": "C5:end_a|C3:slot_x+_1",
  "replace": true
}
```

## Result

component, occurrence, part, mounts, adds, warnings (and cuts with joint; members and count with slot each; clashes with the fasteners that still touch and their overlap in mm). model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement).

`component`, `occurrence`, `part`, `mounts`, `adds`, `warnings` (a fastener that cannot be read is left out with a warning); fasteners that still touch each other: `clashes` ([Connector fasteners kept clear](../topics/a-sketchs-region-as-a-profiles-section.md#connector-fasteners-kept-clear)); with `slot` `each` also `members` and `count`; with `joint` `component` null, `features` and `cuts`; undo step `Connect <designation>` (joinery's `Connect <kind>`)

## Refusals and errors

- **Refusals.** The command changes nothing when:

## In the reference

**Refusals.** The command changes nothing when:

- the role cannot go there (a panel, a connector or a fastener through `build_place`: they have `build_panel`, `build_connect` and their connector);

## Also described in

- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: profile assemblies › A connector's fasteners in its holes](../topics/build-profile-assemblies.md#a-connectors-fasteners-in-its-holes)
- [BUILD: profile assemblies › A connector's side and slot: Flip and Slot](../topics/build-profile-assemblies.md#a-connectors-side-and-slot-flip-and-slot)
- [BUILD: timber construction › Wood fasteners](../topics/build-timber-construction.md#wood-fasteners)
- [BUILD: timber construction › Brackets, hangers and post bases](../topics/build-timber-construction.md#brackets-hangers-and-post-bases)
- [BUILD: timber construction › Joinery](../topics/build-timber-construction.md#joinery)
- [BUILD: choosing and swapping fasteners](../topics/build-choosing-and-swapping-fasteners.md)
- [A sketch's region as a profile's section › Connector fasteners kept clear](../topics/a-sketchs-region-as-a-profiles-section.md#connector-fasteners-kept-clear)
- [A sketch's region as a profile's section › A connector's fasteners off and on](../topics/a-sketchs-region-as-a-profiles-section.md#a-connectors-fasteners-off-and-on)
- [Connections](../topics/connections.md)
- [What a placing answers of the part](../topics/what-a-placing-answers-of-the-part.md)
