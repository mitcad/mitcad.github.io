# Accessibility analysis

Which faces of bodies a tool reaches from a direction or a plane, the rest of the design in its way; an analysis only. Worked out in Rust on the triangle meshes Print Analysis uses, in design coordinates; no kernel method of its own.

Each triangle is sampled (up to 8 × 8 pieces, about one per 2 mm). A sample is reached, without a tool radius, when its face turns towards the tool (a face square to the direction is not) and the ray from it meets no triangle; with a tool radius `r`, when the ball of radius `r` touching the face from outside moves away without cutting into a triangle by more than the meshes' accuracy (three times the mesh deviation): the face may be square to the direction, not turned away, and a slot, hole or pocket corner narrower than the ball is not reached. The direction method goes to far away; the plane method goes square to the plane from either side and stops there (a sample on the plane is reached). A face is `accessible` when all its samples are reached, `inaccessible` when none is, else `partial`; areas are the mesh's.

An accessibility analysis is kept in the document as an [analysis](../topics/analyses.md) with `"type": "accessibility"` (default name `Accessibility1`, `Accessibility2`, …):

```json
{"type": "accessibility", "bodies": ["F2.b0"], "direction": {"body": "F2.b0", "face": "F2:end_a"},
 "occurrence": "O1", "flip": false, "tool_radius": 3, "obstacles": [{"body": "F4.b0"}, {"occurrence": "O2"}]}
```

| Field | Value |
|---|---|
| `bodies` | body uids, at least one, each where Print Analysis places it |
| `method` | `direction` (the default) or `plane` |
| `direction` | towards the tool, as a [draft analysis](../topics/draft-analysis.md)' `pull`; left out: +Z. Not with the plane method |
| `plane` | the plane method's plane (needed there; not with the direction method) |
| `occurrence` | the direction's or plane's occurrence, as a section's |
| `flip` | the direction reversed; not with the plane method |
| `tool_radius` | mm, 0 or more (default 0: a ray) |
| `obstacles` | picks `{"body"}` (its every placement), `{"body", "occurrence"}` or `{"occurrence"}` (every body it places, without a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) where there is another; `""` all); empty: only the analysed bodies; left out: every shown body but a reference wing |

The analysed bodies are always in their own way. Other fields are refused; so are no body, a negative tool radius, the plane method without a plane, and a body, obstacle, occurrence or direction not there at the marker. The `analyses` query adds `approach` (`{"direction": [x, y, z]}` or `{"plane": {"origin", "normal"}}`, design coordinates) or `error` in words. Reorient turns the direction and plane with the bodies.

| Query | Fields | Result |
|---|---|---|
| `accessibility_analysis` | `bodies` (all at the marker when empty or left out), `method`, `direction`, `plane`, `occurrence`, `flip`, `tool_radius` (0), `obstacles` (every shown body when left out or null) as above, `deviation` (mm; the 3MF export's 0.03 when left out), `triangles` (true; false: the numbers and faces only) | `direction` (unit, design coordinates) or `plane` {`origin`, `normal`}, `method`, `tool_radius`, `obstacles` (how many placed bodies are in the way), `bodies`: [{`body`, `name`, `area`, `accessible_area`, `partial_area`, `inaccessible_area` (mm²), `accessible_share`, `partial_share`, `inaccessible_share` (0 to 1), `reached_area`, `reached_share`, `faces`: [{`face` (its topological name; null for a mesh body), `index` (in the kernel's order), `class`, `area`, `reached_share`, `min`, `max` (the box around it, design coordinates)}], `triangles`: {`accessible`, `partial`, `inaccessible`: [[x, y, z, x, y, z, x, y, z], …] (each face's triangles in its face's class)}}], and `area`, the three classes' areas and shares, `reached_area` and `reached_share` of all of them |

A body, reference or obstacle that is gone answers `{"error": ...}`; settings out of range and unknown fields are refused. It runs as a model job that can be cancelled, and results are kept by the bodies' shapes and placements, the mesh tolerance and the settings. In the application: Inspect › Accessibility Analysis (app/COMMANDS.md).
