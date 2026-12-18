# `sheet_punch`

Punch places a form at points of one flat face of a sheet-metal body, one form at each point: a form of the built-in library (a louver, a dimple, a knockout, a lance or a flanged hole) or a form of…

A feature definition of type `sheet_punch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch).

## Fields

The section below describes its fields.

## Example

```json
{"type":"sheet_punch","body":"F3.b0","sketch":"F9","points":["p1","p2","p3","p4"],
 "form":"louver","length":30,"width":10,"height":4,"open_side":"right",
 "angle":"90 deg","direction":"out","clearance":5,"flat":"footprint"}
{"type":"sheet_punch","body":"F3.b0","sketch":"F8","points":["p1","p2","p3","p4"],
 "form":"component","tool":"F5.b0","cutter":"F7.b0"}
{"type":"sheet_punch","body":"F3.b0","vertices":[{"body":"F3.b0","vertex":"V{…}"}],
 "form":"dimple","diameter":12,"depth":3}
```

## In the reference

Punch places a form at points of one flat face of a sheet-metal body, one form at each point: a form of the built-in library (a louver, a dimple, a knockout, a lance or a flanged hole) or a form of the user's own made as a component, as a rule a library part inserted with options, whose options are then the form's sizes. It works with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. The geometry and its conventions are in docs/sheet-metal.md.

```json
{"type":"sheet_punch","body":"F3.b0","sketch":"F9","points":["p1","p2","p3","p4"],
 "form":"louver","length":30,"width":10,"height":4,"open_side":"right",
 "angle":"90 deg","direction":"out","clearance":5,"flat":"footprint"}
{"type":"sheet_punch","body":"F3.b0","sketch":"F8","points":["p1","p2","p3","p4"],
 "form":"component","tool":"F5.b0","cutter":"F7.b0"}
{"type":"sheet_punch","body":"F3.b0","vertices":[{"body":"F3.b0","vertex":"V{…}"}],
 "form":"dimple","diameter":12,"depth":3}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `sketch` | a sketch on the front or back surface of one of its flat faces; may be left out when the points are all `vertices`: the first vertex then decides the face and the surface the forms stand out of, and `angle` turns the forms from the face's own x axis (the axis a sketch made on the face gets) |
| `points` | the sketch's points (`"p3"`) or the centres of its circles and arcs (`"c5"`), or coordinates in it (`[x, y]`): one form at each; all on the face holding the first |
| `vertices` | optional: vertices (`{"body", "vertex"}`) of bodies of the punch's component lying on the panel's front or back surface (within 0.00001 mm) and on its material: one form at each too, after the sketch's points |
| `form` | `louver`, `dimple`, `knockout`, `lance`, `flanged_hole` or `component` (a form of the user's own) |
| `tool` | with `component`, needed: the body pressed into the sheet, the form's outside, read in its own component's coordinates, standing on that component's XY plane (the face) and rising along its Z axis (out of the face, as `direction` says); its X axis is the form's length (`angle` turns it) |
| `cutter` | with `component`, optional: a body cut through the sheet as it is, in the same coordinates (a hole, a slot, a louver's opening) |
| `length`, `width` | a louver's or a lance's length (along the form, at `angle`) and width (across), on the face |
| `height` | how far a louver, a lance or a flanged hole's collar stands out of the face |
| `diameter` | a dimple's diameter on the face (its lips' virtual sharps), a knockout's disc, a flanged hole's hole (at the collar's top) |
| `depth` | how far a dimple stands out of the face (its top) |
| `draft` | a dimple's wall (default 30 degrees) or a flanged hole's collar (default 0) slanted from square to the face; a slanted collar is a countersunk form |
| `radius` | the inside radius of a dimple's bends (default: the rules' bend radius) |
| `tabs`, `tab_width`, `slot` | a knockout's tabs holding its disc (1 to 12, default 2), each tab's width on the disc's rim (default twice the thickness) and the slots' width (default the thickness) |
| `open_side` | a louver's open side, `left` (default) or `right` of its length seen from the side it stands out of |
| `direction` | `out` (default): the forms stand out of the sketch's face; `in`: out of the other surface (the face pressed in) |
| `angle` | the forms' length from the sketch's x axis (default 0) |
| `clearance` | how far every form keeps clear of the face's bends (default twice the thickness and the rules' bend radius) |
| `flat` | how the Flat Pattern draws the forms: `formed` (default: the outline on the face and the inner lines, a louver's or a lance's creases where its ends reach the top, a dimple's top, a knockout's slots, a flanged hole's hole and collar), `footprint` (the outer outline only) or `mark` (a cross at each point, along the form's axes) |

`tool`, `cutter`, `vertices` and `sketch` are left out of the saved definition when not used. A built-in form takes only its own sizes (`length`, `width`, `height` for a louver or a lance; `diameter`, `depth`, `draft`, `radius` for a dimple; `diameter`, `tabs`, `tab_width`, `slot` for a knockout; `diameter`, `height`, `draft` for a flanged hole) and needs the ones without a default; another is refused (`a dimple takes a diameter, a depth, a draft and a bend radius`). Sizes are measured on the side the form stands out of.

