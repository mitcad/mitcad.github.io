# Shaft grooves

Grooves cut into a cylindrical face, a shaft's side or a bore's wall, to the size a standard gives for its diameter: the groove of a retaining ring, the keyway of a parallel key, or a ring groove of given sizes. The size is read from the tables again at each recompute, so the groove follows the shaft. The command is Shaft Groove in Solid › Create › Machine Elements.

| Standard | For | Sizes |
|---|---|---|
| `din_471` | retaining rings on shafts | 86 shafts from 3 to 300 mm |
| `din_472` | retaining rings in bores | 88 bores from 8 to 300 mm |
| `din_6799` | E-clips on shafts | 18 groove diameters from 0.8 to 30 mm, for shafts from 1 to 42 mm |
| `din_6885_1` | parallel keys, in the shaft and in the hub | 26 keys, for diameters over 6 up to 500 mm |
| `asme_b17_1` | square inch keys, in the shaft and in the hub | 13 keys, for diameters over 5/16 up to 6 1/2 in |

Each section names its two sources and the rows left out: a row stands there only when both sources agree and, for DIN 471 and DIN 472, when its groove's diameter follows its depth. The keyway of a [gear's](../topics/gears.md#gear) and a [pulley's](../topics/pulleys.md#pulley) bore is read from the same table.

## shaft_groove

```json
{"type": "shaft_groove", "body": "F1.b0", "face": "F1:side0", "kind": "retaining_ring",
 "near": [12.5, 0, 60]}
{"type": "shaft_groove", "body": "F1.b0", "face": "F1:side0", "kind": "retaining_ring",
 "standard": "din_6799", "size": 24, "offset": "Bearing + 2 mm", "offset_to": "far_side"}
{"type": "shaft_groove", "body": "F1.b0", "face": "F1:side0", "kind": "keyway", "offset": 5,
 "length": 32, "fit": "tight"}
{"type": "shaft_groove", "body": "F3.b0", "face": "F4:side0", "kind": "keyway", "mate": "F2",
 "mate_link": {"source": "O1", "target": "O2"}}
{"type": "shaft_groove", "body": "F1.b0", "face": "F1:side0", "kind": "custom", "width": 3,
 "diameter": 20}
```

| Field | Value |
|---|---|
| `body`, `face` | the body and its cylindrical face, a shaft's side or a bore's wall |
| `near` | the pick (mm): `offset` is measured from the face's end nearer it (else its low end) |
| `flip` | measure from the face's other end |
| `kind` | `retaining_ring`, `keyway` or `custom` (a ring groove of a given `width` and `diameter`) |
| `standard` | a ring's `din_471` (the default on a shaft), `din_472` (in a bore) or `din_6799`; a keyway's `din_6885_1` (the default) or `asme_b17_1`; not with `custom` or `mate` |
| `size` | a ring's nominal diameter (`din_6799`: the groove's), a key's width (mm); left out, the size for the face's diameter; not with `custom` or `mate` |
| `offset` | from the end to the groove (mm); default the standard's smallest margin, 0 for a keyway and a `custom` groove |
| `offset_to` | a ring's: `near_side` (default) or `far_side`, the wall `offset` runs to; the default offset has the groove's width more to the far side |
| `width` | the groove's width (mm) in place of the table's |
| `diameter` | a ring groove's bottom diameter (mm) in place of the table's |
| `depth` | a keyway's depth (mm) from the round surface's highest point, in place of the table's |
| `length` | a keyway's length (mm), round ends included; default on a shaft the longest standard key that fits from `offset` (the rest of the face where none does or the standard has no lengths), in a bore the rest of the face |
| `ends` | a shaft's keyway: `round` (form A, the default) or `square` (form B) |
| `angle` | a keyway's angle about the axis, from the direction a [spline's](../topics/shaft-splines.md#shaft_spline) tooth 1 is measured from; default 0; not with `mate` |
| `fit` | a keyway's `normal` (default), `tight` or `free`: the width's tolerance class a hole callout writes (N9, P9, H9 on a shaft; JS9, P9, D10 in a bore); the model is nominal |
| `mate` | in a bore: a shaft's keyway, whose standard, size, width and side this one takes |
| `mate_link` | the mate is another component's: the occurrence paths, as a spline's |
| `size_parameter`, `length_parameter` | the feature's own parameters (below); made by the document, left out when it is added |

**The size.** DIN 471 and DIN 472 have a ring for exact diameters: the face's may differ by 0.01 mm. DIN 6799's clips each fit a range of shafts, and the ranges overlap: of the clips that fit, the one with the largest groove diameter is taken, whose groove weakens the shaft least (a 28 mm shaft takes 24). A key fits diameters over one limit up to and including the next. A diameter the table lacks fails the feature and names the nearest sizes (`DIN 471 has no ring for a 23 mm shaft. The nearest sizes are 22 mm and 24 mm: change the shaft, select a Size or use Custom Ring Groove.`); it builds again when the diameter has a size. A given `size` stays when the shaft changes, with a warning when it is not for that diameter.

**The keyway's depth** is DIN 6885-1's t1 in a shaft and t2 in a hub. ASME B17.1 puts half the key's height into each, measured from the key's side: from the round surface's highest point that is H/2 + a in a shaft and H/2 - a + 0.005 in in a hub, a the height of the arc over the key's width.

**Own parameters.** The feature sets the read-only parameters `ring_size1` or `key_size1`, the size it found, and `key_length1`, a keyway's length (`size_parameter` and `length_parameter` in its definition). Other values can use them, and a ring or a key placed on the groove follows them ([Mount frames](../topics/mount-frames.md)). A `custom` groove has none.

**The shape.** The body keeps its id. A ring groove's faces are `wall_a` (nearer the end measured from), `bottom` and `wall_b`; a keyway's `side_a`, `side_b`, `end_a`, `end_b` and `bottom`. A keyway that reaches an end of the face is open there. The result has the frame `groove` (its `mounts`): a ring groove's lies on the axis at the far wall, z out of that wall into the groove; a keyway's in the middle of its bottom, z out of the material, x along the axis. With `mate`, the shaft's keyway's frame is moved to where the two components are assembled, as a [spline's mate](../topics/shaft-splines.md#shaft_spline) is, and the hub's keyway lies on it.

**A mating keyway when components change.** Replace Component of the shaft finds the mate again on the replacement, a keyway for a keyway: a ring's groove or a keyway that mates itself is no counterpart. Without one the mate is listed as not found, and the hub's keyway fails in words (`the component it mates with has no such keyway: pick the shaft's keyway`) until it is given another mate. Save Component as Design of the hub writes the mate's `standard`, the `size` its keyway found, its typed `width` (unless the hub's keyway has one) and the `angle` the two have where they are assembled into the hub's keyway as its own values, and lists the mate among the references (`kind` `mate`). It is refused, naming the hub's keyway, when the shaft's keyway has no result. Save Component as Design of the shaft with `replace` is refused while a hub outside it mates with its keyway ([Linked designs](../topics/replace-component.md)).

**Warnings,** the groove is built: a `size` for another diameter; a ring groove nearer to an end of the face than the standard's smallest margin; a shaft's keyway shorter than the shortest standard key of its width.

**Refused, in words:** a field the kind does not take; a `custom` groove without its width and bottom diameter; a key's standard for a ring or a ring's for a key; a shaft's standard in a bore or a bore's on a shaft; a size the table lacks, with the nearest; a groove that starts before or runs past the end of its face; a bottom not below the shaft's surface or not outside the bore's; a keyway as wide as the shaft, or as deep as its middle, or too short for its round ends; `ends` in a bore; a `mate` on a shaft, or one that is no shaft's keyway, or that is no longer there; a face that is not round; lengths not greater than zero and negative offsets.

A [hole callout](../topics/hole-callouts-and-the-reference-look.md) on a groove's face writes its designation, then its width and its bottom's diameter or its depth: `DIN 471 - 25` and `1.3 H13 × Ø23.9 h12`; `DIN 6885-1 - 8 × 7 × 32` and `8 N9 ↧ 4 +0.2/0`. A given value has no tolerance, a `custom` groove one line (`3 × Ø20`).

## shaft_groove_sizes

| Query | Fields | Result |
|---|---|---|
| `shaft_groove_sizes` | `face` (`{"body", "face"}`, a shaft's side or a bore's wall) and optionally its `component` (the active one without it); or `diameter` (mm) and `hole` (a bore's; default false). Optional `kind` and `standard`: only those | what the standards have for it: `diameter`, `hole`, `length` (the face's; null for a `diameter`), `standards` and `fits` (the width's tolerance class of each `fit`) |

Each of `standards` is one that applies to a shaft or a bore as given: `standard`, `name` (`DIN 471`), `kind`, `by_diameter` (the size a groove without `size` takes, or null), `message` (null, or why there is none, as the feature fails) and `sizes`, all of the standard's:

- a ring's: `size`, `label`, `from` and `to` (the diameters it is for), `ring_thickness`, `width` and `width_tolerance`, `diameter` (the groove's bottom) and `diameter_tolerance`, `margin`;
- a key's: `size`, `label` (`8`, an inch key's `1/4 in`), `over` and `to` (the diameters it is for), `height`, `width`, `depth` (at the diameter asked for) and `depth_tolerance`, `lengths` (the standard's).
