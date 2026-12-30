# `wing_structure`

`wing_structure` makes the ribs and the spars of an earlier `wing` of the same component, to its shape.

A feature definition of type `wing_structure` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Wing Structure: ribs and spars](../topics/wing-structure-ribs-and-spars.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "overrides": [
      {
        "material": "plywood_birch",
        "rib": "r1:root",
        "thickness": "3 mm"
      }
    ],
    "ribs": [
      {
        "distribution": {
          "spacing": "100 mm",
          "type": "max_spacing"
        },
        "id": "r1",
        "material": "wood_balsa",
        "thickness": "RibThickness = 2 mm"
      }
    ],
    "skin": {
      "lower_allowance": "1.5 mm",
      "upper_allowance": "1.5 mm"
    },
    "source": "F1",
    "spars": [
      {
        "clearance": "0.15 mm",
        "end": {
          "at_ratio": "100 %",
          "chord_ratio": "30 %",
          "panel": "p1"
        },
        "id": "s1",
        "material": "carbon_fiber",
        "name": "Main Spar",
        "section": {
          "diameter": "12 mm",
          "type": "tube",
          "wall": "1 mm"
        },
        "start": {
          "at_ratio": "0 %",
          "chord_ratio": "30 %",
          "panel": "p1"
        }
      }
    ],
    "type": "wing_structure"
  }
}
```

## In the reference

`wing_structure` makes the ribs and the spars of an earlier `wing` of the same component, to its shape. It reads the wing's definition, not its body: a wing that is hidden, or cut by a later feature, gives the same ribs, and every change of the wing changes them. Ribs are flat profiles with their openings in them, or follow the wing across their thickness.

```json
{"type": "wing_structure", "source": "F1",
 "skin": {"upper_allowance": "1.5 mm", "lower_allowance": "1.5 mm"},
 "ribs": [{"id": "r1", "distribution": {"type": "max_spacing", "spacing": "100 mm"},
           "thickness": "RibThickness = 2 mm", "material": "wood_balsa"}],
 "overrides": [{"rib": "r1:root", "thickness": "3 mm", "material": "plywood_birch"}],
 "spars": [{"id": "s1", "name": "Main Spar",
            "section": {"type": "tube", "diameter": "12 mm", "wall": "1 mm"},
            "start": {"panel": "p1", "at_ratio": "0 %", "chord_ratio": "30 %"},
            "end": {"panel": "p1", "at_ratio": "100 %", "chord_ratio": "30 %"},
            "clearance": "0.15 mm", "material": "carbon_fiber"}]}