**The built-in forms.** The sheet keeps its thickness: each form's other surface is its standing surface offset by the thickness. A louver rises across its width from its closed side to `height` at its open side, sheared open there, and its ends ramp down to the face at 45 degrees along its length; a lance is raised whole by `height` and sheared along both long sides, its ends ramping at 45 degrees (a height below the thickness is a half-shear); a dimple's wall slants by the draft to a flat top, its bends round; a knockout cuts a ring of slots around its disc, broken by its tabs; a flanged hole is a collar of the sheet's thickness with the hole through it.

**A form of a component.** The tool body `T` is pressed in a thickness thick, as a dimple is: `T` is joined (less anything below the sheet's middle), and the region under `T`'s surface moved a thickness into the material is cut: the box under the face, from the other surface, less the air outside `T` grown by the thickness on every side (its corners sharp). The cutting body is cut as it is. Both are made once in the component's coordinates and placed at every point by the punch's frame (`u` the component's X, `v` its Y, `w` its Z). A punch of a component's form takes no sizes of its own: a change of the component's options (`set_component_parameters`) or of a parameter its bodies use changes its bodies and the punch follows, as it reads them where it is in the timeline (the component's features come before it).

**The sheet's state.** The body stays a sheet: the punch is kept in the sheet's state (`sheet_state`'s `overlays`, `{"type":"punch","feature":…, "panel":{…},"side":"front","points":[…],"u_axis":[…],"v_axis":[…], "shape":{"form":"louver",…},"flat":"formed","clearance":4,"thickness":1}`, the points and axes in the panel's chart, `side` the surface the forms stand out of) and pressed again wherever the panel lies, so Unfold, Refold, a flange, a later cut or a rules edit keep it. A component's form is kept as `"shape":{"form":"component","tool":"F5.b0","cutter":"F7.b0", "min":[-6,-6],"max":[6,6]}`: the box it covers on the face in its frame (the tool's box grown by the thickness, with the cutting body's), its footprint for the checks (edges, bends, other forms, beads) and for the Flat Pattern's `footprint`; and the punch's `outline`, where the tool meets the face (a section 0.0001 mm above it) and where the cutting body crosses the sheet's middle, as lines, arcs and circles in the form's frame (a curve of another kind as lines along it). A `sheet_fold` whose line leaves all of a punch's forms on its moving side gives the punch to the moving panel.

**The Flat Pattern.** The Flat Pattern keeps the blank flat and lists the forms (the `forms` of [flat_pattern](../topics/queries.md#flat_pattern)); the DXF draws them on the layer `FORM`, as `flat` says. A component's form draws its `outline` as `formed` (its footprint when it has no outline); `mark` is a cross of half its reach, at most 2.5 mm a side, as for the built-in forms. A sheet without forms has no `FORM` layer and an empty `forms`. A sheet shown flat (`set_flat_pattern` with `shown`) shows its forms as each punch's `flat` says: the application draws `flat_pattern`'s `forms` on the pattern's viewed surface (`frame`), as the DXF's layer `FORM` does.

**Face names:** the built-in form at the `k`-th point (from 1) has its section curves keyed from `10000 k`: a louver's or a lance's section across from `c<10000 k + 1>` (its hood), the surface under it from `+101`, its section along from `+201` and the surface under it from `+301`; a dimple's top from `+1`, the surface under it from `+501`; a flanged hole's collar from `+1`, its hole from `+501`; a knockout's `j`-th slot (from 0) from `+100 j + 1`. So the first louver's hood is `F10:side(c10001)`, the surface under it `F10:side(c10101)`. A component's form at the `k`-th point names the faces of its joined tool `<punch>:inst<2k-1>(<face>)` and those of its cut tool `<punch>:inst<2k>(<face>)`.

**Refused, in words:**

- a sketch that is not on a flat face of the sheet (`a punch's sketch must lie on a flat face of the sheet`); a vertex off every flat face of the sheet (`a punch's vertices must lie on a flat face of the sheet, on its material`) or, with sketch points, off the sketch's face;
- a point off the face, or a form running over the face's edge, a hole or a cutout (`a punched form runs off its face`); a form nearer a bend of its face than the clearance (`a punched form is too near a bend of its face`); forms over each other or a bead of the face (`punched forms overlap`);
- sizes that make no form (a louver or a lance not longer than twice its height, a louver too low to open, a dimple without a top or whose bends do not fit, too many or too wide tabs, a draft of 90 degrees or more);
- other material of the sheet in a form's way, also from a later change (`other material of the sheet lies in the way of a punched form`);
- a Fold whose bend runs through a form or between the forms of one punch;
- a form of a component without a tool body (`a form of a component needs the component's tool body`), the sheet as its own tool, the same body as tool and cutting body, a tool or cutting body given to a built-in form, sizes given to a component's form (`a form of a component takes its sizes from the component's options, not from the punch`); a tool body that does not reach its component's XY plane, covers nothing on it or cannot be pressed in (not one solid: `the form's tool body could not be pressed into the sheet: make it one solid standing on its component's XY plane`); its bodies gone from the component at the punch (`the form's tool or cutting body is no longer in its component at the punch`).

In the application: Punch, with Form From Component, its options, and vertices picked as points.
