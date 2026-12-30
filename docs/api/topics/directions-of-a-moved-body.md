# Directions of a moved body

A body has two directions of its own, numbers in its component's coordinates: its [grain direction](../topics/a-bodys-grain-direction.md) and a [print orientation](../topics/a-bodys-print-orientation.md) given as a direction down. They follow the body: along the same edges of it, and the same side down, wherever a feature turns it.

| What turns the body | The directions |
|---|---|
| [`move`](../topics/feature-definitions.md#move) without `copy` | turn with it |
| [`align`](../topics/feature-definitions.md#align) | turn with it |
| [`body_transfer`](../topics/moving-items-between-components.md#body-transfers-body_transfer) | are converted with it into the other component's coordinates |
| [`reorient_design`](../topics/commands.md#what-reorient-design-rewrites) | turn with it, also those of an imported body |
| [`scale`](../topics/feature-definitions.md#scale), and what changes a body without moving it | stay |
| a `move` with `copy`, a pattern, a mirror | stay on the body; the copies have none of their own |
| a move of its component (`move_occurrence`, a joint) | stay, as the body does in its component |
| `move_to_component` into an existing component placed otherwise | are converted with the body into that component's coordinates |
| `discard_history` with `flatten`, `save_component_as_design` with `replace`, of a part placed turned | the new body's are turned as its shape is |

- **Through the timeline.** What counts is what moves the body before the marker, one feature after another. A move that is edited turns them another way; one that is suppressed, deleted or after the marker does not turn them. A feature between two moves (a print-shaped hole, a split for the print bed) sees them as they are on the body there.
- **Set after a move.** A direction that is set is as given on the body as it lies at the marker: the moves before it do not turn it again. It is on that edge of the body from then on, also when an earlier move changes.
- **Frozen bodies.** Discard History, a component copied or saved as its bodies and a derived component made from its features give the new bodies the directions as they were on the old ones, turned with the shape where the new body is in other coordinates. A copy that Save Component as Design freezes has them as they were on the body it copies, before the component's own later moves, which turn the copy too. A linked design gives its linked bodies its directions down as its own moves turned them.
- **What a new body has no name or split for.** A piece or connector part of a [split for the print bed](../topics/split-for-the-print-bed-split_for_bed.md) has the direction it took from the body that was split as its own once it is such a new body: the split is gone. A [print bed face](../topics/print-bed-faces.md) is kept by its new name; a linked body of a component replaced by a link has it as a direction instead, the face's outward normal, and so has a body on which no face has the name (the face is in pieces since).
- **Designs saved before.** A design saved by a MitCad without this shows the directions it showed, whatever moved their bodies. The first edit keeps them as directions that follow the body from there; a print-shaped hole made before a move then points away from the side that is down on the body as it lay there. (A piece of a split for the print bed whose body lies on a print bed face takes its own moves at once.)

The design file keeps `grain` and `print_down` as the body lay before the features that move it, and lists the bodies that such a feature moves at its top level: `"directions_before_moves": {"F2.b0": ["grain", "print_down"]}`. A direction of such a body that is not listed was saved by a MitCad without this. A MitCad without this opens the design with a warning and shows the directions as they are kept, not turned.
