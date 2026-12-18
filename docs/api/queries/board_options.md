# `board_options`

Gives the options a circuit board linked from its board file is read with: which holes are drilled, whether its copper and silkscreen are bodies, whether stand-ins come in for footprints without a model and parts left out of the bill of materials with theirs, and the file it follows.

A query of [Circuit boards from .kicad_pcb files](../topics/circuit-boards-from-kicad_pcb-files.md). Asked as `{"query": "board_options", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`component`, `holes`, `copper`, `silkscreen`, `stand_ins`, `bom_excluded`, `path` (the link's), `file` (its name)

## Also described in

- [Circuit boards: stand-ins and parts left out of the BOM](../topics/circuit-boards-stand-ins-and-parts-left-out-of-the-bom.md)
- [Replace Component with a STEP, IGES or board file](../topics/replace-component-with-a-step-iges-or-board-file.md)
