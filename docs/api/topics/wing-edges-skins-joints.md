# Wing edges, skins, joints

A [`wing_structure`](../topics/wing-structure-ribs-and-spars.md) also makes what is built round its ribs and spars. Each list is optional; a structure without them is what it was. Every value is a parameter as a rib group's are, its slot named by the ids: `edges[e1].section.width`, `skins[k1].thickness`, `lightening[l1].kept[x1].start_ratio`, `joints[j1].pins[x1].diameter`, `controls[c1].hinges.width`. Everything is worked out on the wing, so all of it follows the wing, and the ribs and spars make room for it by themselves.

```json
{"type": "wing_structure", "source": "F1",
 "ribs": [{"id": "r1", "distribution": {"type": "max_spacing", "spacing": 100}, "thickness": 2}],
 "spars": [{"id": "s1", "section": {"type": "tube", "diameter": 12, "wall": 1},
            "start": {"panel": "p1", "at_ratio": 0, "chord_ratio": "30 %"},
            "end": {"panel": "p2", "at_ratio": 1, "chord_ratio": "30 %"},
            "path": {"type": "per_panel"}}],
 "edges": [{"id": "e1", "side": "trailing", "section": {"type": "triangular", "width": 25},
            "start": {"panel": "p1", "at_ratio": 0}, "end": {"panel": "p2", "at_ratio": 1},
            "clearance": 0.1, "material": "wood_balsa"}],
 "skins": [{"id": "k1", "name": "D-Box", "end": {"spar": "s1"}, "thickness": 1.5,
            "material": "wood_balsa"}],
 "lightening": [{"id": "l1", "shape": {"type": "round"}, "edge_width": 5, "web_width": 6}],
 "joints": [{"id": "j1", "at": "p1", "section": {"type": "rod", "diameter": 8},
             "chord_ratio": "45 %", "inner_depth": 80, "outer_depth": 80, "clearance": 0.1}],
 "controls": [{"id": "c1", "kind": "aileron", "start": {"panel": "p2", "at_ratio": "20 %"},
               "end": {"panel": "p2", "at_ratio": "90 %"}, "hinge_ratio": "75 %", "gap": 1}]}
```

A place along the span (`start` and `end` of edge stock and of a control surface) is a `panel` with `at_ratio` or `at_distance` from its inner end.

### Edge stock

