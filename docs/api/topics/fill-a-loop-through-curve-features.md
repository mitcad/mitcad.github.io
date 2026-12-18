# Fill a Loop through curve features

GitHub mitcad/. A `boundary_surface` loop's `boundary` and its `guides` take, beside sketch curves and chains of edges, the curve of a feature that makes one (a Blend Curve, an Intersection Curve, a Composite Curve, a Curve on Face, an Offset Curve, ...), named as a path names it, one entry per feature, as a network's curves do (Network curves of curve features). A bridge between two separate surfaces, their free edges tangent (G1) and two Blend Curves between their corners:

```json
{"type": "boundary_surface", "boundary": [
   {"feature": "F5"}, {"feature": "F6"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c5)"]}, "at": [[0, 5, 5]]}], "continuity": "g1"},
   {"body": "F4.b0", "openings": [{"opening": {"faces": ["F4:side(c5)"]}, "at": [[40, 5, 20]]}], "continuity": "g1"}]}
{"type": "boundary_surface", "boundary": [{"sketch": "F12", "curves": ["c9", "c10", "c11", "c12"]}],
 "guides": [{"feature": "F13"}]}
```

- Each such curve is read as its pieces in order along it (`one_feature_curve`), in space as the feature made them, and given to the kernel as one chain of curves: a boundary curve joined end to end with the loop's other chains (the loop's order and closing as for sketch curves and edges, A loop through several sketches, A loop over the edges of several bodies), a guide one continuous guide the face runs through, bounding and splitting nothing. The surface runs through such a curve (G0): it has no face beside it and no plane, so the kernel's fill takes it as a sketch curve at G0, and the faces beside the loop's edges keep their own continuity (`continuity` of each chain of edges).
- The feature refers to each such feature (`references`): it comes after it and is made again when it changes.
- Refused when added, each in words that name the input (a person reads which role, agents which feature): a feature that makes no curve (`a boundary curve of the loop is a feature that makes no curve`, `a guide curve of the loop is …`); a continuity on a feature's boundary curve (`a curve feature's curve in a boundary loop has no continuity: the surface runs through it`) or guide; `chain` or `portions` with it (`sketch curves of a boundary need their sketch`); one feature twice among the boundary curves or among the guides (`a curve feature is a boundary curve of the loop more than once`, `… a guide curve of the loop more than once`) or in both (`a curve feature is both a boundary curve and a guide curve of the loop`).
- Refused when the fill is made: a feature's curve with no pieces (`a boundary curve of the loop has no curve`, `a guide curve of the loop has no curve`) or pieces that do not join end to end, within the join tolerance of their size (`a boundary curve of the loop is not one continuous curve: its pieces do not join end to end`, the same for a guide; the agents' detail names the feature and the two pieces), and a loop that does not close, as before. A network's refusals keep their words (`a curve of the network …`).
- Unchanged: loops of sketch curves and edges only (sketch curves cut at their joins and their portions, apply to loops of sketch curves alone), sketch-only guides, networks.
