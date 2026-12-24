# `sheet_cut`

Sheet Cut removes material of a sheet-metal body through its thickness.

A feature definition of type `sheet_cut` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_cut](../topics/feature-definitions.md#sheet_cut).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `developed` |  |  |  | no | (the default; Type Profiles): closed regions of sketches cut through the sheet with the named bends developed, so the cut follows the material across bends; |
| `straight` |  |  |  |  | (Type Straight): an extrusion's cut, the profiles swept along the sketch's normal and cut from the folded sheet; |
| `plane` |  |  |  |  | (Type To Plane): the free ends of flat faces trimmed to a plane; |
| `projected` |  |  |  |  | (Type Projected): the profiles projected along the sketch's normal onto the folded sheet and cut there square to the material ([Sheet Cut: Projected](../topics/insert-sheet-parts.md#sheet-cut-projected)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "open_bends": [
      {
        "feature": "F4",
        "slot": 0
      }
    ],
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F8"
      }
    ],
    "stationary": {
      "feature": "F3",
      "slot": 0
    },
    "type": "sheet_cut"
  }
}
```

## In the reference

Sheet Cut removes material of a sheet-metal body through its thickness. Its `mode` (the panel's Type) is one of four:

- `developed` (the default; Type Profiles): closed regions of sketches cut through the sheet with the named bends developed, so the cut follows the material across bends;
- `straight` (Type Straight): an extrusion's cut, the profiles swept along the sketch's normal and cut from the folded sheet;
- `plane` (Type To Plane): the free ends of flat faces trimmed to a plane;
- `projected` (Type Projected): the profiles projected along the sketch's normal onto the folded sheet and cut there square to the material ([Sheet Cut: Projected](../topics/insert-sheet-parts.md#sheet-cut-projected)).

```json
{"type":"sheet_cut","body":"F3.b0","stationary":{"feature":"F3","slot":0},
 "open_bends":[{"feature":"F4","slot":0}],
 "profiles":[{"sketch":"F8","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `mode` | `developed` (default), `straight`, `plane` or `projected` |
| `profiles` | closed regions of sketches (`developed`: of one or several sketches; `straight` and `projected`: of one sketch) |
| `stationary` | `developed`, needed: the flat panel that stays fixed while the bends are developed |
| `second_stationary` | `developed`, optional, saved only when set: a second flat panel cut from the same profiles |
| `open_bends` | `developed`: the bends developed for the cut (bends already open stay open) |
| `extent` | `straight` and `projected`, needed: `{"type": "distance", "distance": d}`, `{"type": "through_all"}` or `{"type": "symmetric"}` |
| `flip` | `straight` and `projected`: sweep against the sketch's normal; `plane`: take away the other side of the plane |
| `plane` | `plane`, needed: an origin or construction plane or a planar face |
| `panels` | `plane`, needed: the flat faces to trim, at least one, each once |
| `surface` | `projected`: the surface the profiles meet, `front` (default), `middle` or `back` |

Refused for every mode by the definition's check, in words: no profiles (`no profiles selected`) outside the mode `plane`; a `plane` or `panels` outside it (`only a sheet cut to a plane names a plane and faces to trim`).

#### Sheet Cut: a developed cut across bends

Each profile's sketch lies on the `stationary` panel or on any plane parallel to it: in front of it, behind it, inside the material or between two walls (`sketch_parallel_map`). Its profiles are projected along the panel's normal into the panel's chart, the same map a sketch on the face has, so a cut from a parallel plane takes exactly what the same profiles drawn on the face take, across bends too; moving the sketch's plane along the normal (an offset edit) leaves the cut as it is. A sketch not parallel to the face is refused: `the cut's sketch is not parallel to the face it cuts: draw it on that face or on a plane parallel to it`. A region whose key a sketch edit removed resolves as for extrusions, to all pieces of a region the edit split, with a warning ([Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change)). Regions may have holes, and several contours may overlap.

The listed `open_bends` are developed while `stationary` stays fixed. Every chart developed into that plane is trimmed in one operation whose seams are the registered ports, so a contour crossing a tangent line splits both sides of the seam at the same axial position, and a strip can keep several material pieces under one bend identity. A contour ending exactly on a tangent line removes material on one side only: that interval stops being a seam and becomes a free edge of the other side, also at the seam of a bend that is not developed, when the panel's boundary keeps one stretch of it. The input configuration is then restored: charts keep their coordinates, so the cut is folded with the material and survives a later Unfold or Refold, rule edits and sketch edits that change which seams it crosses. The Flat Pattern, Unfold and Refold follow a developed cut. Fragments of one boundary curve get distinct `piece` numbers ordered by their midpoints.

**A second face.** `second_stationary` names a second flat panel, such as the other flange of a U-channel. The same profiles are projected onto it along its normal and cut there after the first face, in the second panel's developed plane. Each bend of `open_bends` is developed with the face nearer to it through the sheet's seams (counted in material domains crossed; the first face on a tie or when neither reaches it, `bends_by_panel`), so a channel's flanges each open the bend that joins them to the web. Every sketch must be parallel to both faces. Refused:

- the same panel twice (`the sheet cut's two faces are the same face`);
- two faces in one plane (`the sheet cut's two faces lie in one plane: one of them cuts both`);
- a first face's cut that takes the second face away (`the cut on its first face takes away its second face whole`);
- a second face on a lofted flange's sheet (`a sheet cut on a lofted flange's sheet cuts one face: a second face is not taken`);
- `second_stationary` with the modes `straight` and `plane`.

Profiles that reach one face only warn `the cut profiles do not reach the material of one of its two faces`.

**Pieces and removed domains.** A domain the profiles cover completely is removed with its ports; a removed bend also loses its record and its open state, so a later Unfold or Refold of it fails (`not a bend of this sheet`). When the cut disconnects the material, every connected piece becomes a body with its own sheet state (its charts, ports, bends, open bends and lineage): the first piece in geometric order (centre of mass, then the lower corner of the bounding box) keeps the body's id, the others become the Cut's bodies `F<cut>.b0`, `F<cut>.b1`, … in the same component. A Flat Pattern item stays with the original body id.

**Refused** (besides the above): no `stationary` (`a developed sheet cut names its stationary panel`); an `extent` or `flip` (`a developed sheet cut goes through the material; it has no extent or flip`); a cut that reaches a seam to material that is not developed (`the cut reaches the seam between … and …; open that bend for it`, or `open the bend between them`); profiles removing all material (`the cut removes all material of the sheet`). Profiles that touch no material warn `the cut profiles do not reach the sheet material`.

Each copy removes what the original removed, in the walls and in the bends; a mirror about a channel's mid-plane carries a one-flange cut onto the other flange; the sheet stays valid and the Flat Pattern holds every copy's cutout at the original's developed size, also after a reopen.

#### Sheet Cut: Straight

With `"mode": "straight"` the cut is an extrusion's: the profiles of one sketch, anywhere, swept along the sketch's normal (`"flip": true` against it) from the sketch's plane as far as `extent`, are cut from the folded sheet. It has no `stationary`, `second_stationary` or `open_bends`.

```json
{"type":"sheet_cut","body":"F3.b0","mode":"straight","extent":{"type":"through_all"},
 "flip":true,"profiles":[{"sketch":"F7","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
{"type":"sheet_cut","body":"F3.b0","mode":"straight","extent":{"type":"symmetric"},
 "profiles":[{"sketch":"F6","region":"r{c1}"}]}
```

- `distance` and `through_all` sweep to one side of the sketch's plane (`flip` chooses which). `through_all` reaches past the sheet's bounding box projected on the sketch's normal: past its farthest point by a quarter more and 1 mm, at least 1 mm off the plane.
- `symmetric` sweeps through all on both sides of the sketch's plane, each side by the rule of `through_all`, so one sketch between two walls (a channel's flanges, a bracket's or a tube's sides), in their middle or not, cuts both. `flip` makes no difference to it; the application neither shows nor saves it.
- The copies a pattern or mirror makes, one by one or cut at once, take the same rule from the copy of the sketch's plane: a pattern of a symmetric cut repeats the holes in both walls. A pattern whose copies are all of one straight `sheet_cut` cuts the copies clear of the bends' seams in one operation and the others one by one after them: the same result as one copy after another.

Where the result is still the sheet's material changed through its thickness, the domains are re-derived from it as for an ordinary feature. Where the cut crosses a bend or an inclined panel its walls follow the sweep, which the domains cannot hold: the cut is kept in `sheet_state.overlays` (its profiles, frame, direction, extent with the sweep's `start` and `end`, and the volume it removed) and is cut again from the solid every later sheet feature rebuilds. A rebuild in which it would remove more material than it did (material added later in its way) is refused (`<cut> would also change material added after it (… mm3 more)`). Unfold, Refold, Fold, Bend and the Flat Pattern of a sheet with such a cut are refused, as its developed form does not exist (`<the operation> needs the sheet's developed form, which <cut> does not have (a straight cut through a bend or an inclined panel)`); the overlays of a Punch and a Bead keep the developed form.

Refused: no extent (`a straight sheet cut needs an extent`); a `stationary`, `second_stationary` or `open_bends` (`a straight sheet cut opens no bends and holds no panel`); profiles of several sketches (`a straight sheet cut's profiles lie in one sketch`); a distance not above zero (`a straight sheet cut's distance must be positive`); a cut that leaves several pieces (`the straight cut leaves <n> pieces of the sheet`).

#### Sheet Cut: on a lofted flange's sheet

```json
{"type":"sheet_cut","body":"F5.b0","stationary":{"feature":"F5","slot":0},
 "profiles":[{"sketch":"F7","region":"r{…}"}]}
{"type":"sheet_cut","body":"F5.b0","mode":"straight","extent":{"type":"through_all"},
 "profiles":[{"sketch":"F12","region":"r{c1}"}]}
```

On the sheet of a [sheet_lofted_flange](../topics/feature-definitions.md#sheet_lofted_flange) the lofted flange is the fixed panel (`stationary` names it, also when it comes from a pick of any of its front or back faces: [sheet_reference](../topics/queries.md#sheet_reference); left out with `straight`), and `open_bends` must be empty. A developed cut's sketch lies on the front or the back of a flat facet (else refused: `the cut's sketch does not lie on the front or the back of a flat facet of the lofted flange`), and its profiles are cut through the thickness at right angles to that facet. A straight cut sweeps the profiles along the sketch's normal, as on any sheet. Either way the sheet follows the result as for an ordinary feature's cut (holes, cut-outs, notches, walls at right angles through the sheet; the notch rules are in the `sheet_lofted_flange` entry, "Lofted Flange: holes, cuts and notches"); a cut the sheet does not take is refused in words, never kept as an overlay. A cut across a fold onto the next facet has slanted walls there and is refused. A second face is not taken (see "A second face" above).

#### Sheet Cut: on a contour roll's sheet

```json
{"type":"sheet_cut","body":"F3.b0","stationary":{"feature":"F3","slot":0},
 "profiles":[{"sketch":"F6","region":"r{c1}"}]}
{"type":"sheet_cut","body":"F3.b0","mode":"straight","extent":{"type":"through_all"},
 "profiles":[{"sketch":"F8","region":"r{c1}"}]}
```

On the sheet of a [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll) of its own (not joined to a sheet's edge) the roll is the fixed panel (`stationary` names it, as a pick of its front or back face gives it; left out with `straight`). The sheet follows the cut as a lofted flange's does: the body is the cut's result, and the cut's walls met on the front are laid into the rolled blank by the chart's map (a straight edge as a line, others as a spline), so [flat_pattern](../topics/queries.md#flat_pattern) and `export_flat_pattern_dxf` show them. Holes and cuts of ordinary features through the roll's thickness (Hole, a cutting Extrude) are taken the same way.

- A developed cut's sketch lies on the front or the back plane of a flat region of the roll, where a line of the profile lies at right angles to the axis (along a path, to the path's plane); its profiles are cut through the thickness at right angles to it. A sketch on a curved region is wrapped onto it ("Sheet Cut: on a contour roll's curved regions" below); a sketch on neither is refused.
- `open_bends` names arcs of the roll's profile the cut crosses ([Across Bends on a lofted flange or a contour roll](../topics/sheet-process-profiles.md#across-bends-on-a-lofted-flange-or-a-contour-roll)); a second face and a `stationary` of another feature are refused (`… cuts the roll: pick a face of the roll`).
- The cut's walls run through the thickness at right angles to the sheet (0.01 mm), else `a cut in a contour roll's sheet runs through its thickness at right angles to it: this one is slanted, or does not go through`; a cut that adds material, parts the sheet or takes it all is refused in words.

#### Sheet Cut: on a contour roll's curved regions

A developed `sheet_cut` on a contour roll of its own also takes a sketch on a curved region of the roll: the cylinder a line of the profile along the axis turns into, or the cone a slanted line turns into (a roll about an axis; along a path only the flat regions). The sketch lies on a plane touching that region's front or back along one of its lines within the roll's turn, or on that curved face itself (a sketch on a cylindrical or conical face, whose surface is the region's). Each region of the profile is wrapped onto the touched surface as an emboss's wrap lays it (lengths and angles on the surface the sketch's: a cone by its development laid against it along the touching line), sunk through the thickness and a little past it along the surface's normals and raised a little out of it, so its walls are square to the sheet; the sheet is re-derived from the result as for any cut (the front edges laid into the blank by the roll's map).

- A profile that reaches past its region (onto an arc of the profile) without that arc in `open_bends` is refused: `the cut reaches past the curved region of the contour roll its sketch lies on: …`; with it, the cut is carried across ([Across Bends on a lofted flange or a contour roll](../topics/sheet-process-profiles.md#across-bends-on-a-lofted-flange-or-a-contour-roll)).
- A sketch on neither a flat nor a curved region: `the cut's sketch does not lie on the front or the back of the contour roll: draw it on a flat region (…), on a plane touching a curved region (…) along one of its lines, or on that curved face`.
- A straight cut through a curved region is slanted to the sheet and refused as on the flat regions.
- `open_bends` on a lofted flange's sheet names folds the cut crosses ([Across Bends on a lofted flange or a contour roll](../topics/sheet-process-profiles.md#across-bends-on-a-lofted-flange-or-a-contour-roll)). A roll joined to a sheet's edge takes cuts on the roll and on the sheet's flat faces together ([A contour roll joined to a sheet: its cuts](../topics/sheet-process-profiles.md#a-contour-roll-joined-to-a-sheet-its-cuts)).

#### Sheet Cut: To Plane

```json
{"type":"sheet_cut","body":"F3.b0","mode":"plane","plane":"F8",
 "panels":[{"feature":"F4","slot":0},{"feature":"F5","slot":0}]}
```

Mode `plane` trims the free ends of flat faces (panels) of a sheet to a plane: `plane` is an origin or construction plane or a planar face, `panels` the faces to trim, and the material on the side the plane's normal points to is taken away (`"flip": true`: the other side). It trims only the free ends of planar panels.

Each panel is cut along one straight line of its chart, so its cut wall stands at right angles to its material, and the line lies where the plane meets the surface that reaches further past it: both the front and the back keep to the plane's kept side. On a wall inclined to the plane one surface's edge lies on the plane and the other's is short of it by the thickness times the cosine of the angle between the wall and the plane's normal (a 1 mm wall at 70 degrees to a horizontal plane: 0.342 mm); a wall at right angles to the plane is cut on the plane on both surfaces. The cut is an edit of the panel's chart, as a developed cut's, so the sheet stays valid, later sheet features work on it, and the Flat Pattern holds the trimmed outline. Editing the plane (a construction plane's offset) moves the cuts.

Refused in words by the definition's check: `profiles`, `stationary`, `second_stationary`, `open_bends` or an `extent` (`a sheet cut to a plane takes no profiles, fixed face, bends or extent`); no plane (`a sheet cut to a plane needs its plane`); no panels (`a sheet cut to a plane needs the flat faces to trim`); a panel twice (`a face to trim is selected more than once`). Refused when it is built, with the face painted: a plane whose taken side reaches the panel's bend (`the plane would cut into the bend of a selected face; Sheet Cut to a plane trims only the free ends of flat faces, so pick a plane that leaves the bend whole, or turn Flip to keep the bend's side of it`) or a seam to another panel (`the plane would cut where a selected face joins the rest of the sheet; Sheet Cut to a plane trims only the free ends of flat faces`), and a plane that would leave a panel nothing, such as a panel parallel to the plane past it or through its thickness (`the plane would remove a selected face whole; Sheet Cut to a plane trims only the free ends of flat faces, so turn Flip to keep the face's side of the plane, or pick another plane`). A panel the plane does not reach, or one parallel to it on its kept side, stays as it is with a warning (`the plane does not reach the material of a selected face; it stays as it is`, `a selected face lies parallel to the plane on its kept side; it stays as it is`).

The command: Sheet Cut's Type To Plane.
