# Group identical parts in the Bill of Materials' views

`{"query":"parts_list","view":"parts","group_identical":true}` (and `"view":"structured"`) combines the rows of equal parts, as the list of every component does ([Read-only BOM grouping](../topics/read-only-bom-grouping.md)): the same measured key (volume, bounding-box dimensions in the component's own axes, face count and material ids, within 1e-6). Each placed library profile is a component of its own, so without grouping equal profiles are separate rows; grouped they are one, and a part made by hand to the same size and material joins them.

- **Parts only**: rows are combined across the whole design. A part's key is its own bodies; a Purchased, Inseparable or Reference row that holds components is keyed with what it holds; a body of the design's own is keyed by itself and may join a component's row.
- **Structured**: only siblings (rows under the same parent row) are combined. A row that holds components is keyed with what it holds and combines with such rows only, never with a part's; what it holds is listed once, below the row that stays.
- Rows of different BOM Structures are never combined (a Reference never with a counted row); unmeasured rows are combined with none.
- A combined row stays where its first member was, keeps that member's fields (name, properties, mass and volume of one) and sums `quantity` and `placed`. Items are numbered again in the grouped order (`1`, `2`, `2.1`; none for a Reference). `totals.quantity` sums the grouped rows; the design's `mass` and `volume` do not change.
- Every view row has `group_names`, the names of the rows it holds (its own first; just its own when nothing was combined), which the Bill of Materials window shows as the row's tooltip. The answer adds `group_identical`.
- The hardware to buy for printable bearings is not grouped (no shape), as in the list.

A drawing parts list's `table.group_identical` already combined rows at both `levels` (`top` keys a first-level assembly with what it holds; `parts` as the parts-only view), with every grouped source keeping the grouped item number for its balloons; it now likewise combines only rows of the same BOM Structure.
