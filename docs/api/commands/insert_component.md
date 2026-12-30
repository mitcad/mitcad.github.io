# `insert_component`

Inserts a library's component into the active component, linked (read only, default) or as an editable copy, with its options set by parameters and placed by transform or on a mount frame. One undo step, Insert <name>. The installed_libraries query lists the libraries and components it can name.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "insert_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `base` | string |  |  | no | The folder of a relative path (refused through MCP) |
| `config` | string |  |  | no | The configuration row of a linked design file (path) to start from (refused through MCP); a library's row is library.config |
| `copy_into_project` | boolean |  | `false` | no | A design file copied into the project first (refused through MCP) |
| `ground_first` | boolean |  | `false` | no | As the application's own inserts: a free placement (no mount) into an active component with no occurrences yet is grounded as the base, in the insert's undo step; the answer's grounded names it |
| `library` | object |  |  | no | The library's component: the library's id, its version and the component's id (as the library lists them), and a configuration row |
| `link` | boolean |  | `true` | no | Linked (read only, its bodies read again from the version recorded); false: a copy of its design with its history |
| `modeled_threads` | boolean |  | `false` | no | A library component's threads modeled in its bodies instead of thread data only (Modeled Threads); refused for a component without a cosmetic thread, which configure's modeled_threads: null says. A thread that cannot be modeled stays cosmetic: the answer's cosmetic_threads counts them, cosmetic_threads_message says it |
| `mount` | object |  |  | no | Placed by one of its mount frames instead of transform: {"frame" (one of its mount frames by its name; left out: its first), "frame_choice": "fit" (instead of frame, and the way to ask when you do not know which end goes there: the end whose thread goes with the one at the place, else the one that fits by its diameter, else the first of a kind that goes there, also when the outside of a collar with a hole is picked; the answer's mount.frame says which it took and mount.frame_choice why: by is thread, diameter, kind or first), "at": {"occurrence", "geometry" or "frame" (the name of a mount frame there, a hole's for a pin), "point", "toward"}, "rotate", "offset", "flip", "size": "by_hole" (the size of a pin, a pipe's end or a screw follows the hole: its thread, else its diameter; no size that fits leaves the size and says why in size_problem) or "by_diameter" (the same, refused when no size fits); left out: the size the options give, "size_kept" (with frame_choice and size: the names of its frames whose size stays as the options give it). The answer's mount.size says by what it was chosen (by: thread or diameter) and which hole gave it (from)}; model_reference {"section": "Mount frames"} and {"section": "Placing on a hole frame"} and {"section": "The frame that fits"}. The mount_preview query with the same fields shows the placement first |
| `name` | string |  |  | no | The component's name; default its designation |
| `parameters` | object | mm or rad |  | no | Its options by name: a number (mm or rad), true or false for a boolean, a text option's text, or an expression of this design's parameters, so that the component follows them; {} still makes a component whose options can be set later |
| `parts` | object |  |  | no | Chosen parts of a linked design file (refused through MCP) |
| `path` | string |  |  | no | A design file instead of library (refused through MCP) |
| `show_origins` | boolean |  |  | no | The new component's origin and joint origins shown; left out: hidden for a library's component, shown for a design file's |
| `transform` | array of array of number or object | mm or rad |  | no | Where it is placed; default at the origin: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |

- MCP runs it only with library, a component of a library installed in MitCad (read from this computer, never fetched); path, base, copy_into_project and parts read a design file and are refused, and a library that is not installed is refused: install it in MitCad first.

## Example

```json
{
  "cmd": "insert_component",
  "library": {
    "component": "cable-box",
    "id": "example-boxes",
    "rev": "v1.0.0"
  },
  "parameters": {
    "Lid": true,
    "Width": "120 mm"
  }
}
```

```json
{
  "cmd": "insert_component",
  "library": {
    "component": "cable-box",
    "config": "Small",
    "id": "example-boxes"
  },
  "link": false,
  "name": "Spare box",
  "transform": {
    "translation": [
      0,
      0,
      100
    ]
  }
}
```

## Result

