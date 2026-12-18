# Curve on Face over several faces through copies, moves, saves and replacements

Follows *Curve on Face across several faces*. A `curve_on_face`'s further `faces` go through the edits of the design as its `face` does, each the same way, so the curve keeps lying on all of them and a Sweep, Loft or Pipe along it still builds:

- **Paste New** of the component holding the body and the curve: both `face` and every entry of `faces` name the copy's body and its faces; of a component whose curve reads another component's body through `links`: the faces stay that body's, seen from the copy's occurrence.
- **Move Features into a Component** (`move_to_component`, a new component or an existing one placed the same way): the faces keep their names; a body moved along stays the curve's own, a linked one is seen from the new component. An existing destination placed differently is refused, as for a one-face curve, saying that the curve cannot yet keep its geometry between placements.
- **Save Component as Design**: a body inside the saved component is kept; a body outside is frozen into the new design as a hidden copy (`{"kind": "body", "frozen": true, …}`), and `face` and every entry of `faces` name that copy and its faces, without a link.
- **Reparent** (`reparent_occurrence`) of the body's or of the curve's occurrence: the link takes the new paths; the faces are unchanged.
- **Replace Component** of the linked body's component: `face` and every entry of `faces` name the replacement's matching faces, by the same link.
- **Reorient Design**: the points turn with the faces' body; the faces are unchanged.

A curve on one face is carried exactly as before.
