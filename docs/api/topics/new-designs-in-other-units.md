# New designs in other units

A design's length unit is its own (`set_units`, [Timeline and parameters](../topics/commands.md#timeline-and-parameters)), and a new design starts in millimetres. The application's Preferences › General › Default units for new designs makes new designs start in another unit, as their initial state rather than a change: no undo step, and the design is not modified, as a new design in millimetres is not. Three ways make one:

- The bridge's `new_design_document_in(unit)` takes the unit's name and refuses a name that is not a length unit.

The unit is saved in the file's `units` as any design's; a design opened or imported keeps the units of its file, and an open design is never changed by these.