component, occurrence, name, bodies, frames, joint and joint_name (a mount placement's), mount; with parameters also moves and refused. The configure query with library reads its options before; after it, set_component_parameters changes them and configure with component reads them.

`component`, `occurrence`, `name`, `bodies` (the new component's), `frames` (its mount frames: `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `feature` (the joint origin), `occurrence`), `joint` and `joint_name` (a mount placement's, else null), `mount` (what the placement did, as `mount_preview` answers); for a component with options (`parameters` or `config`) also `moves`, `refused` and `reused`; a link to chosen parts also `parts` (`occurrences`, `bodies`, `names`, as Linked parts of a design gives them); with `copy_into_project` also `copied`; `first` (true) when it is a free placement into an active component that had no occurrences; `grounded` (`occurrence`, `name`) when `ground_first` grounded it; with `modeled_threads` `cosmetic_threads` (how many of its threads stay cosmetic) and, with any, `cosmetic_threads_message`

## Refusals and errors

- `path` (a design file) or `library` (a library's component: `id`, `url` (left out: any installed library of that id), `rev` (a tag or a commit; left out: the newest installed), `component`, `config` (the row to start from; left out: the design's default row), `standard` (the standard it is named by when its row names several); [Library parts](../topics/component-libraries.md#library-parts)), `link` (default true: linked, read only; false: a copy of its design with its history), `transform` (default at the origin), `name` (default, linked: the design's component name, else the file's name, The names of linked components; a copy: the file's name; a library's component: its designation), `base` (directory of relative paths), `mount` (placed by a mount frame instead of `transform`, [Mount frames](../topics/mount-frames.md)), `modeled_threads` (default false; a library's component: its threads modeled, [Modeled Threads](../topics/modeled-threads-of-a-library-component.md)), `parameters` (linked with options: {option: a number (mm or rad), `true`/`false` for a boolean option (1/0), a text option's text, or an expression of this design's parameters}; `{}` still makes a component whose options can be set later; [Options of inserted components](../topics/options-of-inserted-components.md)), `config` (with `path`, linked: a row of the design's configuration table, alone (as `parameters: {}`) or with `parameters`; an unknown row is refused with the rows; not with `library`, whose row is `library.config`), `parts` (chosen parts of a design file: `occurrences`, paths from the design's root, and `bodies`, uids of its root's bodies; Linked parts of a design; with `"link": false` a copy of those parts, [Copy and Paste of bodies between designs](../topics/commands.md#paste_bodies)), `copy_into_project` (default false: a linked file outside the project copied into it first, Linked designs from outside the project), `show_origins` (the new component's origin and joint origins shown; left out: hidden for a library's component, shown for a design file's), `ground_first` (default false; the application's interactive inserts: a free placement into an active component with no occurrences yet is grounded as the base, [The first inserted occurrence grounded](../topics/the-first-inserted-occurrence-grounded.md))
- `component`, `occurrence`, `name`, `bodies` (the new component's), `frames` (its mount frames: `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `feature` (the joint origin), `occurrence`), `joint` and `joint_name` (a mount placement's, else null), `mount` (what the placement did, as `mount_preview` answers); for a component with options (`parameters` or `config`) also `moves`, `refused` and `reused`; a link to chosen parts also `parts` (`occurrences`, `bodies`, `names`, as Linked parts of a design gives them); with `copy_into_project` also `copied`; `first` (true) when it is a free placement into an active component that had no occurrences; `grounded` (`occurrence`, `name`) when `ground_first` grounded it; with `modeled_threads` `cosmetic_threads` (how many of its threads stay cosmetic) and, with any, `cosmetic_threads_message`
- Result: component, occurrence, name, bodies, frames, joint and joint_name (a mount placement's), mount; with parameters also moves and refused.

## Also described in

- [Copied features keep their names](../topics/copied-features-keep-their-names.md)
- [Queries](../topics/queries.md)
- [Drawing Only designs](../topics/drawing-only-designs.md)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Properties › Linked designs' properties](../topics/properties.md#linked-designs-properties)
- [Parameters and properties in drawings › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings.md#parameters-in-drawings-texts)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Feature definitions › combine › Join tolerance of imported designs](../topics/feature-definitions.md#join-tolerance-of-imported-designs)
- [Commands › paste_bodies](../topics/commands.md#paste_bodies)
- [Bodies › Looks and names of linked bodies](../topics/bodies.md#looks-and-names-of-linked-bodies)
- [Bodies › A copy of chosen parts of a design](../topics/bodies.md#a-copy-of-chosen-parts-of-a-design)
- [Bodies › A copy brings its library sources](../topics/bodies.md#a-copy-brings-its-library-sources)
- [Bodies › Linked designs without bodies](../topics/bodies.md#linked-designs-without-bodies)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Components and occurrences › Component commands and queries › Inserting with options, and through MCP](../topics/components-and-occurrences.md#inserting-with-options-and-through-mcp)
- [Inserting designs as components](../topics/inserting-designs-as-components.md)
- [Inserting designs as components › Inserting a design file](../topics/inserting-designs-as-components.md#inserting-a-design-file)
