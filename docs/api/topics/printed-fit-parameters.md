# Printed fit parameters

The Thread, Gear, Pulley, Bearing, Hole and Split for Print Bed panels offer ordinary user parameters for different printed fits.

| Parameter | Panel field | Default |
|---|---|---|
| `thread_radial_clearance` | modelled thread `radial_clearance` | 0.1 mm |
| `thread_flank_clearance` | modelled thread `flank_clearance` | 0.1 mm, at most what each thread's pitch takes (see the thread's `flank_clearance`) |
| `shaft_bore_clearance` | seated gear or pulley `bore_clearance` | 0.2 mm |
| `gear_backlash` | gear `backlash` | 0.2 mm |
| `bearing_radial_clearance` | printable bearing `radial_clearance` | 0.4 mm |
| `bearing_axial_clearance` | printable bearing `axial_clearance` | 0.4 mm |
| `bearing_element_gap` | printable bearing `element_gap` | 0.6 mm |
| `bearing_fit_clearance` | printable bearing `fit_clearance` | 0.5 mm |
| `press_fit_interference` | press-fit hole `press_fit.interference` | 0.1 mm |
| `print_in_place_gap` | none: Print Analysis' narrow gap reads it ([Narrow gaps between bodies printed in place](../topics/narrow-gaps-between-bodies-printed-in-place.md)) | 0.3 mm |
| `hole_roof_sag` | flat-roofed hole `roof_sag` | 0.4 mm |
| `connector_clearance` | split for the print bed `clearance` ([Split for the print bed](../topics/split-for-the-print-bed-split_for_bed.md)) | 0.15 mm |

An explicit feature-field expression referencing one of these names creates the missing user parameter with its default, unit and a comment describing the fit and the printer quality that affects it. Creation and `add_feature` or `edit_feature` share one undo step: undo removes both, redo restores both, and a rejected command leaves neither behind. Previews use a private definition-state copy; canceling a panel adds no parameters. An applied feature with a geometry error keeps the parameters its definition uses, like other applied features.

An existing parameter always wins: its value, unit and comment stay as they are. Features bind parameter IDs, so renaming keeps their references; the next explicit use of the old default name creates a new parameter. Deleting an in-use parameter is refused as for any other user parameter.

Omitted fields keep their JSON API defaults. Numeric definitions, files and imports acquire no fit parameters merely by opening or recomputing. Plain Hole has no clearance field of a fit; its Press Fit offers `press_fit_interference` in Interference, and its Flat Roof print shape `hole_roof_sag` in Roof Sag.

| Query | Fields | Result |
|---|---|---|
| `printed_fit_parameters` |  | the table above as an array, one entry per parameter: `name`, `field`, `features`, `value` (millimetres), `unit` and `comment`. It changes nothing in the document |

```json
{"query": "printed_fit_parameters"}
```

The panel's `evaluate` query can pass `"printed_fits":true` to evaluate not-yet-created fit names against a temporary parameter copy. Without that opt-in, unknown names remain errors. Definition-based `gear_values`, `pulley_values` and `bearing_values` also understand these prospective defaults; none of these queries changes the document.
