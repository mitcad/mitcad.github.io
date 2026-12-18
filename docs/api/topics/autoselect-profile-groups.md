# Autoselect profile groups

`{"query": "autoselect_profiles"}` returns the current profile groups for Solid mode's Autoselect box:

```json
{"eligible": true, "sketch": "F3", "component": "C0",
 "projected": [], "drawn": ["r{c9}", "r{c11}", "r{c13}"],
 "hybrid": ["r{c1[c7,c3],c3[c1,c5],c5[c3,c7],c7[c5,c1]}"],
 "all": ["r{c1[c7,c3],c3[c1,c5],c5[c3,c7],c7[c5,c1]}", "r{c9}", "r{c11}", "r{c13}"]}
```

Only the final item of the whole history can qualify: an evaluated, unsuppressed sketch with closed regions, no feature using the sketch and the timeline marker at the end. A consumer of any of its profiles, curves or points makes the whole sketch used; suppressed consumers and consumers beyond the marker count too. The query never searches older sketches. Otherwise it returns `eligible: false`, null `sketch` and `component`, and empty group lists. The application controls Solid-mode visibility and maps the component to its displayed occurrence.

The three origin groups are disjoint, and `all` is their union, with each current region key once. Every segment of a region's outer boundary and holes contributes its original curve's provenance. `reference` entities (including unlinked projections) and entities in linked `projections` are projected; other sketch curves and text contours are drawn. `fixed` alone does not make a drawing projected. A region with both origins is hybrid. Intersection segments retain their source curve's origin.

For a projected rectangle containing three drawn circles, the three circle interiors are drawn and the surrounding rectangle region is hybrid: its holes have drawn boundaries. Nested loops likewise produce individual regions with their immediate holes, not one selection per closed curve. Open curves and construction geometry add no candidates on their own; an open curve may help bound a closed region where it intersects other geometry.

This query neither changes selection nor creates features. The application toggles each candidate against the actual current selection, preserving unrelated items; hover only previews. Query again after edits, undo/redo and timeline changes. Keys are current exact identities, not cached or best-matched references; `profiles` lists the current identities of all evaluated sketches when pruning stale application selection.
