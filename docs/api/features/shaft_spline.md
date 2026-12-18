# `shaft_spline`

A `shaft_spline` feature cuts spline teeth into a cylindrical face: on a shaft an external spline, in a bore an internal one; involute by ISO 4156 or DIN 5480, straight-sided by ISO 14.

A feature definition of type `shaft_spline` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Shaft splines](../topics/shaft-splines.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "shaft_spline", "body": "F1.b0", "face": "F1:side0", "standard": "iso_4156",
 "module": 2.5, "teeth": 24, "fit": "f", "length": 30, "run_out": 4, "near": [31, 0, 39]}
{"type": "shaft_spline", "body": "F3.b0", "face": "F4:side0", "mate": "F2"}
{"type": "shaft_spline", "body": "F3.b0", "face": "F4:side0", "mate": "F2",
 "mate_link": {"source": "O1", "target": "O2"}}
{"type": "shaft_spline", "body": "F9.b0", "face": "F9:side0", "standard": "din_5480",
 "reference_diameter": 25, "module": 1.25, "teeth": 18}
{"type": "shaft_spline", "body": "F14.b0", "face": "F14:side0", "standard": "iso_14", "size": "6x23x26"}
```

## In the reference

A `shaft_spline` feature cuts spline teeth into a cylindrical face: on a shaft an external spline, in a bore an internal one; involute by ISO 4156 or DIN 5480, straight-sided by ISO 14. A bore's spline can take an external spline's sizes (`mate`), of its own component or of another one (`mate_link`). The command is Shaft Spline in Solid › Create › Machine Elements.

```json
{"type": "shaft_spline", "body": "F1.b0", "face": "F1:side0", "standard": "iso_4156",
 "module": 2.5, "teeth": 24, "fit": "f", "length": 30, "run_out": 4, "near": [31, 0, 39]}
{"type": "shaft_spline", "body": "F3.b0", "face": "F4:side0", "mate": "F2"}
{"type": "shaft_spline", "body": "F3.b0", "face": "F4:side0", "mate": "F2",
 "mate_link": {"source": "O1", "target": "O2"}}
{"type": "shaft_spline", "body": "F9.b0", "face": "F9:side0", "standard": "din_5480",
 "reference_diameter": 25, "module": 1.25, "teeth": 18}
{"type": "shaft_spline", "body": "F14.b0", "face": "F14:side0", "standard": "iso_14", "size": "6x23x26"}
```

| Field | Value |
|---|---|
| `body`, `face` | the body and its cylindrical face, a shaft's side or a bore's wall |
| `near` | the pick (mm): the spline starts at the face's end nearer it (else its low end) |
| `flip` | start from the face's other end |
| `standard` | `iso_4156`, `din_5480` or `iso_14`; not with `mate` |
| `module` | ISO 4156 and DIN 5480 (mm) |
| `teeth` | ISO 4156 and DIN 5480: a whole number from 6 to 100 |
| `reference_diameter` | DIN 5480: d_B (mm) |
| `pressure_angle` | ISO 4156: 30 (default), 37.5 or 45 degrees |
| `root` | ISO 4156: `flat` (the default at 30 degrees, which alone has it) or `fillet` |
| `size` | ISO 14: keys x minor x major diameter, `6x23x26`, light or medium series |
| `fit` | the external spline's: `h` (default), `f`, `e` or `d`; a bore's is H |
| `length` | along the axis (mm); default the rest of the face |
| `offset` | from the end started from (mm); default 0 |
| `run_out` | past `length` (mm): the spaces' depth falls on a cone to nothing; default 0 |
| `angle` | tooth 1's angle about the axis; default 0; not with `mate` |
| `mate` | an external spline feature: its standard, sizes and angle |
| `mate_link` | the mate is another component's: the occurrence paths from the root to its component (`source`) and to this feature's (`target`, left out in the root), as a seat's `link` |

**Sizes.** All diameters are of the basic profile; z teeth, module m.

- **ISO 4156:** pitch diameter m z, base diameter m z cos α; the teeth and the spaces π m / 2 wide at the pitch circle. External major and minor diameter m (z + 1) and m (z - 1.5) at 30 degrees with a flat root, m (z - 1.8) with a fillet root, m (z + 0.9) and m (z - 1.4) at 37.5, m (z + 0.8) and m (z - 1.2) at 45 degrees; internal m (z + 1.5), m (z + 1.8), m (z + 1.4), m (z + 1.2) and m (z - 1), m (z - 0.9), m (z - 0.8). Root fillets 0.2 m (flat root) and 0.4 m, 0.3 m, 0.25 m (fillet root).
- **DIN 5480:** pitch diameter m z, 30 degrees, profile shift x m = (d_B - m z - 1.1 m) / 2, which must lie from -0.05 to 0.45 (one or two tooth counts for a size; others are refused with the counts that fit); teeth and hub spaces π m / 2 + 2 x m tan 30° wide at the pitch circle; shaft d_B - 0.2 m and d_B - 2.2 m, hub d_B and d_B - 2 m; root fillets 0.16 m.
- **ISO 14:** N keys of width B parallel to their middle from the minor diameter d to the major diameter D, sharp corners; the light series 6x23x26 to 10x112x120 and the medium series 6x11x14 to 10x112x125 with their B (each row checked against the standard's table).
- **Fit:** the deviation of `f`, `e` or `d` is ISO 286's fundamental deviation of a shaft (tabulated up to 500 mm; checked against ISO 286-1's table): an involute spline's teeth are that much thinner at the pitch circle (each flank half of it), its major and minor diameters smaller by it over tan α; a straight-sided spline's width, minor and major diameters each smaller by the deviation of their own size.

**Geometry.** Involute flanks are B-splines within 1e-7 mm of the base circle's involute, radial below the base circle; each root corner is a fillet of the standard's radius tangent to flank and root circle, or one full round where two do not fit. Tooth 1 (a bore's space 1) lies `angle` from the x axis a plane square to the axis has without one, the axis taken the way whose first non-zero coordinate is positive, so a mate's spaces lie on its shaft's teeth whichever end each starts from.

**Mating another component's spline**. A hub and its shaft are usually two components. With `mate_link` the bore's spline takes the sizes of the shaft component's spline and its angle from where the two are assembled: every spline keeps the frame `spline` in its result (its `mounts`: on the axis where it starts, x through tooth 1, z along the axis); the mate's frame is moved into the hub's component by the placements at this point of the timeline (`placement(target)⁻¹ · placement(source)`, as linked geometry) and tooth 1's direction there is measured about the bore's axis, so the spaces lie on the shaft's teeth in the assembly. The hub's spline follows a change of the shaft's spline (its sizes, its tooth count, its angle) and a move of either occurrence. Deleting the shaft's spline takes the mating spline with it as any reference does (alone it is refused, naming it); a mate that is suppressed or failed, an occurrence that no longer leads to the mate's component, a mate of another component without `mate_link`, and a shaft whose axis lies across the bore where they are assembled fail the hub's spline on the timeline, in words. The link follows the occurrences when features move into a new component or a component is reparented, as other links do.

- A shaft wider than the major diameter is turned down to it, a thinner one refused; a bore narrower than the internal minor diameter is turned out to it, a wider one refused.
- The run-out's roots rise on a cone from the root circle to the shaft's surface (in a bore, fall from the major circle to the bore's).
- The body keeps its id. Faces: `tip(k)`, `root(k)` (inside, tips on the minor circle), `flank_a(k)`, `flank_b(k)` (clockwise side first, seen along the axis), `form_a/b(k)` below the base circle, `fillet_a/b(k)`, the ends `start`, `end`, a run-out's cone `side0`.
- A [hole callout](../topics/hole-callouts-and-the-reference-look.md) on a spline's face writes `EXT 24z x 2.5m x 30P x f ISO 4156` (`INT`, `H` in a bore, `R` a fillet root), `DIN 5480 W 25x1.25x18 e` (hub `N`), `ISO 14 6x23x26 f`.

**Refused, in words:** fields a standard needs or does not take, sizes with `mate`, values outside the standards (angle, root, teeth, DIN 5480 counts, ISO 14 sizes), a fit in a bore, a mate that is no external spline or a mating spline on a shaft, `mate_link` without `mate`, a face not round, lengths not greater than zero, negative offsets or run-outs, pointed teeth.
