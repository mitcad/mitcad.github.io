# Selection sets

A selection set is a name and a list of links to items of the design: bodies, occurrences and features (sketches, construction geometry and joints are features). It changes no geometry, timeline, bill of materials or export: every command below is one undo step that recomputes nothing, none when nothing changes. Members are kept by reference, the way the selection names items, never by name, so a renamed item stays a member and the query lists its new name.

A member, in commands, in the query and in the design file:

| Member | Fields |
|---|---|
| a body | `body` (uid `F2.b0`; in commands also its name at the marker), `occurrence` (the path from the root that places it, `O1/O4`; left out in the root) |
| a feature | `feature` (uid `F5`; in commands also its name, refused when several features have it), `occurrence` as for a body |
| a component placed in the design | `occurrence` alone (its path from the root; the root itself is refused) |

In commands an `occurrence` path may name the occurrences (`Arm:1/Pin:2`) instead of their uids. A member must be in the design: a body at the timeline marker, a feature in the timeline, placed where its path says (a feature or body of another component than the path's end is refused, `… is not in Rail:1`). Each member is kept once, in the order first given.

| Command | Fields | Effect |
|---|---|---|
| `add_selection_set` | `name` (the next free `SelectionSet<n>` when left out or empty), `members` (default none) | undo step `Add Selection Set Favourites`; refused when another set has the name; result `name`, `members` (the count) |
| `set_selection_set_members` | `name`, `members` (all of them; left out: those it has), `add`, `remove` | `members` replaces them, then `add` adds those not in it yet and `remove` takes those out (a member removed need not be in the design any more); undo step `Change Selection Set Favourites`; result `name`, `members` (the count) |
| `rename_selection_set` | `name`, `new_name` | undo step `Rename Selection Set SelectionSet1`; refused: an empty name, a name another set has |
| `delete_selection_set` | `name` | the set alone, never its items; undo step `Delete Selection Set Favourites` |

| Query | Fields | Result |
|---|---|---|
| `selection_sets` |  | every set in the order added: `name`, `members`: each with `kind` (`body`, `component`, `feature`), its reference (`body` or `feature`), `occurrence` (the path, `""` in the root), `path_name` (`Arm:1/Pin:2`, when placed by an occurrence), `component` (the component it is in), `name` (its current name: the body's, the feature's, the occurrence's), `type` (a feature's type: `sketch`, `extrude`, `joint`, …), `exists` (its item is in the design) and `active` (false for a feature suppressed or after the timeline marker, and a body that is not at the marker) |

- **A deleted item leaves every set** in the undo step that deletes it: a feature deleted takes its members and those of the bodies it made out of every set; an occurrence deleted takes itself and what it places. Undo brings them back with the item. A body that a later feature consumes, removes or that the marker rolls back stays a member, inactive.
- **A moved item takes its members along**, in the undo step that moves it: the features (and the bodies they made) that `move_to_component` (into new components or a `destination`) or `move_history_into_component` puts into another component are placed by the occurrence path that leads there now, and so are the bodies a `transfer_bodies` moves (seen at its source's path: at its destination's); an occurrence reparented (`reparent_occurrence`) takes the paths through it along (the occurrence's own member and what it places); Save Component as Design with Replace renames the members' references as it renames the comments'. A member that becomes one the set has already is kept once. Undo puts them back with the move. Deleting or rolling back a body transfer later does not take its bodies' members back to the source.
- **The design file** keeps the sets in `selection_sets` (`name`, `members` as above, with uids), left out when there are none; a member whose item the file does not have is left out when the design is read, a name listed twice is refused.

In the application: the Browser's Selection Sets folder, Create Selection Set in the row and view menus (app/COMMANDS.md "Selection Sets").
