# `replace_component`

Replaces a component with a library's component or with another component of the design, in all its occurrences or the one picked: the occurrences keep their ids, places and joints, and what named the old component's geometry goes to the replacement's. A placed Build profile replaced with a library's profile cut to length is changed as build_edit with part changes it, and stays a Build part; with anything else it is no Build part and leaves the cut list (the answer's build_part and warnings). One undo step.

A command of [Replace Component](../topics/replace-component.md). Run as `{"cmd": "replace_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `all` | boolean |  | `true` | no | Every occurrence of the component; false: the one picked |
| `base` | string |  |  | no | The folder of a relative path (refused through MCP) |
| `component` | string |  |  | no | Instead of occurrence: the component to replace (uid or name), its first occurrence |
| `library` | object |  |  | no | The replacement from a library: the library's id, its version and the component's id (as installed_libraries lists them), and a configuration row |
| `link` | boolean |  | `true` | no | With library: linked (read only), or false: a copy of its design with its history |
| `modeled_threads` | boolean |  | `false` | no | With library: its threads modeled in its bodies, as insert_component's |
| `mount_setup` | string or object |  |  | no | A mounted component's replacement without a mount setup: "later" leaves the mount to be set up, or the setup's picks {"face", "holes", "name"} as build_mount_setup's |
| `name` | string |  |  | no | The inserted replacement's name; left out: its own |
| `occurrence` | string |  |  | no | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `parameters` | object |  |  | no | With library: its options by name, as insert_component's |
| `path` | string |  |  | no | A design file instead of library (refused through MCP) |
| `structure` | one of `components`, `base` |  |  | no | How a STEP file's assembly comes in (refused through MCP, as path) |
| `with` | string |  |  | no | The replacement: another component of the design (uid or name) |

- occurrence or component, one of them; library or with, one of them.
- MCP runs it only with library, a component of a library installed in MitCad (read from this computer, never fetched), or with another component of the design; path and base read a design file and are refused, and a library that is not installed is refused: install it in MitCad first.

## Example

```json
{
  "cmd": "replace_component",
  "component": "C2",
  "library": {
    "component": "p20x20",
    "id": "example-profiles"
  }
}
```

```json
{
  "all": false,
  "cmd": "replace_component",
  "occurrence": "O3",
  "with": "C5"
}
```

## Result

component, name, replaced, removed, occurrences, references (what was re-pointed, and to what), unmatched, warnings. model_reference {"section": "Replace Component"}.

`component` (the replacement), `name` (its name now), `replaced` (the old component), `removed` (true: it went, no occurrence of it was left), `occurrences` (those that place the replacement now), `references` (each origin or pick that named the old component's geometry, in timeline order: `feature`, `feature_name`, `slot` (a joint's `a`, `b`, `origin`, `from`, `to`, `row 2 (insert): a`, `origin 1`; a joint origin's direction `a: direction`; another feature's field, `projections 1`, `plane`, `bodies 2`), `matched` (`name`, `geometry`, `order`: a mount frame [paired by order](../topics/how-mount-frames-are-paired.md), to be checked, or null: unmatched) and `message`, in words), `unmatched` (how many found no match), `inserted_name` (the replacement took the old component's name: the name it was inserted with, which `name` gives it; null otherwise, and when that name is only the old one numbered, `Bracket (1)`), `mount_setup_needed` (with `mount_setup: "later"`), `warnings`; with `modeled_threads` `cosmetic_threads` and `cosmetic_threads_message`

## In the reference

`replace_component` swaps a component for another design file, a STEP, IGES or circuit board file, a library part or another component of the design, in all its occurrences (`all`, the default) or in the one picked (This one), and keeps what held it wherever the replacement has the geometry. One undo step, `Replace Bracket with Bracket_v2` (the old component's name, then the replacement's as inserted).

```json
{"cmd": "replace_component", "occurrence": "O3", "path": "parts/Bracket_v2.mitcad",
 "base": "/project/designs"}
{"cmd": "replace_component", "occurrence": "O3", "path": "parts/HD-45.step"}
{"cmd": "replace_component", "occurrence": "O3", "path": "boards/switchover.kicad_pcb"}
```

## Also described in

- [Options of inserted components › Which components have options](../topics/options-of-inserted-components.md#which-components-have-options)
- [Geometry of other components › Sketch profiles of another component › Profile links through copies, moves, saves and replacements](../topics/geometry-of-other-components.md#profile-links-through-copies-moves-saves-and-replacements)
- [Inserting designs as components › Components inside a replaced board or design](../topics/inserting-designs-as-components.md#components-inside-a-replaced-board-or-design)
- [Joints › Joint references through copies](../topics/joints.md#joint-references-through-copies)
- [A design linked with its components › A new linked subassembly starts Flexible](../topics/a-design-linked-with-its-components.md#a-new-linked-subassembly-starts-flexible)
- [Replace Component](../topics/replace-component.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Mount frames › Origins of inserted components](../topics/mount-frames.md#origins-of-inserted-components)
- [Mount Component › Replacing Build and mounted parts](../topics/mount-component.md#replacing-build-and-mounted-parts)
- [A linked skeleton's parameters](../topics/a-linked-skeletons-parameters.md)
- [Modeled Threads of a library component](../topics/modeled-threads-of-a-library-component.md)
- [Picks on drawing views › References to a replaced component](../topics/picks-on-drawing-views.md#references-to-a-replaced-component)
- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
- [Another part for placed profiles](../topics/another-part-for-placed-profiles.md)
- [Display States](../topics/display-states.md)
