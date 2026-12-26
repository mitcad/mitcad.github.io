# Edges a circular pattern's copies leave as they are

A `circular_pattern` of features may name, for single copies, edges the patterned fillets and chamfers do not round there (`unrounded_edges`). F4 is a fin, F5 its fillet; the first copy keeps one edge:

```json
{"type": "circular_pattern",
 "objects": {"type": "features", "features": ["F4", "F5"]},
 "axis": {"type": "origin", "axis": "z"},
 "quantity": 5, "angle": 6.283185307179586,
 "unrounded_edges": [
   {"element": 1, "edges": ["E{F2:side(c7)|F4:start(r{c1})}"]}]}
```

- `element` is the copy's element number, `edges` the edges as the fillet or chamfer names them, on the original. That copy rounds the fillet's other edges; with none left it rounds nothing. Neither gives a warning.
- An edge no patterned fillet or chamfer names changes nothing.
- A pattern of the pattern leaves the edge at each copy of that element.
- The copies are built one by one, never as one body copied.
- An edit (`edit_feature`) that leaves the list out keeps it; the Circular Pattern panel, which has no input for it, edits so. An empty list takes it away.
- Refused: `edges left unrounded apply to a pattern of features only`, `edges left unrounded need the Adjust or Identical compute option` (the `optimized` option copies the original's faces), `element 0 is the original: its fillet names its edges`, `element <e> is listed more than once`, and an empty `edges`.

The `.f3d` import writes the list where the file kept an edge at a copy: a fillet's edge the original's body lacks ([Edges a fillet rounds only where the body has them](../topics/edges-a-fillet-rounds-only-where-the-body-has-them.md)) that the file's body after the pattern still has at the copy's place, where the edge's two faces meet. It is read from that body once; nothing is tried.
