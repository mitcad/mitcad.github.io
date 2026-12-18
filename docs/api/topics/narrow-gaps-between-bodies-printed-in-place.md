# Narrow gaps between bodies printed in place

Parts printed in place (a hinge and its pin, a captive part) fuse when the gap between them is under about 0.3 mm. `interference` finds bodies that overlap; `print_min_gap` finds those that lie too close where they do not touch. It is an analysis only: no body, feature or export changes.

| Query | Fields | Result |
|---|---|---|
| `print_min_gap` | `bodies` (body uids; empty or left out: the printed bodies at the marker, solids and mesh bodies), or `plate` (a [print plate](../topics/print-plates.md) by id or name: the printed bodies that print on it; not both), `gap` (mm, greater than zero; left out: the design's user parameter `print_in_place_gap` when it is a length greater than zero, else 0.3 mm) | `gap`, `gap_from` (`query`, `parameter` or `default`), `bodies` (how many were checked), `pairs`: [{`a`, `b` (body uids), `names`, `distance` (mm), `on_a`, `on_b` (the closest points, design coordinates), `touches` (the bodies touch elsewhere: the gap is beside their contact)}], the closest first, `closest` (the smallest distance, `null` without pairs), `touching` (pairs that touch or overlap; their contact is `interference`'s), `unmeasured` (pairs that touch whose faces the kernel could not measure: a narrow gap beside their contact is not ruled out) |

- **Narrow:** a pair whose smallest distance is more than 0.000 001 mm and less than the gap by more than 0.000 001 mm. A pair at the gap or farther is not reported.
- **Touching pairs:** bodies that touch or overlap are counted in `touching`; a body inside the other's material is left at that. For the others the faces are measured pair by pair (only faces whose boxes lie within the gap of each other): a pair of faces that touch or cross is the contact and left out; any other pair narrow by the rule above whose faces face each other across air is a gap, and the smallest is reported with `touches: true`, its distance and closest points. Faces face each other when each one's outward normal at its closest point lies within 30° of the line to the other face. So a peg in its hole beside a face the bodies lie on together is found (the walls of the peg and the hole face each other), while a face that only meets the contact at its edge (the side of a block above the face it stands on, the top of a plate beside the peg at the hole's rim) is not a gap, and walls of bodies that overlap face away from each other and are not either. A face pair that touches anywhere is a contact as a whole: a peg leaning on one side of its hole has no gap reported on the other. A kernel that cannot measure the faces leaves the pair in `unmeasured`.
- **Where:** each body where it is shown in the design, as the other print queries place it (its first shown occurrence, else its first one), so a plate's occurrence item is measured as assembled. The 3MF export lays separate pieces of a plate apart; this query measures the bodies in place.
- **Cost:** only pairs whose boxes lie within the gap of each other are measured; their distances are kept by the two bodies' shapes and placements, so asking again, with another gap too, measures nothing again. A touching pair's faces are kept by the two bodies and the gap asked for. Run inside a model job, the query checks the cancel request between pairs (`the computation was canceled`).
- **Errors:** a body that is not there at the marker, or a distance the kernel cannot measure, answers `{"error": "..."}`; an unknown plate, `bodies` with `plate`, a gap that is not greater than zero and unknown fields are refused.
- **Print Analysis:** a print analysis' `min_gap` (`{"enabled": true, "gap": null}` by default, see [Print analysis](../topics/print-analysis.md)) asks this query for its bodies when it has two or more. The application lists the pairs with their distances, draws each gap's closest points and a marker at the smallest one, and logs `narrow gaps under 0.3 mm: Body1-Body2 0.20 mm`. Without pairs it says no bodies are closer than the gap where they do not touch, or, when touching pairs were `unmeasured`, that none was found and how many touching pairs could not be checked (the log adds `(1 touching not checked)`).
- **Design review:** the rule `min-gap` ([Design review](../topics/design-review.md)) asks it for the checked bodies of each plate.
- **The gap's parameter:** `print_in_place_gap` is one of the [printed fit parameters](../topics/printed-fit-parameters.md); the query reads it and creates nothing.

```json
{"query": "print_min_gap"}
{"query": "print_min_gap", "plate": "Hinge", "gap": 0.4}
→ {"gap": 0.4, "gap_from": "query", "bodies": 2, "closest": 0.2, "touching": 0, "unmeasured": 0,
   "pairs": [{"a": "F2.b0", "b": "F4.b0", "names": ["Pin", "Knuckle"], "distance": 0.2,
              "on_a": [20, 10, 10], "on_b": [20.2, 10, 10], "touches": false}]}
{"query": "print_min_gap", "bodies": ["F9.b0", "F11.b0"]}
→ {"gap": 0.3, "gap_from": "default", "bodies": 2, "closest": 0.1, "touching": 1, "unmeasured": 0,
   "pairs": [{"a": "F9.b0", "b": "F11.b0", "names": ["Plate", "Wheel"], "distance": 0.1,
              "on_a": [112.6, 10, -2.5], "on_b": [112.5, 10, -2.5], "touches": true}]}
```

The second is a wheel lying on a plate with its peg in the plate's hole, 0.1 mm wider all round: the bodies touch, and the gap is the peg's.
