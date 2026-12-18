# Whole bodies of other components in an automatic cut scope

An `automatic` cut scope finds its targets again at every recompute (Assembly scope for Extrude Cut), so a part that comes to lie in the tool would be cut without anyone choosing it: a part that goes back to its stored placement when the joint that placed it is deleted (`delete_feature` of the joint by itself, and its redo; a joint deleted as a dependent leaves its part where it was), or a part dragged or placed there. Where the cut would leave nothing of a body of another component (not the cut's own component, and not an occurrence it machines), that body stays as it is:

- the cut's other targets are cut as before, and the cut has the warning `The cut would take away a whole body of another component, so that body is left as it is.` (the `timeline` query's `status` `warning`);
- a cut that then cuts no body fails with `The cut would only take away whole bodies of other components, so they are left as they are and nothing is cut.` instead of `No eligible components intersect the cut`;
- in `cut_targets`, the body's row `intersects`, the body is not `checked`, the row's `reason` is `Lies wholly inside the cut, so it is left as it is.` (when it had none) and it has `"kept_whole": true` (left out when false). The Affected components list lets the row or the body be checked, which turns the scope explicit with it, as a row that moves through joints.

An `explicit` scope cuts what it includes as before: a body it leaves nothing of is removed, and so is the cut's own component's body in either scope. The rule holds at every recompute, so a design saved with such a body cut away shows it again when it is opened.
