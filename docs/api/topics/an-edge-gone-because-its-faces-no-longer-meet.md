# An edge gone because its faces no longer meet

An edge name that finds no edge (suggestions) is refused with what tells why. Before the general refusal, one more case is told apart: the feature found the edge in an earlier recompute, and both its faces are still on the body (by their names, or found again by them) but no edge runs between them any more, as when a sketch change puts a round between the two side faces or a parameter change moves one face off the other. The feature then fails with

- the person's message `an edge is gone: the two faces it ran between no longer meet`, its places the edge and the two faces as the body has them (painted while the pointer is over the message);
- the agents' detail `edge E{…} is gone: its faces F… and F… are on the body but no longer meet`, followed by the suggestions as before. Auto Fix counts it as a reference that is gone.

The refusals that say more come first, as before: `edge E{…} no longer exists after Chamfer1` (the timeline had the edge and an earlier feature took it away) and `edge E{…} does not exist because Fillet1 failed`. An edge between faces that never met (a name that was never an edge, such as one between a block's front and back) keeps `the body has no such edge` / `the body has no edge E{…}`: the feature never found it.

What the feature found is kept for the session: each evaluation records the edges it found by their names, and the document's result cache gathers them per feature: no memory budget drops them, Recompute All and forks keep them, a result read from the result store adds none (a stored failure keeps its words). A design opened afresh whose edge is already gone on its first recompute gives the general refusal.