```

| Field | Meaning |
|---|---|
| `source` | the wing. A wing without `sections` has the one panel `p1` |
| `panels` | the ids of the wing's sections it reaches over; left out: all |
| `sides` | of a wing with both halves: `both` (left out), `first` or `mirrored` |
| `source_use` | `reference` (left out): the wing is only the shape, and its bodies are left out of mass, parts lists and every output that names no bodies. `physical`: they count as any body |
| `skin` | `upper_allowance`, `lower_allowance`: room for a skin, square to the wing's surfaces; left out: none |
| `ribs` | [rib groups](../topics/wing-structure-ribs-and-spars.md#rib-groups) |
| `overrides` | [single ribs' own values](../topics/wing-structure-ribs-and-spars.md#overrides-of-single-ribs) |
| `spars` | [spars](../topics/wing-structure-ribs-and-spars.md#spars-and-their-openings) |
| `minimum_material` | what an opening leaves to the rib's edge or to another opening at least before that is a warning; left out: 2 mm |
| `output` | `bodies` (left out), `components` (a component for each body) or `joined` (what touches is one solid) |
| `edges`, `skins`, `lightening`, `joints`, `controls` | [edge stock, skins, lightening openings, joints and control surfaces](../topics/wing-edges-skins-joints.md); left out: none |

A structure has at least one rib group, spar, edge member, skin, joint or control surface. A group also has `grain`, how the fibers of its sheet run (`chord`, left out, `span` or `diagonal`). Every length, angle and share is a value (a number, an expression or a parameter); a `_ratio` also takes a percentage. The slots are named by the ids, never by the place in a list: `ribs[r1].thickness`, `ribs[r1].distribution.spacing`, `overrides[r1:root].thickness`, `overrides[r1:p1.3/6/root-p1].thickness` (with the rib's `of` and `between`), `spars[s1].section.diameter`, `spars[s1].start.chord_ratio`, `skin.upper_allowance`.

### Rib groups

| Field | Meaning |
|---|---|
| `id` | `r1` to `r999`, each once |
| `name` | the ribs are named after it: Rib 1, Rib 2 and so on, from the root; left out: Rib |
| `panels` | the sections' ids; left out: all of the structure's |
| `distribution` | how a stretch (a panel, or with `boundary_ribs` false all neighboring panels together) is divided, below |
| `root_rib`, `tip_rib`, `boundary_ribs` | whether the ends and the panels' shared stations have a rib; left out: true |
| `doubled` | the ends with two ribs: `root`, `tip` or a section's id for the station outside it; `double_gap` is left between them |
| `start_offset`, `end_offset` | how far from its ends the ribs start and end |
| `exclude` | ribs left out, by their keys without the group: `"p1.3"`; stored with their [places](../topics/wing-structure-ribs-and-spars.md#overrides-of-single-ribs), `{"rib": "p1.3", "of": 6, …}` |
| `extra` | more ribs: `id` (`x1` to `x389`), `panel` and `distance` from its inner end, or `ratio` of its span |
| `thickness` | of the ribs. A rib is centered on its place; those of the root and the tip lie inside the wing. With both halves the root's is one, centered on the root's plane, unless doubled |
| `material` | a material's id |
| `orientation` | `{"type": "root"}` (left out: parallel to the root), `span` (square to the quarter chord line), `spar` with `spar` (square to that spar, which is straight, or straight in every panel) or `angle` with `angle` (turned from the root's plane; positive: the trailing edge outwards) |
| `chord_start_ratio`, `chord_end_ratio` | half ribs: from where to where on the chord |
| `leading_edge_setback`, `trailing_edge_setback` | how much shorter the ribs are at those edges |
| `clearance`, `upper_allowance`, `lower_allowance` | room all round, and the group's own room for a skin in place of the structure's |
| `mode` | `flat` (left out): the outline in the rib's middle plane, extruded; two plane faces. `conforming`: the wing's inside itself between the rib's faces |

| `distribution.type` | Ribs in a stretch |
|---|---|
| `count` with `count` | that many, evenly, the stretch's two ends among them |
| `spacing` with `spacing` | from the start at that distance, and one at the end |
| `max_spacing` with `spacing` | evenly, no farther apart than that |
| `positions` with `positions` | only there: each an `id` (`x1`) and a `distance` from the start of the group's first panel, or a `ratio` of all its panels' spans |

Ribs at one place are one rib: of a group the one at a panel's end before one inside, and that before an extra one; of two groups the earlier one's, unless they have different parts of the chord. A rib nearer to an end of the structure's panels than half its thickness moves in as far.

A rib's **key** says where it comes from: `r1:root`, `r1:tip`, `r1:p1` (at the station outside the panel `p1`), `r1:p1.3` (the third inside the stretch that starts with `p1`), `r1:x1` (an extra one), with `+` behind the outer one of a doubled pair and `:m` on the mirrored half.

### Overrides of single ribs

An override has the `rib`'s key and any of a group's `thickness`, `material`, `orientation`, `chord_start_ratio`, `chord_end_ratio`, setbacks, `clearance`, allowances and `mode`, and `cutouts`: `spar`, and its `type` or `clearance` in this rib. A key without `:m` is for both halves.

The key alone means the rib as the structure is now. The feature is stored with where that rib is in its stretch: `of` (the stretch's intervals), `between` (its two ends, `root` or a section's id) and `share` (the rib's share of the way between them). With another number of ribs later the override goes to the rib at the same share between the same ends, 3 of 6 to 4 of 8. When there is none, or the stretch has other ends (a panel was split, `boundary_ribs` changed), it is not given to a neighbor: the feature warns (`unresolved_override`), and the query lists the ribs to choose from. A rib in `exclude` is stored and found in the same way.

Send the three back as they are when you edit something else. To give an override to another rib, change `rib` and leave the three out. Only some of them is an error, but `of` alone is taken while it is the number there is now. Two overrides for one rib are refused, told by the ribs they mean now, not by their keys.

```json
{"cmd": "edit_feature", "uid": "F2", "def": {"type": "wing_structure", "source": "F1",
 "ribs": [{"id": "r1", "distribution": {"type": "count", "count": 7}, "thickness": 2}],
 "overrides": [{"rib": "r1:p1.3", "thickness": 4,
                "cutouts": [{"spar": "s1", "type": "slot_above"}]}],
 "spars": [{"id": "s1", "section": {"type": "rod", "diameter": 6},
            "start": {"panel": "p1", "at_ratio": 0, "chord_ratio": 0.3},
            "end": {"panel": "p1", "at_ratio": 1, "chord_ratio": 0.3}}]}}
