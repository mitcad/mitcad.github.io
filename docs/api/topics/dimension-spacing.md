# Dimension spacing

A dimension placed on a drawing's view, or dragged, snaps to the spacing of the dimension placed before it in the drawing and to multiples of it, so that dimensions stacked beside a view lie evenly apart; no grid and no setting. The `drawing_snap` query works it out; the commands still place exactly where they are told, so the application asks it with the command its click or drag would run and runs that command with the answer's place.

What is spaced, in paper mm, by the kind of dimension (`family`):

- `line`: a linear or ordinate dimension's line, and a diameter's or a radius' line across a round face seen from the side: its distance beyond its view's box on the side it lies. The multiples are counted from the box: one, two, three spacings out.
- `arc`: an angle's arc radius from the corner.
- `leader`: a radius' or diameter's text on a leader: its reach beyond the circle.

The spacing comes from the dimension of the same family with the highest id in the drawing that was placed by hand (its `line_offset`, or a leader's `text_offset`, set; a drag leaves out the one dragged). It is that dimension's distance from the one stacked inside it on the same side of its view (a parallel line nearer the box, an arc or a leader about the same point), else its whole distance: three dimensions placed evenly give their step, not the outermost one's distance. A place snaps when it lies within 4 mm of paper (and half a spacing) of a multiple, else it stays where it is. The first dimension of a drawing has nothing to snap to.

| Query | Fields | Result |
|---|---|---|
| `drawing_snap` | `command`: an `add_drawing_annotation` with its `at`, or an `edit_drawing_annotation` with its `move`; `free` (false): placed as given, only the result's description | `at` (a new one) or `move` (a drag): the snapped place, or the one given; `snapped`; `line_offset` and `text_offset` that place gives; `family` and `beyond` (its distance as its family measures it, when it has one); when snapped `spacing`, `multiple` and `from` (the dimension the spacing came from). A note's, a datum label's or a frame's drag (*Leader angles*, below): `move`, `snapped`, `text_offset`, and when snapped `angle`. What else is no dimension (a table, a line drawn outside the model; a note's placing click) gets the place given and `"snapped": false`. Another command is refused |

Class: the model's.

**Leader angles**. A drag of a note's text, a datum label's square or a feature control frame (`edit_drawing_annotation` with `move`) snaps in `drawing_snap` so that its leader runs at a multiple of 45 degrees (0, 45, 90, … 315, counter-clockwise from the sheet's x) when it would run within 4 degrees of one, its length kept: a note's leader from its arrow to its shoulder, a frame's from its arrow to the side of the frame it leaves, a datum's from its triangle's apex to the side of its square it meets (*Annotations on drawing views*). `free`: as dragged. The answer's `angle` is the snapped one. A hole callout's drag also returns `preview` when the callout can be drawn. Its `group` has the same items as in the drawing's `groups` and its `box` gives the bounds in sheet millimetres. The group is laid out after applying the answer's `move`, with or without a snap.
