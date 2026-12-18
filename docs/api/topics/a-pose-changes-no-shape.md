# A pose changes no shape

GitHub mitcad/. An Assembly Pose ("Assembly Pose" above) moves where a component is shown and keeps its as-built shape: a cut made in another component (Extrude, Revolve or Hole, with its `cut_scope`) lands on a posed component where it lands as built, and the pose moves the cut part rigidly, the hole with it. Reset Pose gives the same shapes; so does a design without poses.

- **Which placements a feature reads:** a feature that places occurrences (`move_occurrence`, `capture_position`, and the joints' family: joints, as-built joints, Pocket Insert, rigid groups, constraint sets, motion links) reads the poses, so that joints and constraints still start from them. Every other feature reads each posed occurrence where it is built: cuts through it, linked geometry (sketch projections, tools, references, datums of other components), Envelope, Pattern of components and Pattern at Points, Flex, Bound Length, Join Elsewhere, mortise and tenon placements.
- **Where a posed occurrence is built** while the timeline goes on: its own placement, moved by the same Moves of it as its pose. Once a feature puts it somewhere (a captured position, a pattern, a joint, a constraint), it is built where that puts it.
- **A cut made or edited while its target is posed** is computed against the as-built placement; its preview shows the result on the posed part, where it will be. The kept frame of a machined occurrence is taken where it is built as well.
- **Export and print** write the bodies' as-built shapes; each placed where the design shows it (`export_bodies`), a posed one at its pose.
- The cut results do not change with a pose: a pose change recomputes from the start, and the cuts' cached results stay valid (they read the as-built placements).
