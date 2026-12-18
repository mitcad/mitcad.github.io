# Saving an assembly as a single body

Save as Single Body writes the solids that the design or one of its occurrences shows as a design file of its own whose root holds one body. This design does not change.

| Command | Fields | Result |
|---|---|---|
| `save_as_single_body` | `occurrence` (the occurrence path from the root, uids `O1/O4` or names `Arm:1/Pin:2`; empty or left out: the root), `path` (the design file to write), `name` (the body's name; left out: the design's root name, or the occurrence's component's name) | `path` (absolute), `occurrence`, `name`, `solids`, `surfaces`, `meshes`, `left_out` (below) |

| Query | Fields | Result |
|---|---|---|
| `save_as_single_body` | `occurrence` (as the command's) | `name`, `solids`, `surfaces`, `meshes`, `left_out`, `blocked` (why nothing can be saved, or null) |

- **What goes in.** Every visible solid body of the occurrence and of the components inside it (its light bulb, its occurrences' and its component's Bodies folder shown), placed as it is now: the evaluated placements at the timeline marker, which hold the joints' pose (a step of a motion study kept by `play_study`, a `drive_joint`) and flexible occurrences as they flex. A component placed more than once gives one solid for each placement. `solids` counts the bodies taken, a body placed twice twice.
- **One body, not joined.** The placed solids are put together as they are, not united: holes, clearances and solids that do not touch keep their exact geometry, and the body holds several solids where they are apart. The body is the single body of one base feature (`source`: the source design's root name and the occurrence's path name, a label only), named `name`.
- **Its coordinates.** The occurrence's origin and axes as it is placed now; the design's for the root.
- **Left out.** Surface and mesh bodies (`surfaces`, `meshes`; `left_out` says so in words: `one surface or mesh body is left out: only solid bodies go into the single body`, null when nothing is). Nothing else of the source goes with the body: no components or occurrences, joints, motion studies, contact sets, features, sketches, parameters or links back to the source, so that the new design is a snapshot that changes of the source do not reach. The units are the source's.
- **Refused.** An occurrence path that is not in the design (`no occurrence path …`, or `the chosen occurrence is not in the design any more` for a path whose occurrences do not hold one another); an occurrence or design that shows no solid body: `the chosen occurrence shows no solid body to save as a single body: show the bodies to keep first` (`the design …` for the root), or `… shows only surface or mesh bodies: only solid bodies go into a single body`. No file is written. The query answers with `blocked` instead of an error, for the application's menu.
- **The file.** A single-file design (version 2), written atomically; it opens, and inserts with `insert_component`, as a design with one component (the root) and one body, which drawings draw as any body.

The menu: app/COMMANDS.md.
