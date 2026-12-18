# Center of Mass

| Command | Fields | Result |
|---|---|---|
| `add_center_of_mass` |  | undo step `Add Center of Mass`; a hidden marker is shown (`Show Center of Mass`), a shown one stays as it is (no undo step) |
| `set_center_of_mass_visible` | `visible` | undo step `Show Center of Mass` / `Hide Center of Mass` unless nothing changes; refused without a marker (`the design has no Center of Mass marker`) |
| `delete_center_of_mass` |  | undo step `Delete Center of Mass`; refused without a marker |

| Query | Fields | Result |
|---|---|---|
| `center_of_mass` |  | `center_of_mass` (mm, design coordinates; null without bodies of a material), `mass` (kg), `volume` (mm³, of the bodies counted), `bodies` (counted, one per placement), `without_material` (how many placements of bodies without a material were left out), `marker`: `{"visible": bool}`, or null without a marker |

- **Display state**, as the Origin folder is ([Visibility and display](../topics/visibility-and-display.md)): the commands recompute nothing, a project does not version them, and the design file keeps the marker in its display state, `"display": {"center_of_mass": {"visible": false}}` (left out without a marker). The `document` query's `display` has `center_of_mass` (`{"visible": bool}`) while there is a marker.
- **Placed bodies.** The query counts the bodies the `properties` query counts, each once per occurrence that places it, at the occurrence's place in the design and with the material it has there: its own, else the nearest component default up the occurrence path, else the root's; a body with none has no mass and is left out (its volume too), never steel. Each body's properties are computed once per density and their centers moved by the placements, so a component placed twice counts twice and moving a component moves the center. It is the `properties` query's total over every body when every body has a material: both walk the bodies' placements the same way and give each the same material ([Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)); only a body that no occurrence places counts in `properties` and not here. A body the kernel cannot measure fails the query with its name.
