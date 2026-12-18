# Narrow-face and cusp refusals of Fillet in its own words

A Fillet whose rounding is wider than a face beside its edge, where the rounding cannot be built past that face, is refused as `the fillet is wider than the face beside its edge and would take that face away, but cannot meet the face beyond it`. Where the edge's corner meets other picked edges, the refusal used to go on with `at its corner with the bevels of 2 more edges`, in a Fillet.

Edges that meet at a tangent, where the face ends in a cusp between them (a web's outer edge running tangentially into the foot of a boss standing on the web's top), are said to `meet tangentially on the face between them`, not `at 0.0 degrees`.

Each web top strip ends at a boss in such a cusp, and one strip narrows to about 2 mm where the large boss cuts into it. Rounded with 1.5 mm, a strip picked as a face takes in both its long edges (together they take its 3 mm top away exactly) and the concave foot edges at its ends.

A Fillet or Chamfer refused because `the fillet would leave the body open: the geometry kernel's result is not a closed solid` (or `the chamfer …`), where no other way builds it and no narrow face explains it, now carries places: the picked edges and faces, named in its detail (`the fillet of faces … would leave the body open: …`). The message keeps its words, and so its start.

The pockets' rims, their floors and both together build as one valid closed solid. The strips, the outer edges and the rims with the outer edges, with and without Tangent Chain, either build as one valid closed solid or are refused in Fillet's words (no bevels), with places, and a cusp is never described as a narrow face. The corner words of the narrow-face refusal are checked on a tray whose 1 mm wall top is narrower than the dressup: roundings in Fillet, bevels in Chamfer.
