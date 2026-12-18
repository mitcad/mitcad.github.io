# Punch: forms of components and vertices as points

A [Punch](../topics/punch.md) (`sheet_punch`) may place a form of the user's own: a component's body, as a rule a library part inserted with options, whose options are then the form's sizes. And its points may be vertices of bodies lying on the face. Earlier definitions read and build as before: the new fields are optional and left out when not used.

```json
{"type":"sheet_punch","body":"F3.b0","sketch":"F8","points":["p1","p2","p3","p4"],
 "form":"component","tool":"F5.b0","cutter":"F7.b0"}
{"type":"sheet_punch","body":"F3.b0","vertices":[{"body":"F3.b0","vertex":"V{…}"}],
 "form":"dimple","diameter":12,"depth":3}
```

| Field | Meaning |
|---|---|
| `form` | also `component`: a form of the user's own |
| `tool` | with `component`, needed: the body pressed into the sheet, the form's outside, read in its own component's coordinates, standing on that component's XY plane (the face) and rising along its Z axis (out of the face, as `direction` says); its X axis is the form's length (`angle` turns it) |
| `cutter` | with `component`, optional: a body cut through the sheet as it is, in the same coordinates (a hole, a slot, a louver's opening) |
| `vertices` | vertices (`{"body", "vertex"}`) of bodies of the punch's component lying on the panel's front or back surface (within 0.00001 mm) and on its material: one form at each too, after the sketch's points |
| `sketch` | may be left out when the points are all `vertices`: the first vertex then decides the face and the surface the forms stand out of, and `angle` turns the forms from the face's own x axis (the axis a sketch made on the face gets) |

**A form of a component.** The tool body `T` is pressed in a thickness thick, as a dimple is: `T` is joined (less anything below the sheet's middle), and the region under `T`'s surface moved a thickness into the material is cut: the box under the face, from the other surface, less the air outside `T` grown by the thickness on every side (its corners sharp). The cutting body is cut as it is. Both are made once in the component's coordinates and placed at every point by the punch's frame (`u` the component's X, `v` its Y, `w` its Z), the faces of the joined tool at the `k`-th point (from 1) named `<punch>:inst<2k-1>(<face>)` and those of the cut tool `<punch>:inst<2k>(<face>)`. A punch of a component's form takes no sizes of its own ("a form of a component takes its sizes from the component's options, not from the punch"): a change of the component's options (`set_component_parameters`) or of a parameter its bodies use changes its bodies and the punch follows, since it reads them where it is in the timeline (the component's features come before it).

The state keeps the form as `"shape":{"form":"component","tool":"F5.b0", "cutter":"F7.b0","min":[-6,-6],"max":[6,6]}`, the box it covers on the face in its frame (the tool's box grown by the thickness, with the cutting body's): its footprint for the checks (edges, bends, other forms, beads) and for the Flat Pattern's `footprint`; and the punch's `outline`, where the tool meets the face (a section 0.0001 mm above it) and where the cutting body crosses the sheet's middle, as lines, arcs and circles in the form's frame (a curve of another kind as lines along it): the Flat Pattern's `formed` (its footprint when it has no outline). `mark` is a cross of half its reach, at most 2.5 mm a side, as for the built-in forms. `flat_pattern`'s `forms` give `"form":"component"`.

**The Flat Pattern on screen.** A sheet shown flat (`set_flat_pattern` with `shown`) shows its forms as each punch's `flat` says: the application draws `flat_pattern`'s `forms` on the pattern's viewed surface (`frame`), as the DXF's layer `FORM` does.

**Refused, in words:** a form of a component without a tool body ("a form of a component needs the component's tool body"), the sheet as its own tool, the same body as tool and cutting body, a tool or cutting body given to a built-in form, sizes given to a component's form; a tool body that does not reach its component's XY plane, covers nothing on it or cannot be pressed in (not one solid: "the form's tool body could not be pressed into the sheet: make it one solid standing on its component's XY plane"); its bodies gone from the component at the punch ("the form's tool or cutting body is no longer in its component at the punch"); a vertex off every flat face of the sheet ("a punch's vertices must lie on a flat face of the sheet, on its material") or, with sketch points, off the sketch's face; and every refusal of the built-in forms (a form running off its face, too near a bend, over another).
