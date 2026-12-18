# `sheet_punch`

`sheet_punch` places a form of the built-in library at points of one flat face of a sheet-metal body: a louver, a dimple, a knockout, a lance or a flanged hole, one at each point, with `add_feature`…

A feature definition of type `sheet_punch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Punch](../topics/punch.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": "90 deg",
    "body": "F3.b0",
    "clearance": 5,
    "direction": "out",
    "flat": "footprint",
    "form": "louver",
    "height": 4,
    "length": 30,
    "open_side": "right",
    "points": [
      "p1",
      "p2",
      "p3",
      "p4"
    ],
    "sketch": "F9",
    "type": "sheet_punch",
    "width": 10
  }
}
```

## In the reference

`sheet_punch` places a form of the built-in library at points of one flat face of a sheet-metal body: a louver, a dimple, a knockout, a lance or a flanged hole, one at each point, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. The geometry and its conventions are in docs/sheet-metal.md.

```json
{"type":"sheet_punch","body":"F3.b0","sketch":"F9","points":["p1","p2","p3","p4"],
 "form":"louver","length":30,"width":10,"height":4,"open_side":"right",
 "angle":"90 deg","direction":"out","clearance":5,"flat":"footprint"}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `sketch` | a sketch on the front or back surface of one of its flat faces |
| `points` | the sketch's points (`"p3"`) or the centres of its circles and arcs (`"c5"`), or coordinates in it (`[x, y]`): one form at each; all on the face holding the first |
| `form` | `louver`, `dimple`, `knockout`, `lance` or `flanged_hole` |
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

A form takes only its own sizes (`length`, `width`, `height` for a louver or a lance; `diameter`, `depth`, `draft`, `radius` for a dimple; `diameter`, `tabs`, `tab_width`, `slot` for a knockout; `diameter`, `height`, `draft` for a flanged hole) and needs the ones without a default; another is refused ("a dimple takes a diameter, a depth, a draft and a bend radius"). Sizes are measured on the side the form stands out of.

The sheet keeps its thickness: each form's other surface is its standing surface offset by the thickness. A louver rises across its width from its closed side to `height` at its open side, sheared open there, and its ends ramp down to the face at 45 degrees along its length; a lance is raised whole by `height` and sheared along both long sides, its ends ramping at 45 degrees (a height below the thickness is a half-shear); a dimple's wall slants by the draft to a flat top, its bends round; a knockout cuts a ring of slots around its disc, broken by its tabs; a flanged hole is a collar of the sheet's thickness with the hole through it. The body stays a sheet: the punch is kept in the sheet's state (`sheet_state`'s `overlays`, `{"type":"punch","feature":…,"panel":{…}, "side":"front","points":[…],"u_axis":[…],"v_axis":[…],"shape":{"form": "louver",…},"flat":"formed","clearance":4,"thickness":1}`, the points and axes in the panel's chart, `side` the surface the forms stand out of) and pressed again wherever the panel lies, so Unfold, Refold, a flange, a later cut or a rules edit keep it; a `sheet_fold` whose line leaves all of a punch's forms on its moving side gives the punch to the moving panel. The Flat Pattern keeps the blank flat and lists the forms (`flat_pattern`'s `forms`: `feature`, `form`, `flat`, `direction` `up` when the forms stand out of the viewed side, `points` and `curves` as lines, arcs and circles in flat coordinates); the DXF draws them on the layer `FORM`, as `flat` says. A sheet without forms has no `FORM` layer and an empty `forms`.

**Face names:** the form at the `k`-th point (from 1) has its section curves keyed from `10000 k`: a louver's or a lance's section across from `c<10000 k + 1>` (its hood), the surface under it from `+101`, its section along from `+201` and the surface under it from `+301`; a dimple's top from `+1`, the surface under it from `+501`; a flanged hole's collar from `+1`, its hole from `+501`; a knockout's `j`-th slot (from 0) from `+100 j + 1`. So the first louver's hood is `F10:side(c10001)`, the surface under it `F10:side(c10101)`.

**Refused, in words:** a sketch that is not on a flat face of the sheet ("a punch's sketch must lie on a flat face of the sheet"); a point off the face, or a form running over the face's edge, a hole or a cutout ("a punched form runs off its face"); a form nearer a bend of its face than the clearance ("a punched form is too near a bend of its face"); forms over each other or a bead of the face ("punched forms overlap"); sizes that make no form (a louver or a lance not longer than twice its height, a louver too low to open, a dimple without a top or whose bends do not fit, too many or too wide tabs, a draft of 90 degrees or more); other material of the sheet in a form's way, also from a later change ("other material of the sheet lies in the way of a punched form"); a Fold whose bend runs through a form or between the forms of one punch.

Forms of the user's own made as components (a library part with options as a rule), vertices as points and the forms on the on-screen Flat Pattern: [Punch: forms of components and vertices as points](../topics/punch-forms-of-components-and-vertices-as-points.md).
