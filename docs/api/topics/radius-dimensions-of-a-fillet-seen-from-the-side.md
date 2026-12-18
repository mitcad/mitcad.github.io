# Radius dimensions of a fillet seen from the side

A fillet round a turned part (a torus face, say between a boss and a flange) seen from the side, its axis in the view's plane, has no model edge along most of its outline. Its outline either side of the axis is an arc of its tube: the circle of its minor radius in the plane of the axis and the view's across, between the tube's angles at the face's two ends (the circles round the axis that bound it; the shorter way round), where the face reaches round its axis. Each side is a pick of its own, `{"body", "face", "side": [x, y, z]}`: `side` a direction from the axis that way in the body's coordinates, so it keeps its side when the model or the view changes (the outline on the side nearest it). It is seen as an arc (`"seen": "circle"`), so the Radius type, Auto and Diameter take it: Auto makes a radius of the fillet's. A torus face picked without `side` is refused (`a rounded face is picked on one side of its axis`); one whose ends are not two circles round its axis offers no outline.

**Auto on a small arc.** With no `type` (`want` `dimension` or `any`), a point within 2 mm of paper comes first, except an edge's end (not a centre) when an arc or a circle is nearer the click than it by more than 0.25 mm: the arc is then picked. A small fillet's arc lies within 2 mm of its edges' ends almost everywhere; a click on it picks the arc, a click at an end the end.

**The arrow on its leader.** A radius seen end on has one arrow, its tip on the arc at the end of the line that reaches it, pointing along that line's last segment, on the sheet and in every export alike:

- its text inside the circle: a line from the centre out to the rim towards the text (an arc's nearer end when its sweep misses that way), the arrow on it pointing out;
- its text outside, the arc there: a leader from the text straight to the rim, the arrow on it pointing in (no line from the centre);
- its text outside on the arc's hollow side (the sweep misses the text's way but takes the opposite one, as a fillet in an inside corner with its text beyond the fillet's centre): a leader from the text through the centre to the rim opposite, the arrow on it pointing out;
- otherwise: a leader from the text to a bend 5 mm of paper (`RADIAL_LEADER`) out from the arc's nearer end, in radially from there to that end, the arrow on it pointing in.

A diameter keeps its line across with an arrow at each end pointing out, run on from the rim to its text; beyond an arc's sweep from the arc's nearer end, out radially 5 mm before it bends to the text.
