# One side where a flange's relief continues the outline

A `sheet_flange` cuts its panel back to the setback line and cuts the bend reliefs with it, in one planar trim (`cut_back`). Where a side of that cut goes on along the panel's outline in a line, the panel keeps one edge, and so one side face, over both: the case is the bend relief of `relieve_ends` at a concave corner, whose side lies on the line of the corner's other side (the relief's side from its bottom up to the corner, the notch's side on from there).

- Only pairs of the trim's own making are joined: one edge the trim's tools made alone (its lineage has tool sources only) beside one that holds the panel's outline (a domain source), straight, end to end, in the same direction on one line. Outline edges that were separate before the trim (collinear sketch lines) stay separate; so do edges joined to another domain, the new boundary the bend is joined to (the feature's generated curve 13) and the flange's own boundary.
- The joined edge keeps the outline edge's piece and direction of parameters; its lineage record carries both edges' aliases and sources, so a reference to either side (the notch side's sketch curve, the relief's generated curve) resolves to it.
- A cut across existing bends (`developed_cut`) is as before.

On the reference edge flanges at an L-shaped notch's inner corner (the rule's relief of its own size, and the straight relief of the default size) the body now has the file's 18 faces (19 before) and the replay matches.
