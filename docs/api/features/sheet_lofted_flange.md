# `sheet_lofted_flange`

A sheet-metal transition made directly as sheet between two sketch profiles (ducts, hoods, hoppers), with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.

A feature definition of type `sheet_lofted_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Lofted Flange](../topics/lofted-flange.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profiles` |  |  |  |  | two, each a sketch's `region` (its outer boundary) or `curves` of one sketch joined end to end; both closed or both open, on sketch planes (parallel or not). |
| `method` | value | mm | `4` | no | `press_brake` (the default) or `die_formed`. |
| `seam` |  |  |  | no | (closed profiles): where along the first profile the transition opens, a fraction of its length from its start (0 to 1); by default along the shortest line between the profiles. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "facets": 4,
    "flip": false,
    "gap": 1,
    "method": "press_brake",
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F2"
      },
      {
        "curves": [
          "c1"
        ],
        "sketch": "F4"
      }
    ],
    "rules": "F1",
    "seam": 0.25,
    "type": "sheet_lofted_flange"
  }
}
```

## In the reference

A sheet-metal transition made directly as sheet between two sketch profiles (ducts, hoods, hoppers), with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. Its rules are a `sheet_rules` uid or the rules' definition inline, as a Face's. The geometry and its conventions are in docs/sheet-metal.md.

```json
{"type":"sheet_lofted_flange","rules":"F1",
 "profiles":[{"sketch":"F2","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"},
             {"sketch":"F4","curves":["c1"]}],
 "method":"press_brake","facets":4,"seam":0.25,"gap":1,"flip":false}
```

- `profiles`: two, each a sketch's `region` (its outer boundary) or `curves` of one sketch joined end to end; both closed or both open, on sketch planes (parallel or not). They lie on the sheet's front; the rules' thickness lies behind it, outwards of a closed transition, along the surface's normals for an open one; `flip` puts it on the other side.
- `method`: `press_brake` (the default) or `die_formed`. Profiles in parallel planes that turn one way (convex; lines and arcs) are joined where they run in the same direction: a line against a line is a trapezoid, a line against a corner or an arc a triangle, a corner against an arc a cone, an arc against an arc a cone between the circles. Die formed, that smooth surface is the part (it develops exactly); press brake, each cone is cut into flat facets: `facets` per region about a corner or an arc (default 4), or `chord_tolerance` (mm: as few as keep the chords within it), not both. Other profiles (angled planes, not convex, ellipses and splines) are joined by triangles between their polylines on the press brake, and refused die formed ("a die formed transition is a smooth surface that lies flat without stretching, and these profiles have none: …; choose Press Brake to make it of flat facets").
- `seam` (closed profiles): where along the first profile the transition opens, a fraction of its length from its start (0 to 1); by default along the shortest line between the profiles. `gap` (default the rules' thickness): both profiles lose half of it each side of the seam.
- The body is `<feature>.b0`, one panel (slot 0) whose chart is the development of the neutral surface, K t behind the front (the rules' K-factor; kerf-bend rules develop at the middle, measured fold tables are refused). Faces `<feature>:lofted_front(i)`, `lofted_back(i)`, `lofted_first(i)` and `lofted_second(i)` (the walls along the profiles), `lofted_start(0)` and `lofted_end(0)` (the walls at the seam or the open ends). `sheet_state` reports the panel with a `lofted` embedding: its rulings in the body and in the chart, and its `lines`.
- The Flat Pattern (`flat_pattern`) is the chart laid in the plane touching the first ruling: its outline, the folds between facets as `bends` (each one line, its signed `angle`, `radius` 0, `allowance` 0, `up` or `down`) and, die formed, the lines where flat regions meet formed ones as `facet_lines`. The DXF writes the bends on `BEND_UP` and `BEND_DOWN` and the facet lines on `FACET_LINE`; a drawing's flat view draws them as bend lines and thin lines.
- Refused in words, with places that paint the profile or the region: a closed profile and an open one; curves that do not join; profiles that meet; the material folding over itself behind a sharp corner (the material inwards of a rectangle's corners: "put the material on the other side (Flip)…"); a blank that would overlap itself; a gap longer than a profile.

### Lofted Flange: holes, bends and the approximate development

```json
{"type":"sheet_lofted_flange","rules":"F9","bends":true,"profiles":[…]}
{"type":"sheet_lofted_flange","rules":"F1","method":"die_formed",
 "development":"triangulated","triangles":64,"profiles":[…]}