```

### Spars and their openings

| Field | Meaning |
|---|---|
| `id`, `name` | `s1` to `s499`, each once; the name is its body's, left out: Spar |
| `section` | `rod` (`diameter`), `tube` (`diameter`, `wall`), `rectangle` (`width` along the chord, `height`), `square_tube` (`width`, `wall`), `rectangular_tube` (`width`, `height`, `wall`), `upper_cap` and `lower_cap` (`width`, `thickness`, against the inside of the wing's surface) or `web` (`thickness`, `lower_margin`, `upper_margin`) |
| `start`, `end` | `panel`, with `at_ratio` or `at_distance` from its inner end, and `chord_ratio` or `chord_distance` from the leading edge |
| `vertical` | `reference` (`middle`, left out: halfway between the surfaces; `chord`, `camber`, `upper` or `lower`) and `offset`, upwards |
| `rotation_angle` | the section's, about the axis |
| `path` | `{"type": "straight"}` (left out), `per_panel` (a straight body in every panel), `follow` (one bent at the sections; `follow_sweep`, `follow_dihedral` and `follow_twist` false let go of one) or `custom` with `curves`, a sweep's path |
| `clearance` | the opening's, on every side; the spar keeps its size. Left out: 0 |
| `cutout` | `{"type": "hole"}` (left out), `slot_above`, `slot_below`, `recess_upper`, `recess_lower` or `none` |
| `material` | a material's id |

A straight spar stays straight: when it leaves the wing, that is a warning. A flat rib's opening clears the spar through the whole thickness, also of one that goes through askew. Caps and webs lie against the wing's inside: they take no `offset`, no `rotation_angle` and no `custom` path. On a panel whose chord goes along an ellipse only `follow` keeps them against it all the way: the straight ones lie against it at their ends.

### Bodies, components and materials

- **Bodies** have numbers made of what they are, so that names, materials and later features stay with their rib when others come and go. `ribs[].body` and `spars[].members[].body` of `wing_structure_info` give them: `F2.b1000000` is the root rib of `r1`, `F2.b1001003` its rib `p1.3`, `F2.b1000` the spar `s1`. A joined structure is `F2.b0`.
- **Names** follow the definition until you rename a body: Rib 4, Main Spar, Main Spar Panel 2, Rib 4 (mirrored). They are in the body folders Wing Structure1 Ribs and Wing Structure1 Spars.
- **Materials**: the body's own (`set_body_material`), else the override's, else the group's or the spar's, else what any body has. A design that links this one gives its ribs and spars the same. The built-in ones have typical densities ([Built-in materials](../topics/materials.md#built-in-materials)).
- **`components`**: each body is a component's, kept in step with the structure in the same undo step. An edit that would remove a component with features, components or drawings of its own is refused.
- **The reference wing** is left out of `properties` without `bodies`, of parts lists, exports and prints that name no bodies; such an answer has `left_out`, each with `body`, `name`, `reason`, `"reference": true` and `reference_of`, the structure's name when it is in this design. An export of the visible bodies, or of an occurrence, lists a wing that is among those alone. `save_as_single_body` and a pack's component files list it too, and a URDF package in `skipped`. In `bodies` and `instances` it has `reference` and `reference_of`. Packs, title blocks, purge volumes, the build volume, analyses and CAM setups that name no bodies, contact sets and a cable's obstacles leave it out as well. A component picked as a whole stands for its other bodies, and for the wing when it places nothing else. Named, it is measured and written; a body item puts it on a print plate, where it is printed and analysed. A design that links this one takes it as a reference too. A copy of it (pasted, Move/Copy with Copy, a Mirror or a pattern of bodies) is a reference when the same command copies a body of its structure too, and a body as any other alone.

#### A structure in studies and formulas

An aircraft study takes its wing's shape from a Wing or a Wing Structure by `surfaces[].wing` ([an aircraft linked to its wing](../topics/linked-wings.md)): the outer shape also of open ribs, the structure's ailerons and flaps, and the mass of its parts, each once. `wing_structure_comparison` tells whether two structures have the same outer shape and how their ribs, spars, volume, mass, center of gravity and inertia differ.

The number of ribs, the length of the spars, the volume, the mass and the center of gravity are values of a [Measured Parameter](../topics/feature-definitions.md#a-wings-values) for later features' formulas. The wing and the structure themselves cannot use them.

### What does not fit

What does not fit is a warning of the feature with its places, and the bodies are there to be looked at:

| Kind |  |
|---|---|
| `envelope` | a spar leaves the wing's inside |
| `surface_exit` | an opening breaks through the rib's outline although it is a `hole`, or on a closed side of a slot or a recess |
| `little_material` | less than `minimum_material` is left beside an opening, where a slot or a recess is not open |
| `overlapping_openings` | two openings run into each other |
| `spar_interference` | two spars run through each other; one in the bore of the other does not |
| `disconnected` | an opening parts a rib |
| `past_end` | a leaning rib goes past the wing's end |
| `panel_transition` | a `per_panel` spar passes a panel that the structure leaves out, or two of its pieces are turned against each other where two panels meet |
| `unresolved_override` | the rib of an override or one that was left out, or the spar of an override's opening, is gone, or two overrides are for one rib |

Values that make no part are refused in words, and the design stays as it was: a wall that does not fit its tube, a rib with nothing left between the skins, a spar's end outside its panel, a rib thicker than its panel and those beside it in the structure are long together. A parameter or an edit of the wing that makes a structure impossible stands, and the structure fails until one of them is changed. These are checks of geometric fit. They do not say that a wing is strong enough; say so when you hand a design over.

| Query | Fields | Answer |
|---|---|---|
| `wing_structure_info` | `uid`, a Wing Structure, or `def`, a definition not made yet; with both, `uid` is the feature that `def` edits | `counts`, `sides`, `ribs`, `spars`, `findings`, `unresolved` and `note`, below; for values that make no structure only `error`, a sentence, with `error_detail` and `places` where there are some, and `spars` (ids), `ribs` (the ids of rib groups) and `rib` (a rib's key) where it is about one of those. Nothing changes in the design |

```json
{"query": "wing_structure_info", "uid": "F2"}
```

- `ribs`: `key`, `name`, `body` (its number), `uid` (its body, of a computed feature), `group`, `mirrored`, `panel` (not at the root and the tip), `of`, `between` and `share` (its place in its stretch), `at` (from the root's plane), `thickness`, `material`, `mode`, `plane` (`origin`, `x_axis`, `y_axis`, `normal`), `edge_excess` (how far a flat rib stands out of the wing's inside at most, on a tapered wing), `outline` (a closed line) and `openings` (`spar`, `type`, `outline`);
- `spars`: `id`, `name`, `material`, `section` (the nominal sizes), `cutout`, `clearance`, `opening` (the sizes with the clearance on both sides) and `members`, its bodies: `key`, `name`, `body`, `uid`, `mirrored`, `panel` and `axis` (a line);
- `findings`: `kind`, `message`, `rib` (its key), `spars` (ids), `places` and `amount`, mm, where there is one;
- `unresolved`: `rib` as the override names it, `of`, and `choices`, the keys of the ribs it can be given to; with `"excluded": true` it is a rib of a group's `exclude`.

Lengths are in mm, points in the component's coordinates.