| Field of `edges[]` | Meaning |
|---|---|
| `id`, `name` | `e1` to `e499`, each once; left out: Leading Edge or Trailing Edge |
| `side` | `leading` or `trailing` |
| `section` | `fitted` (`width`, `end_width`: the wing's own front or rear part), `triangular` (the same at the trailing edge), `rectangle` (`width` along the chord, `height`), `round` (`diameter`) or `sketch` (`profile`: a closed profile with its origin at the edge, x into the wing and y up) |
| `start`, `end` | over which part of the span |
| `clearance` | between the stock and the ribs; left out: 0 |
| `machining_allowance` | left on every side of the blank it is cut from; the finished part and the ribs do not change. Left out: 0 |
| `material`, `grain` | a material's id; `span` (left out), `chord` or `diagonal` |

A member is one body in every panel it reaches. A bar, a rod or a sketched section is cut off at the wing's surface, so that nothing stands out of the wing. The ribs end where the stock begins, over their whole thickness. A `leading_edge_setback` or `trailing_edge_setback` of the rib is not added to that: the larger of the two counts.

### Skins

| Field of `skins[]` | Meaning |
|---|---|
| `id`, `name` | `k1` to `k499`; left out: Skin or Shell |
| `form` | `sheet` (left out): in every panel one body round the nose, or an upper and a lower one where it starts behind the leading edge. `shell`: one closed hollow body over neighboring panels, for printing or laying up |
| `sides` | `both` (left out), `upper` or `lower` |
| `panels` | the sections' ids; left out: all of the structure's |
| `start`, `end` | where on the chord it starts and ends: `ratio`, `distance` from the leading edge, or `spar`, the middle of that spar. Left out: the leading and the trailing edge. `end` at the main spar makes a D-box that follows the spar |
| `thickness`, `lower_thickness` | square to the wing's surface; the lower side's left out: `thickness` |
| `root_wall`, `tip_wall` | a shell's end walls; left out: `thickness` |
| `material`, `grain` | as edge stock's |

The outside of a skin is the wing's surface. What lies under it moves in by its thickness: `skin`, a group's allowances and this thickness are not added, the largest counts. A `flat` rib stands into a skin over the whole chord by its `edge_excess` on a leaning or tapered panel; a `conforming` one touches it all over. `skin` alone is still room for a covering that is not made. Where the sheets of both surfaces reach the trailing edge they meet in the middle of it, and neither goes into the other. A shell goes all round, so it takes neither `sides` nor `start` and `end`. Where a sheet is thicker than the wing toward a sharp trailing edge it ends there; where nothing is left inside, or a tight curve leaves no offset, the definition is refused in words and the design stays as it was.

### Lightening openings

| Field of `lightening[]` | Meaning |
|---|---|
| `id`, `name` | `l1` to `l499` |
| `ribs`, `exclude` | the rib groups' ids (left out: all); ribs without them, by their keys (`r1:root`) |
| `shape` | `round`, `ellipse`, `rounded_rectangle` (`corner_radius`), `outline` (`corner_radius`: along the rib's outline between two upright sides) or `sketch` (`profile`, put into the middle of each bay) |
| `chord_start_ratio`, `chord_end_ratio` | the part of the chord they are in |
| `kept` | parts of the chord that stay whole: `id` (`x1`), `start_ratio`, `end_ratio` |
| `edge_width` | the least distance to the rib's outline |
| `web_width` | the least distance to any other opening |
| `maximum_width`, `maximum_height` | of one opening; a longer bay gets several |
| `minimum_size` | one that would be smaller is left out; left out: 3 mm |

The bays are what lies between the openings for spars, joiners and hinges. An opening that does not fit is left out and told (`opening_skipped`); no width is ever made smaller than asked. An override of a rib has `lightening`, each with the definition's id (`lightening`) and `edge_width`, `web_width`, `maximum_width` or `maximum_height` of its own.

### Joints

| Field of `joints[]` | Meaning |
|---|---|
| `id`, `name` | `j1` to `j499`; left out: Joiner |
| `at` | `root`, or the section at whose outer end the wing comes apart |
| `form` | `straight` (left out) or `angled`: bent at the joint, along each panel |
| `section` | `rod`, `tube`, `rectangle`, `square_tube` or `rectangular_tube`, as a spar's |
| `chord_ratio` or `chord_distance`, `vertical` | where it is in the wing's section, as a spar's |
| `inner_depth`, `outer_depth` | how far it goes into the side nearer the root and the other one, along itself |
| `minimum_depth` | what it goes in at least; left out: one and a half times its height |
| `clearance` | round it in its sockets |
| `sleeve_wall` | the wall of a tube round it in each side; left out: none |
| `pins` | more pins beside it: `id` (`x1` to `x8`), `chord_ratio` or `chord_distance`, `diameter`, `depth` into each side, `clearance` |
| `material`, `sleeve_material`, `pin_material` | materials' ids |

At a joint the station has two ribs, one on each side, and the spars, the edge stock and the skins end there, so that the two sides are bodies of their own; with both halves a joint at the root gives each half its own root rib. The joiner's sockets are openings of the ribs with `joint` in place of `spar`. A joiner does not cut a spar: one in its way is told. `comes_off` of `wing_structure_info` is the direction in which the outer side leaves.

### Control surfaces

| Field of `controls[]` | Meaning |
|---|---|
| `id`, `name` | `c1` to `c499`; left out: Aileron or Flap |
| `kind` | `aileron` (the two sides go against each other) or `flap` (together) |
| `start`, `end` | its span |
| `hinge_ratio`, `hinge_end_ratio` | where on the chord the hinge line is at the start and at the end; left out: as at the start |
| `height` | of the hinge line: `middle` (left out), `upper` or `lower` |
| `gap`, `end_clearance` | from the wing to the hinge line; at each end, left out: 0. In a panel with dihedral the hinge line leans, so the surface moves along the span as it turns and needs room at its ends: about 1.3 mm at 8 degrees on a chord of 230 mm. Too little is told (`control_travel`) |
| `bevel_angle` | of its nose, to both surfaces; left out: 30 degrees |
| `neutral_angle`, `up_angle`, `down_angle` | where it rests, positive with the trailing edge down, and how far it goes from there each way, both positive; left out: 0 and 20 degrees |
| `hinges` | flat hinges of two leaves and a pin: `count`, `width` along the hinge line, `leaf` into each side, `thickness`, `pin_diameter`, `clearance` of their recesses. Left out: none |
| `material`, `hinge_material` | materials' ids |

The surface is a body of its own with the wing's shape behind the hinge line; ribs, skins and edge stock end in front of it. It keeps to one straight hinge line: one that would go over a bend of the wing is refused. Its two sides, the leaves and the pins stay separate bodies also in a `joined` structure, so that a joint of the assembly can turn them. `motion` of `wing_structure_info` has the angles and `ratio`, 1 or -1: how the side moves for one input.

### More findings

| Kind |  |
|---|---|
| `edge_conflict` | edge stock runs into a spar or another member, does not meet its neighbor at a panel break, or does not go on into a wingtip |
| `skin_fit` | two skins lie in one place, or a rib does not touch the skin over it |
| `opening_skipped` | a lightening opening that has no room |
| `joiner_fit` | a joiner or a pin stands out of the wing, does not go in deep enough, or something is in its way |
| `control_travel` | a control surface runs into the wing, a spar or another one between its two ends of travel |

`wing_structure_info` then also has `edges`, `skins`, `joints` and `controls`, each entry with its `members`: `key`, `name`, `body`, `uid`, `mirrored`, `material`, `stock`, and `outline`, `axis` or `hinge_line`. A rib has `stock`, and `lightening` (`id`, `width`, `height`, `outline`) when it has such openings; a finding has `parts`, the ids of the edge stock, skins, openings, joints and control surfaces it is about, when there are some. `stock` is what a part is made from: `form` (`sheet`, `bar`, `rod`, `tube`, `rectangular_tube`, `block`, `shell`, `hardware`), its sizes, `length`, `end_angles` (radians, from square), `grain` and `flat`. A refusal names what it is about in `parts`.
