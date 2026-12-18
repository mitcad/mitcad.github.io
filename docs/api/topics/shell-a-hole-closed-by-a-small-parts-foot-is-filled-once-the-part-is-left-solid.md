# Shell: a hole closed by a small part's foot is filled once the part is left solid

A closed Sharp `shell` of a body with a row of holes whose last hole runs under a small part (two cylinders a hair apart on the face the holes start from, each no thicker than the wall) was refused. The cavity left the cylinders solid and, on the body without them, filled the cuts along cylinders, but not the last hole: it was a cut beside a thin part, as it met the cylinders along the piece of their foot that closes it. That hole lies nearer the body's side than the wall, so the inward offset of the body with only the other holes filled was not valid, or failed.

The piece of the foot over the hole is a floor of the hole's own cut. A cut's wall that meets a thin part only along a floor of its own cut is no longer beside the part once the parts are taken away: the hole, open at that end now, is filled with the others, and the cavity is the inward offset of the body without the holes less each hole grown by the wall. Where the parts cannot be taken away, every face beside them stays so, as before; the bore a modelled thread runs along meets its teeth themselves and is left unfilled as before.

The fourth, a spline extrusion with a boss 0.00001 mm inside its tip and two square bosses (77 mm wall), has no hole and is not changed by this rule; it builds on the current code, with the bosses left solid and the warning that the wall does not fit under them.

Code: `without_thin_parts`.
