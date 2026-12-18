# A sketch shown again hides with its next consumer

The command forgets the light bulb in its own undo step, so undo brings back the feature and the shown sketch together and redo both.

- Which consumers hide follows the preference: All features any feature, Non-construction features a feature outside the Browser's Construction folder (a Helix Curve or Plane Along Path that starts to use the shown sketch keeps it shown), None none: with None a shown sketch stays shown through every use.
- Only a new pair of sketch and consumer counts: an edit that keeps which features use which sketches (another distance, another region of the same sketch, a reorder), a recompute, a parameter change, a timeline marker move, a preview and a refused command leave the light bulb as it was.
- Unchanged: hiding a sketch by hand, the losing of the last consumer (the light bulb is forgotten and the sketch is shown by default), projections and intersections into other sketches (not consumers) and 3D sketches (shown with their consumers).
