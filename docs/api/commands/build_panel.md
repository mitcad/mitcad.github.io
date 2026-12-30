# `build_panel`

Places a panel on a face or a slot frame of the frame's profiles.

A command of [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands). Run as `{"cmd": "build_panel", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | object |  |  | yes | Where it goes: a face or a slot frame of one of the frame's profiles; the fields are in the reference's Placement |
| `part` | object |  |  | yes | The panel: {"source": "S<n>", "config"} reuses a source of the design; {"library", "component", "config"} takes a component of a library installed in MitCad |
| `faces` | array of object |  |  | no | A sheet on a face: more faces it covers |
| `name` | string |  |  | no | Its name |
| `parameters` | object |  |  | no | Other source parameters by name: values or expressions |
| `thickness` | number or string | mm or rad |  | no | Its thickness, for a part whose thickness is a parameter: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

- MCP runs it with part.source, a source the design has ("S1": the library_parts query lists them), or with part.library and part.component, a component of a library installed in MitCad (the installed_libraries query lists them; read from this computer, never fetched); a library that is not installed is refused: install it in MitCad first.

## Example

```json
{
  "at": {
    "occurrence": "C1",
    "point": [
      0,
      0,
      300
    ]
  },
  "cmd": "build_panel",
  "part": {
    "source": "S3"
  },
  "thickness": 6
}
```

## Result

component, occurrence, part, mounts, bound, fits, adds. model_reference {"section": "BUILD: profile assemblies"} (its Commands and Placement).

`component`, `occurrence`, `part`, `mounts`, `bound`, `fits` (false, with `reason`, when a fixed-width sheet is too narrow or too wide), `adds` (the clamps of a surface panel); undo step `Place <designation>`

## Refusals and errors

- **Refusals.** The command changes nothing when:

## In the reference

**Refusals.** The command changes nothing when:

- the role cannot go there (a panel, a connector or a fastener through `build_place`: they have `build_panel`, `build_connect` and their connector);

## Also described in

- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [BUILD: timber construction › Sheets on a face](../topics/build-timber-construction.md#sheets-on-a-face)
- [What a placing answers of the part](../topics/what-a-placing-answers-of-the-part.md)
