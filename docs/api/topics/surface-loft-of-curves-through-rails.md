# Surface Loft of curves through rails

A surface `loft` whose sections are curves (`curves` or `edges`) takes `rails` as a loft of profiles does: each rail meets every section and runs through them in order; the chains, which must be closed, are split where the rails meet them and lofted by the kernel's `loft` with the chains as sections, the surface bent through the rails. The Surface Loft panel no longer refuses rails with curve sections.

Tangent Edges Merge pairs the points of sections that are each one smooth closed loop by turning one section's plane into the next one's. Sections side by side (normals square to the way between them) still compare the normals alone.
