# Weighted tangent roundings by the rolling ball's ways

A fillet whose sets are all weighted tangent ones (`tangency_weight` other than 1, constant radius or chord length) now runs in three passes (`weighted_fillet`):

1. The edges at their exact size alone (`t_exact_size_pass`): the conics on the bevels of a chamfer at the contact distance, else the kernel's rolling ball re-cut with them, as before. None of the ways round a failure (rings, the 0.1 % smaller retry, the ways past narrow faces, over the cut-outs, the rounding carried past end faces) runs here.
1. The rolling ball fillet of the same edges (weight 1) with every way the circular rounding has, among them the ball rolled off a narrow face onto a face further on, then re-cut with the conics (`reweight_blends`). The conic's contact lines are the rolling ball's, so where the rolling ball builds, the weighted rounding is the same rounding with the file's cross-section. Edges a tangent chain brings in take the conic all sets share.
1. The weighted fillet with every way of its own, as before; its error stands where nothing builds. A refusal in words of the first pass stands at once after the second.

The re-cut (`reweight_blends`) also takes:

- a contact line on a face other than the rounded edge's own two: where no face of the edge's own runs along one side of the walked blend, the face that does (an edge of the blend within 0.001 mm of that side along its whole length) is the contact face there;
- a closed blend round a closed edge: its seam takes the conic, and the new surface runs from the seam round to it (a period of the walked surface, or its whole walk where the seam is at its end);
- the check that the ball touches each contact face tangentially (the normals within 0.6 degrees at the middle of the contact line): where the kernel's ball rests on a narrow face's far edge instead, no conic is tangent to both faces, and the re-cut fails, so that the other passes run.

A blend one of whose sides is cut by a face along its length (the narrow face continued and the face beyond grown to meet it) is still not re-cut.
