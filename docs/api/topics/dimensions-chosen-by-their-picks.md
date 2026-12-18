# Dimensions chosen by their picks

`add_drawing_annotation` with `"type": "dimension"` makes the dimension its picks choose (*Annotations on drawing views*; the application's Dimension tool sends it with its Type Auto, the default):

| Picks | Makes |
|---|---|
| one circle (whole) seen end on or from the side, or one round face seen from the side | `diameter` |
| one arc | `radius` |
| one straight edge | `linear` from its `start` to its `end` (two picks of it are kept: its length) |
| one piece of a section's cut line (`on_cut`) | `linear` from the piece's `start` to its `end`, as a straight edge's |
| one or both cut lines of a round face cut along its axis (`on_cut` on a round face), or one and the face | `diameter` of the face picked whole |
| two lines along the two outlines of one round face seen from the side, either side of its axis: a straight edge along the face's axis at its radius inside the round surface (a seam, or where a round face split in pieces goes on as another face of the same cylinder; not where a flat face meets it, a slot's side), a piece of its cut line on a section, or the face itself | `diameter` of the face picked whole, written with Ø |
| two straight edges that are not parallel (on a view seen from an angle: none) | `angle` |
| any other two | `linear` |

The same pick twice is one pick, so a circle or an edge picked twice gives its own dimension, never 0 mm; two picks on one point (a circle and its own centre) are refused (`the picks lie on one point`), as are a point alone (`a point alone measures nothing`), a section's cut face picked whole, without `on_cut` (`a cut face picked whole spans its gaps`), and more than two picks (a baseline or a chain takes them). `drawing_pick` asked with neither `type` nor `want` (the Dimension tool's Auto) says whether its pick makes such a dimension alone, `"alone": true`, else `"alone": false` and `next`, the refusal's words: the application then waits for a second pick and says so, instead of placing. A linear one's `along` (unless given) follows its placing click `at`, as a sketch's dimensions do: placed above or below its picks' points (between them along x, beyond them along y) `horizontal`, beside them `vertical`, between them both ways or beyond them both ways `aligned` (square to a straight edge picked, else along the line between them); points level or plumb measure along that axis wherever it is placed; without `at`, the axis they lie further apart along; on a view seen from an angle, `aligned`. The annotation is stored as the type chosen (`linear`, `radius`, …), so files keep their form. With `series` it is a series of `linear` ones.

A dimension of a type of its own (`linear`, `angle`, `ordinate`, …) takes its picks as given, as before; the application drops a pick its tool already has (`Drawing pick: picked already`).

`drawing_snap` (*Dimension spacing*) takes such a command too and its answer says what the placing click makes, for the application's preview: `type`, `along`, and a linear one's `ends` (its picks' points on the sheet) and `direction` (what it measures along, a unit vector on the sheet).

**A curved slot's centre arc.** A `centerline` of two concentric arcs seen end on (a curved slot's sides; or an arc and a whole circle about the same centre) is the arc halfway between them, through the centres of the slot's ends, from one end's centre to the other's and run on beyond each by the ends' radius and 2.5 mm, long-dash dotted (the sides' ranges of angles taken together). Two concentric whole circles are refused (`the picks share their center`).

**Snapping points.** `drawing_pick` takes `"want": "snap"`: the nearest edge end, straight edge's middle (`"point": "center"` of the edge) or circle's or arc's centre within 3 mm of paper; with none of them there, the click's foot on the nearest centre line within 3 mm: a round face's axis seen from the side (the pick its face) or a line of a centre mark the view draws (the pick that centre), its `at` the foot, `"center_line": true` and the line first among its `items`; nothing else. The application's Line and Arc, Section View's line and Break's sides snap their clicks on a view to it. A circle or an arc seen end on that `drawing_pick` gives (any `want`) lists its centre among its `items` (`{"point"}`), where a click picks it.
