# `insert_component`

Inserts a library's component into the active component, linked (read only, default) or as an editable copy, with its options set by parameters and placed by transform or on a mount frame. One undo step, Insert <name>. The installed_libraries query lists the libraries and components it can name.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "insert_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `base` | string |  |  | no | The folder of a relative path (refused through MCP) |
| `config` | string |  |  | no | The configuration row of a linked design file (path) to start from (refused through MCP); a library's row is library.config |
| `copy_into_project` | boolean |  | `false` | no | A design file copied into the project first (refused through MCP) |
| `library` | object |  |  | no | The library's component: the library's id, its version and the component's id (as the library lists them), and a configuration row |
| `link` | boolean |  | `true` | no | Linked (read only, its bodies read again from the version recorded); false: a copy of its design with its history |
| `mount` | object |  |  | no | Placed by one of its mount frames instead of transform: {"frame", "at": {"occurrence", "geometry", "point", "toward"}, "rotate", "offset", "flip"}; model_reference {"section": "Mount frames"}. The mount_preview query with the same fields shows the placement first |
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

`component`, `occurrence`, `name`, `bodies` (the new component's), `frames` (its mount frames: `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `feature` (the joint origin), `occurrence`), `joint` and `joint_name` (a mount placement's, else null), `mount` (what the placement did, as `mount_preview` answers); with `parameters` also `moves` and `refused`; with `copy_into_project` also `copied`

as without, plus `moves` and `refused`

`reused` true: another occurrence of the component of the same source, version and values (bound values compared by expression; with `name`, only one of that name)

as without, plus `parts` (below)

## Refusals and errors

- **How it is made.** A component inserted with `parameters` (with `library` or with `path`, linked; a copy has the design's own parameters and is refused) is made by a `derived_part` feature, the feature BUILD's parts have: the design keeps the source's design in `library_sources` (a linked file's as a source with an empty `library` and its `path`), and the part evaluates it in the row `config` (else the default row) with the `parameters` at recompute.
- `path` or `library` (Component libraries), `link` (default true), `transform`, `name`, `base` (directory of relative paths), `mount` (placed by a mount frame instead of `transform`, Mount frames), `parameters` (linked with options, Options of inserted components), `config` (with `path`, linked: a row of the design's configuration table, alone or with `parameters`; an unknown row is refused with the rows; not with `library`, whose row is `library.config`), `copy_into_project` (default false: a linked file outside the project copied into it first, Linked designs from outside the project)
- `component`, `occurrence`, `name`, `bodies` (the new component's), `frames` (its mount frames: `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `feature` (the joint origin), `occurrence`), `joint` and `joint_name` (a mount placement's, else null), `mount` (what the placement did, as `mount_preview` answers); with `parameters` also `moves` and `refused`; with `copy_into_project` also `copied`
- as without, plus `moves` and `refused`
- Result: component, occurrence, name, bodies, frames, joint and joint_name (a mount placement's), mount; with parameters also moves and refused.

## In the reference

- A `transform` is 3 or 4 rows of 4 numbers (a 4x4 matrix ends with `[0, 0, 0, 1]`), or `{"translation": [x, y, z], "rotation": {"axis": [x, y, z], "angle": a}}` (both optional; the rotation about the origin comes first). The same in `create_component`, `set_occurrence_transform`, `copy_occurrence`, `paste_new`, `insert_component`, `insert_board` and `pose_occurrence`'s `by`.

```json
{"cmd": "insert_component",
 "library": {"id": "shelves", "url": "...", "rev": "v1.0.0", "component": "shelf-board", "config": "Standard"},
 "parameters": {"Length": "Shelf_W - 2 * Wall", "Color": "Color"}}
```

- **How it is made.** A component inserted with `parameters` (with `library` or with `path`, linked; a copy has the design's own parameters and is refused) is made by a `derived_part` feature, the feature BUILD's parts have: the design keeps the source's design in `library_sources` (a linked file's as a source with an empty `library` and its `path`), and the part evaluates it in the row `config` (else the default row) with the `parameters` at recompute. A change of a parameter the values use recomputes that part only; the design needs no library to open. The component is linked (read only, `link.feature` is the derived part) and has the source's mount frames as joint origins on the part's frames (`F7:mount(name)`), so that they follow its options; `insert_component` with `parameters: {}` gives a component that can take options later. `derived_part.parameters` is the same field: a value may be a number (mm or rad), a text (a text option's, `'Black'`) or any expression, in the source's parameter's unit.

```json
{"cmd": "insert_component", "path": "board.mitcad", "base": "/project/designs",
 "parts": {"occurrences": ["Bracket:1", "Frame:1/Chip:1"], "bodies": ["F3.b0"]}}
```

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Saving a component as a design](../topics/saving-a-component-as-a-design.md)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
- [A design with components cut to length offers its length too](../topics/a-design-with-components-cut-to-length-offers-its-length-too.md)
- [One part of a library design inserted alone](../topics/one-part-of-a-library-design-inserted-alone.md)
- [Designs without bodies linked for their sketches and construction geometry](../topics/designs-without-bodies-linked-for-their-sketches-and-construction-geometry.md)
- [Saving an assembly as a single body](../topics/saving-an-assembly-as-a-single-body.md)
- [A new linked subassembly starts Flexible](../topics/a-new-linked-subassembly-starts-flexible.md)
- [Copies' looks and body names of a linked design](../topics/copies-looks-and-body-names-of-a-linked-design.md)
- [Casework's hinges and drawer slides](../topics/caseworks-hinges-and-drawer-slides.md)
- [Copied features keep their names](../topics/copied-features-keep-their-names.md)
- [Skeletons with bodies linked whole: names, ids, sketches](../topics/skeletons-with-bodies-linked-whole-names-ids-sketches.md)
- [A plain link that starts to bring a skeleton's sketches](../topics/a-plain-link-that-starts-to-bring-a-skeletons-sketches.md)
- [Old plain links and chosen parts linked whole again take a skeleton's sketches](../topics/old-plain-links-and-chosen-parts-linked-whole-again-take-a-skeletons-sketches.md)
- [Systems on mount frames and grid boards edge to edge](../topics/systems-on-mount-frames-and-grid-boards-edge-to-edge.md)
- [Copy and Paste of bodies between designs](../topics/copy-and-paste-of-bodies-between-designs.md)
- [A design without components linked in a row says its row](../topics/a-design-without-components-linked-in-a-row-says-its-row.md)
- [A design without components linked in a row keeps its sketches](../topics/a-design-without-components-linked-in-a-row-keeps-its-sketches.md)
