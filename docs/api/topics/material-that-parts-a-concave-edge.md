# Material that parts a concave edge

A pin or a rib's stump may also stand in the corner itself, on both faces of the edge: a pin at a post's foot that runs into the post's wall and parts the foot in two. A fillet or chamfer of the whole foot goes on over a pin lower than the dressup and through one that is higher. The volume is that of the foot dressed without the pin and the pin joined to it.

The geometry kernel is asked first. Where it builds nothing or no valid solid, the pin's faces are taken off, the two faces of the edge grown together under them, the foot is dressed whole at the same size, and what was taken off is joined again. This is done only where

- every selected edge is concave;
- the material stands between exactly two ends of selected edges of the same two faces, and all of those faces' common edges are in one selection set;
- the body without it and the material make up the body exactly;
- the result is one valid solid.

Otherwise the dressup is refused as before. It is not done for fillets whose size varies along the chain, nor for asymmetric, curvature continuous or weighted ones.

Code: `without_parting`, `built_without_parting` and `over_near_seams`.
