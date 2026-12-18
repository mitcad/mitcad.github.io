# Heat-set insert holes and Hole presets

The insert series of the `hole_sizes` query grows to the sizes printed parts ask for, each with three Fit holes, and a hole's `insert` names its fit, so that the Hole panel can offer Hole Tap Type Heat-Set Insert (app/COMMANDS.md, "Hole: user presets and heat-set inserts"). The panel's user presets are the application's (its settings), not the model's: no command or definition stores them.

- **Sizes** (`heat_set_insert`): M2, M2.5, M3, M4, M5, M6, M8 and M10 (`rows`) and the inch 1/4 and 3/8 (`inch_rows`, in millimetres, by inch screw size), the hole diameters and insert lengths ruthex publishes (the sources are in the section's `about` and in Clearance holes and recesses by screw size). M8 is 9.6 mm, 13.7 deep; M10 12 mm, 13.7 deep; 1/4 8 mm and 3/8 11.9 mm, both 13.7 deep. M3 stays 4 mm, 6.7 deep.
- **Fits** (`heat_set_insert.fits`): Normal is the published hole, Fine (an inch size's Close) 0.1 mm smaller on the diameter and Coarse (Loose) 0.1 mm larger, MitCad's own allowances (`fine`, `coarse`).
- **The query**: a size's `insert` also has `fits` (`fine`, `normal`, `coarse`, mm); an inch entry has its `insert` (1/4, 3/8). M12 and the other sizes have none.
- It still only names where the values came from: the hole is cut at its own `diameter` and `extent`. A size the series lacks is refused: `no heat-set insert for the screw size M12: the sizes are M2, M2.5, M3, M4, M5, M6, M8, M10, 1/4, 3/8`.
