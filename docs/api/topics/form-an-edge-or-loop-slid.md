# Form: an edge or loop slid

`form.slide` moves an edge of a Form's cage, or a chain or loop of edges that meet, towards the next edges without a change of the cage's connectivity (Edit Form's Slide Edge):

| Command | Fields | Result |
|---|---|---|
| `form.slide` | `form`, `edges` ([a, b], ids in the whole cage: one edge, or one chain or loop), `by` (-0.99 to 0.99: the part of the way to the next edge), `preview` | `moved`: the stored vertices that moved; undo step `Slide Edge in Form1` |

A positive `by` slides over the faces on the left of the first edge, going from its a to its b and seen from outside; a negative one over the faces on its right. The other edges take the first one's direction along the chain. Each vertex of the edges goes the part `by` of the way along its own edge of the cage that leads away on that side, so a loop on a curved or uneven cage follows it, which no single move does. Every way is read from the cage before the slide. Faces, ids, creases and corners stay.

On a symmetric cage the halves stay equal: a mirrored edge slides its stored one, a loop through both halves slides as one, edges picked together with their mirror images count once, and a vertex on the symmetry plane slides along the plane only.

Refused in words, with nothing changed:

- `by` outside its range (`an edge slides at most 0.99 of the way to the next edge, so that no face collapses`);
- edges that branch or do not meet (`the picked edges do not meet: pick one edge, or one chain or loop of edges`);
- no face on that side, as at the end of an open cage;
- a vertex with no edge leading away on that side (the ring round a cylinder's cap) or with more than one (the outside of a corner);
- two picked edges that would slide into each other over one face, and an edge that would leave the symmetry plane or land on it.

```json
{"cmd": "form.slide", "form": "F1", "edges": [[9, 10], [10, 11]], "by": 0.25}
```

## Sweeps, pipes and helices of many turns

The kernel approximates each swept side in pieces along the path, 100 for each of its curves unless it is asked for more. A helix needs up to four a turn, and where the pieces run out the last one takes all the turns that are left. So a path that makes more than some six turns along one curve gets 16 pieces a turn, for:

- a Helix, solid or `surface`, without a growth or flat ends, by its `revolutions`;
- a Sweep, solid or surface, and a Pipe along a Helix Curve, one with a growth too, or along any other curve that winds as often, by the turns the path's frame makes. (A sweep with a twist, a taper, an end scale or guide rails is lofted through copies of its profile instead.)

Where the sides of such a sweep still lie off the motion, the feature fails instead of keeping the wrong shape: a helix whose sides lie more than 0.0001 mm off with `the helix is too long for this profile: use fewer revolutions`, a sweep or pipe whose sides lie more than 0.001 mm off with `the path has too many turns for this profile: shorten the path or give it fewer turns`.
