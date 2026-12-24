# Simulation studies: the mesher's notes of a body's mesh

`simulation_mesh_body` also answers `notes`: the analysis mesher's notes on the body's mesh, in words. A stage that stopped early is one. Another says the remeshed surface was left out because it crossed itself, so the surface was sized by splits and flips alone.

`worst_elements` lists the three elements with the lowest radius ratio in the finished mesh, the worst first, then the one with the dihedral angle nearest 0° or 180° when it is none of them: `radius_ratio`, `min_dihedral` and `max_dihedral` (degrees), `shortest_edge` and `longest_edge` (mm), `corners` (what each of the four lies on: `inside` the body, one face by its surface's kind, `plane`, `cylinder`, `cone`, `sphere`, `torus` or `free-form`, the `edge` between two faces, or a `corner` of three or more), `at` (where each corner is, mm), `off` (how far each lies off the exact surface or curve it belongs on, mm; 0 on a free-form face, where that is not measured), and how many of its six edges run inside the body (`edges_inside`), inside one face (`edges_on_face`) and between two (`edges_between_faces`), with those kept straighter than their face for their elements' validity (`edges_kept_straight`). `poor_elements` counts the elements with a radius ratio under 0.3 by the places their corners lie at (`corners`, in alphabetical order), the five most frequent: `elements`, and `needles`, those whose shortest edge is under a fifth of the longest. The same script prints them as each body's `worst elements:` and `poor elements:` lines.

```json
{"body": "Body1", "volume_difference": -0.0012, "node_distance": 0.004,
 "straightened": 0, "unsnapped": 0, "missing_faces": 0, "notes": [],
 "worst_elements": [{"radius_ratio": 0.31, "min_dihedral": 17.4,
  "max_dihedral": 148.2, "shortest_edge": 0.8, "longest_edge": 2.1,
  "corners": ["corner", "edge", "cylinder", "inside"],
  "at": [[0, 0, 0], [2, 0, 0], [1, 1.5, 0.4], [1, 0.6, 1]],
  "off": [0, 0, 0.03, 0], "edges_inside": 3,
  "edges_on_face": 1, "edges_between_faces": 2, "edges_kept_straight": 0}],
 "poor_elements": [{"corners": ["edge", "edge", "edge", "inside"],
  "elements": 12, "needles": 9}]}
```
