# Seats on shafts

```json
{"type": "pulley", "kind": "toothed", "profile": "gt2_2mm", "teeth": 20, "belt_width": 6,
 "seat": {"shaft": {"body": "F2.b0", "face": "F2:side(c1)"}, "offset": 3, "flip": false,
          "near": [4, 0, 28], "link": {"source": "O1", "target": ""}},
 "bore_clearance": 0.2, "operation": "new_body"}
```

| Field | Value |
|---|---|
| `shaft` | a circular edge (a shaft's end edge, a hole's rim) or a cylindrical face (a shaft's side, a hole's wall) of a body. An edge must end a cylindrical face of its radius on its axis; another edge or face of a body is refused with its name. Or an axis on its own, with the rules of `at`'s `axis` ([The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)): an origin or construction axis, a sketch line, circle or arc, a fixed axis or a mount frame's axis; it has no diameter, so a pulley's or gear's bore stays its own and a plain `bore` is allowed, and it takes no `link` (`an axis of its own takes no link: only a body's shaft is another component's`) |
| `link` | the shaft's body is another component's (a BUILD shaft, a library part): the occurrence link `{"source": <path to the shaft's component>, "target": <path the feature's component is seen at>}` as a sweep's `body_links` take it ([Geometry of other components](../topics/geometry-of-other-components.md)); the shaft is read in its component and moved by the placements at the feature's point of the timeline, so the part follows when the shaft's occurrence moves |
| `offset` | mm along the axis from the end measured from; 0 without it. A parameter |
| `flip` | measured from the shaft's other end, the part facing back along the shaft |
| `near` | where a face was picked (mm, in the coordinates of the shaft's component, as a pick gives it): the end of the face nearer it is the end measured from, wherever the shaft's occurrence moves; the face's low end along its axis without it. An edge is its own end |

- **The seat:** the end measured from (the picked edge, or the face's end nearer `near`; `flip` the other end of the cylindrical face), the axis from that end into the shaft (into the hole), the origin `offset` along it and the shaft's (hole's) diameter. The part's plane goes through the origin normal to the axis (its x axis as a plane's without one: [References to geometry](../topics/references-to-geometry.md)) and the part runs along the axis from it: a pulley at offset 0 starts at the shaft's end and runs along the shaft; flipped it starts at the other end and runs back. A hole picked at its rim gives the axis into the hole: a part at offset `depth` sits `depth` below the face, flush at 0.
- **Bores:** a seated pulley or gear without `bore` has a plain bore of the shaft's diameter plus `bore_clearance` (a keyway goes into it); it follows the shaft's diameter. The wall rules of a too large bore apply to it (a pulley's 0.5 mm to the groove bottoms, a gear's module to its roots). A threaded bore stays its thread's tap drill.
- **Belts and meshes:** a pulley or gear on a shaft can be the first of a belt pair (`belt_with`) or a mesh (`mesh_with`): the second lies in its plane. The second is not seated itself.
- **Recompute:** the seat reads the shaft's body (and, with `link`, the occurrences' placements); a shaft made thicker, longer or moved rebuilds the part, and a shaft face or edge that no longer resolves fails it with the reason (`seat: …`).
- **Copies, moves and reparents** carry the seat's link like a sweep's `body_links`; the occurrences a feature refers to and the design policy see it.

| Query | Fields | Result |
|---|---|---|
| `seat_frame` | `seat` (as a feature takes it), `component` (the seated feature's; the active one without it) | where the seat puts a part at the timeline marker, in that component's coordinates: `origin`, `axis` (unit, into the shaft or hole), `end` (the end measured from), `diameter` (null on an axis on its own), `length` (the cylindrical face's along the axis), `hole` (a hole's wall); an error when the shaft is not round or does not resolve |

`pulley_values` and `gear_values` resolve a definition's seat the same way (`bore_diameter`, `shaft_diameter`, `seat`).