```

- **Holes and cuts.** An ordinary feature that cuts the lofted flange's body through its thickness (Hole, a cutting Extrude) keeps its sheet: the cut's walls met on the front are laid into the chart (on a flat facet exactly, by the facet's own map; elsewhere through the rulings' triangles as a spline) and taken out of it, so the Flat Pattern shows the hole where it lies laid flat (`regions`: the outline, then a loop per hole). `flat_point` maps a point of the lofted body into the drawing.
- **`bends`** (press brake; default false): each fold between facets is a bend of the rules' `bend_radius`, a cylinder tangent to the facets beside it; the facets are cut back by the setback `R tan(θ/2)` (R the front's radius: the rules' radius where the fold's inside is on the front, plus the thickness where it is on the back), the bend's ends lie where its cylinder meets the profiles' planes. Each bend lies flat at the K-factor from its inside (`radius + K t`): the Flat Pattern's `bends` carry `radius`, `allowance` (`θ (radius + K t)`), the centre line and the two `tangents`. Rules of radius 0 keep the folds sharp. Where folds meet in a point of a profile (a sharp corner's fan, a triangle against an arc) a corner relief opens there (below). Refused in words: a facet narrower than its two setbacks ("use fewer facets or a smaller bend radius"), `bends` with `die_formed`. Two arcs' region beside a closed transition's seam is then cut at one angle on both arcs (no cone fills it).
- The feature says how approximate it is ("laid flat approximately by N triangles: lengths along its edges differ from the surface's by up to … mm, across it by up to … mm"); the sheet is a triangulated pattern as Convert to Sheet Metal's (the Flat Pattern's `approximation`, its fold lines; sheet features refuse it). Profiles that do have the exact surface are made exactly, with a remark. `triangulated` with the press brake and `triangles` without it are refused in words.

### Lofted Flange: corner reliefs where bends meet in a point

```json
{"type":"sheet_lofted_flange","rules":"F9","bends":true,"relief":8,"profiles":[…]}
```

- **Where.** With `bends`, a point of a profile that is a whole side of a facet with a bend beside it (a tip: a rectangle's corner whose facets fan to an arc, a side's triangle whose tip lies on a circle, the triangles of a triangulated transition, the triangles that fill a seam's gap) gets a corner relief; bends of one radius would run into each other there.
- **The cut.** Every facet meeting the tip is cut straight across, between the points `relief` from the tip along its two edges there (laid flat, a polygon inscribed in the circle of that radius about the tip); every bend through the tip ends on the plane through the points where its two neighbours' cuts meet its tangent lines, as square to the bend as such a plane can be. The cut's walls are square to the sheet, as the profiles' are; the blank's outline runs round the relief (one loop, no hole).
- **`relief`** (mm, with `bends` only): the size; none: the rules' `corner_relief.width`. Refused in words: a relief too small for the bends at a tip ("the corner relief where these bends meet in a point is too small… Make it at least N mm", N the least size rounded up to 0.1 mm), a relief reaching past the facets and bends that meet in the point ("the corner relief is too large here…"), `relief` without `bends`, a relief that is not positive.
- **Blank and body.** The facets are cut back by their setbacks and the reliefs, each moved whole to the neutral surface; each bend lies flat at `radius + K t` from its axis between its ends. The folded body's volume is the thickness times the middle surface's area, as before.

### Lofted Flange: Sheet Cut, notches, Flange and Hem

```json
{"type":"sheet_cut","body":"F5.b0","stationary":{"feature":"F5","slot":0},
 "profiles":[{"sketch":"F7","region":"r{…}"}]}
{"type":"sheet_cut","body":"F5.b0","mode":"straight","extent":{"type":"through_all"},
 "profiles":[{"sketch":"F12","region":"r{c1}"}]}
{"type":"sheet_flange","body":"F5.b0",
 "boundary":{"panel":{"feature":"F5","slot":0},"curve":{"type":"generated","feature":"F5","slot":1400001}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},"position":"edge"}
```

- **Notches.** A cut by an ordinary feature or by Sheet Cut whose walls reach the sheet's edge changes the chart's outline: each chain of the walls' front edges from edge to edge takes the material on the side the result has none, closed along the chart's boundary on that side (from chain to chain where several cuts close one notch). Edges already on the chart's boundary are earlier cuts' and are left as they are. Refused in words: a cut whose edge neither closes nor reaches the sheet's edge, cuts that reach the edge and cross each other ("…make them one cut"), a cut that parts the sheet in pieces ("…its sheet stays one piece").
- **Sheet Cut** on a lofted flange's sheet: the lofted flange is the fixed panel (`stationary` it, or left out with `straight`); `open_bends` must be empty. Developed: each sketch lies on the front or the back of a flat facet ("the cut's sketch does not lie on the front or the back of a flat facet of the lofted flange" otherwise), its profiles are cut through the thickness at right angles to that facet. Straight: the profiles swept along the sketch's normal, as on any sheet. Either way the sheet follows the result as for an ordinary feature's cut (holes, cut-outs, notches, walls at right angles through the sheet); a cut it does not take is refused in words, never kept as an overlay. A cut across a fold onto the next facet has slanted walls there and is refused.
- **Flange and Hem** (`sheet_flange`, with or without `hem`) on a straight edge of the lofted chart (`boundary` a curve `g<1400000+>` of the lofted flange, a piece of the edge after cuts) that lies on one flat facet: the chart is laid in the facet's plane and the flange made as on a planar panel; its setback and reliefs must stay on that facet (cut through the thickness at right angles to it), so on a facet that narrows away from the edge use `position: edge` or offsets. The bends and walls are built on a strip of the facet along the edge, and what the body does not hold of them (with the wedge where the transition's wall along the profile slants off the square of the edge) is joined to it; the Flat Pattern (the lofted flange the fixed panel) lays each flange flat beside its facet, its `bends` entries with their allowance. Refused in words: an edge that is curved or not on one flat facet, a flange on several edges or a run of edges, a half open corner, a flange on the lofted flange's flanges, a setback or relief that reaches past the folds beside the edge, a bend or wall that runs into the transition, a fixed panel other than the lofted flange in the Flat Pattern. Other sheet metal features (Bend, Fold, Unfold, corners) on the sheet are still refused ("a lofted flange's sheet takes Sheet Cut, and Flange and Hem on a straight edge of a flat facet; …").
