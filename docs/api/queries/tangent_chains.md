# `tangent_chains`

Lists the tangent chains of a body's edges at the timeline marker: what a pick takes with Tangent Chain on.

A query of [Identities and names › Suggestions for an edge that is not found](../topics/identities-and-names.md#suggestions-for-an-edge-that-is-not-found). Asked as `{"query": "tangent_chains", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F2.b0",
  "query": "tangent_chains"
}
```

## Refusals and errors

- An edge name that finds no edge by these rules still fails.
- They are suggestions only: the feature fails, its stored reference is not changed and no feature takes a suggested edge.
- A name found again by rule 3 (one edge) is used with its warning, and a tie fails with its candidates, as above.

## In the reference

An edge name that finds no edge by these rules still fails. Its error (`the body has no edge E{…}`, `edge E{…} no longer exists after Chamfer1`, `edge E{…} does not exist because Fillet1 failed`) is followed by at most five existing edges of the body that share one of the name's faces as rules 1 and 2 find them, each with the face it has in place of the name's other face, and how many more there are:

```text
edge E{F2:end(r{…})|F2:side(c1[c4,c2])} no longer exists after Chamfer1;
existing edges of body F2.b0 that share a face with it (suggestions only,
not applied): E{F2:end(r{…})|F3:chamfer(E{…})} (F3:chamfer(E{…}) instead
of F2:side(c1[c4,c2])), E{F2:side(c1[c4,c2])|F3:chamfer(E{…})}
(F3:chamfer(E{…}) instead of F2:end(r{…})), … and 3 more
```

- They are suggestions only: the feature fails, its stored reference is not changed and no feature takes a suggested edge. Pick one and edit the feature. A name found again by rule 3 (one edge) is used with its warning, and a tie fails with its candidates, as above.
- Best first: edges between the same two faces (another `#k`), then, for a missing piece of a modelled thread, the edges between another piece of that thread and the name's other face (the thread's pieces renumbered, before the edges that keep the piece number), then edges whose other face was made on the name's other face (a chamfer or fillet of the edge, an offset of the face), then edges whose other face is like it by rule 2, then the rest; each group in text order.
- None when neither face of the name is found (a face found only as a tie counts as not found), when the faces found have no edges, or when the geometry kernel cannot list edges.
- The lookup reads the body's edge list once, reads only the names that hold a found face, and keeps only the best five: a large body's edges never fill the message.
- The `tangent_chains` query's error for an edge the body lacks lists them the same way.

## Also described in

- [Feature definitions › Face features: shell, draft, offset_face, delete_face, replace_face, split_body, split_face › Shell: a face's own wall exactly as thick as the body is deep](../topics/feature-definitions.md#shell-a-faces-own-wall-exactly-as-thick-as-the-body-is-deep)
- [Feature definitions › Patterns](../topics/feature-definitions.md#patterns)
- [Queries](../topics/queries.md)
