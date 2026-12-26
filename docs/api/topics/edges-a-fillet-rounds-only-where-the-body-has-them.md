# Edges a fillet rounds only where the body has them

A set of a [`fillet`](../topics/feature-definitions.md#fillet) takes `optional_edges`, a list of edge names beside its `edges` and `faces`:

```json
{"type": "fillet", "body": "F2.b0", "sets": [
  {"edges": ["E{F5:side(c1)|F5:start(r{c1})}"],
   "optional_edges": ["E{F2:side(c7)|F5:start(r{c1})}"],
   "size": {"type": "constant", "radius": 2}}]}
```

- An edge listed there is rounded with the set's size where the body has it by exactly that name, and left out where it does not: no error, no warning, and no search for an edge a sketch change renamed (an edge in `edges` the body lacks fails the fillet as before).
- A pattern or mirror that repeats the fillet looks for the copies of these edges the same way at each element, by their names only: a copy that has the edge rounds it, one that lacks it does not and is not listed among the elements where the fillet "is not repeated". A pattern of such a fillet is built copy by copy, never as one body copied, as its copies may differ from the original.
- An edge is listed once in a fillet, in `edges` or in `optional_edges`; a set of `all_edges` lists none.
- An edit (`edit_feature`) that leaves `optional_edges` out keeps those of the old sets that share an edge with the new one, but for edges the fillet now names itself; the Fillet panel, which has no input for them, edits so. An empty list takes them away.

The `.f3d` import writes them: a rounding there may name an edge between two faces that do not meet in the file's state before it (a fin on a nut whose top lies above the end of the nut's cylinder), while they do at the copies a later pattern makes, where the file rounds the edge too. The import finds the two faces on its own body by the faces of the rounding's other edges, else by the curve the input stores for the edge, which lies on both faces, and by the operations the faces' names give; an edge whose faces these do not tell is left out, as before. A copy where the file kept the edge leaves it as it is ([Edges a circular pattern's copies leave as they are](../topics/edges-a-circular-patterns-copies-leave-as-they-are.md)).
