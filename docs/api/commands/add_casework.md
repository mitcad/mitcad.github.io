# `add_casework`

Makes a cabinet, a box or a drawer of wooden panels in one undo step (Casework Cabinet, Box or Drawer): each panel a Box feature and a body named after the part (Left Side, Shelf 1, Back, Lid, Drawer Front, ...), joined by wood_joint features (dados, rabbets, box joints, dovetails) that grow each panel into the other part and cut the other part. Its sizes are parameters of its own in a parameter group (Cabinet1_Width, Cabinet1_Thickness, ...), which the panels and joints use: set_parameter of one updates every panel and joint. The width runs along x, the depth along y (the front at y = 0), the height along z from z = 0. Nothing stays when it is refused (in words: a size too small for the panels, a field the type does not use).

A command of [Casework](../topics/casework.md). Run as `{"cmd": "add_casework", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `depth` | number or string | mm or rad |  | yes | Outside, along y, front to back: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `height` | number or string | mm or rad |  | yes | Outside, along z: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `type` | one of `cabinet`, `box`, `drawer` |  |  | yes | cabinet: sides, top, bottom, shelves, a back and doors; box: four sides on a bottom, with a lid; drawer: a box without a lid, with a front over it and room for its slides |
| `width` | number or string | mm or rad |  | yes | Outside, along x: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `back` | one of `rabbet`, `none` |  |  | no | cabinet: a back between the sides in rabbets (default) or none |
| `back_thickness` | number or string | mm or rad |  | no | cabinet: the back's thickness (default 6 mm): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `bottom` | one of `groove`, `rabbet` |  |  | no | box or drawer: the bottom in a groove round the inside (default) or in a rabbet round the bottom edge |
| `bottom_offset` | number or string | mm or rad |  | no | box or drawer with the bottom in a groove: the groove's distance above the bottom edge (default half the thickness): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `bottom_thickness` | number or string | mm or rad |  | no | box or drawer: the bottom's thickness (default 6 mm): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `component` | boolean |  | `true` | no | In a component of its own; false: in the active component |
| `corner` | one of `box_joint`, `dovetail_through`, `dovetail_half_blind`, `rabbet`, `butt` |  |  | no | box or drawer: how the front and the back meet the sides (default box_joint) |
| `door_gap` | number or string | mm or rad |  | no | cabinet with doors or drawers: the gap round each door or drawer front (default 2 mm): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `doors` | integer |  |  | no | cabinet: 0 (default), 1 or 2 doors over the front |
| `drawers` | integer |  |  | no | cabinet: drawers stacked in the opening instead of shelves and doors (default 0, at most 20): each a drawer box between the sides less slide_clearance on each side, with a face over the front |
| `front_overlay` | number or string | mm or rad |  | no | drawer: how far the front reaches past the box on each side, at the top and the bottom (default 10 mm): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `front_thickness` | number or string | mm or rad |  | no | drawer: the front's thickness (default the panels' thickness): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `hinges` | object |  |  | no | cabinet with doors: a library's hinge placed by its first mount frame on each door's back (insert_component's library: id, url, rev, component, config), two to four per door by its height |
| `joint_depth` | number or string | mm or rad |  | no | The dados', rabbets' and grooves' depth (default a third of the thickness): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `lid` | one of `none`, `lift_off`, `hinged`, `sliding` |  |  | no | box: none (default), lift_off or hinged (a panel on top), sliding (in grooves of the sides and the back, sliding out over the lower front) |
| `lid_offset` | number or string | mm or rad |  | no | box with a sliding lid: its groove's distance below the top edge (default half the thickness): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `lid_thickness` | number or string | mm or rad |  | no | box with a lid: its thickness (default 6 mm sliding, else the panels' thickness): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `material` | string |  |  | no | Every panel's material, as set_body_material takes it (wood_birch, plywood_birch, mdf_raw, ...) |
| `name` | string |  |  | no | Its component's name (default Cabinet, Box or Drawer, made free) |
| `shelf_joint` | one of `dado`, `pins` | mm |  | no | cabinet: dado (fixed shelves, each end in a dado; default) or pins (loose shelves on pins in System 32 rows of 5 mm holes in the sides) |
| `shelves` | integer |  |  | no | cabinet: how many shelves, spaced evenly between the bottom and the top (default 2, at most 50) |
| `slide_clearance` | number or string | mm or rad |  | no | drawer, or cabinet with drawers: the room for a slide on each side (default 12.7 mm); a drawer's slides' outer faces are construction planes: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `slides` | object |  |  | no | drawer, or cabinet with drawers: a library's drawer slide placed by its first mount frame on each side of each drawer, at the front and halfway up the drawer (insert_component's library) |
| `thickness` | number or string | mm or rad |  | no | The panels' (default 18 mm a cabinet's, 10 mm a box's, 12 mm a drawer's): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "add_casework",
  "depth": 300,
  "height": 1200,
  "material": "plywood_birch",
  "shelves": 3,
  "type": "cabinet",
  "width": 800
}
```

```json
{
  "cmd": "add_casework",
  "depth": 120,
  "height": 80,
  "lid": "sliding",
  "type": "box",
  "width": 200
}
```

```json
{
  "cmd": "add_casework",
  "corner": "dovetail_half_blind",
  "depth": 450,
  "height": 150,
  "type": "drawer",
  "width": 400
}
```

## Result

type, component, occurrence, name, group, parameters (field: parameter name), panels [{name, feature, body}], joints [{feature, kind, panel, into}], pins (a cabinet's shelf-pin pattern), slides (a drawer's slide planes), features. model_reference {"section": "Casework"}.

`type`, `component`, `occurrence` (null without a component of its own), `name`, `group`, `parameters` (field: the parameter's name), `panels` (`[{name, feature, body}]`), `joints` (`[{feature, kind, panel, into}]`), `grooves` (`[{feature, name}]`), `pins` (a cabinet's shelf-pin pattern), `slides` (a drawer's slide planes), `features` (every feature made, in order); undo step `Casework Cabinet` (`Box`, `Drawer`)

## Refusals and errors

- Nothing stays when it is refused (in words: a size too small for the panels, a field the type does not use).

## In the reference

```json
{"cmd": "add_casework", "type": "cabinet", "width": 800, "depth": 300, "height": 1200,
 "shelves": 3, "material": "plywood_birch"}
{"cmd": "add_casework", "type": "box", "width": 200, "depth": 120, "height": 80,
 "corner": "box_joint", "lid": "sliding"}
{"cmd": "add_casework", "type": "drawer", "width": 400, "depth": 450, "height": 150,
 "corner": "dovetail_half_blind"}
```

The panels lie with the width along x, the depth along y (the front at y = 0, the back at y = depth) and the height along z from z = 0, each a Box on the XY plane or on a hidden construction plane offset from it by the panel's height above it. Its body is named after the part (`Left Side`, `Shelf 2`, `Lid`; in the active component, a name taken there gets ` (2)`). A Wood Joint names the panel's end face by the Box's faces (`side3` at its least x, `side1` at its most x).

## Also described in

- [Ground first component](../topics/ground-first-component.md)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [Casework](../topics/casework.md)
- [Casework › A cabinet's drawers](../topics/casework.md#a-cabinets-drawers)
- [Casework › Hinges and drawer slides](../topics/casework.md#hinges-and-drawer-slides)
