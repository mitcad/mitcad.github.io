# `welds`

Lists the design's welds with their kind, parts, size, side and process, their joint edges and welds, and their total length, filler volume and mass, with the totals of the welds that are built.

A query of [Queries › welds](../topics/queries.md#welds). Asked as `{"query": "welds", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "welds"
}
```

## In the reference

Lists the design's [weld](../topics/feature-definitions.md#weld) features in timeline order with their totals (the welds that are built).

```json
{"query": "welds"}
```

```json
{"count": 1, "length": 200.0, "volume": 2500.0, "mass": 0.019625,
 "welds": [{"uid": "F3", "name": "Weld1", "kind": "fillet", "side": "arrow", "bead": "solid",
            "process": "135", "size": 5.0, "leg2": 5.0, "penetration": 0.0, "corner": 90.0,
            "body": "F2.b0", "other": "F1.b0",
            "parts": ["Body2", "Body1"], "status": "ok", "joints": 2,
            "edges": ["E{F2:side0|F2:side1}", "E{F2:side1|F2:side2}"], "welds": 2, "spots": 0,
            "all_around": false, "length": 200.0, "section": 12.5, "volume": 2500.0,
            "material": "Steel", "mass": 0.019625}]}
```

A row's `status` is `ok`, `error` (with the `error` a person reads), `suppressed` or `rolled_back`; a weld not built has no joints, length, volume or mass. `length` is the welds' total length along their joint edges (mm, spots 0), `section` the bead's section (mm², a spot's nugget's round section), `volume` the filler metal's (mm³: a solid bead's as the kernel measures it, a cosmetic one's its section along its length and round its corners; spot and stake welds lay none), `mass` the filler's (kg) of the density of the first part's material (steel when it has none), `all_around` whether the joint edges close a loop, with no gap along them. A fillet that leaves places of its joint out ([below](../topics/fillet-welds-leaving-a-flat-out.md)) has them as `gaps`, each its `length` along the edge (mm) and its middle `at`; they are in no length, volume or mass. A fillet's row has its second leg `leg2` and its `penetration` (also where the definition leaves them out), its `root_gap` where it has one, its `bevel_height` and `gap_height` where the definition has them and, when built, the `corner` it lies in (degrees between the parts' faces); a groove's its bevel angles `bevel1` and `bevel2`, their sum `angle` (degrees), its root gaps `root_gap1` and `root_gap2` on the two sides of the joint and their sum `root_gap` (mm) and its `cap_overlap` where the definition has it. Either has `gap_depth`, `contour` and `contour_height` where the definition has them, and `fill_gap` when it is `false`. An intermittent weld has its `weld_length` and `pitch`, a spot weld's its `pitch`.

`parts_list` and `build_cut_list` take `"welds": true`: their answers then carry the same rows as `welds` beside their own (the Bill of Materials' and the cut list's exports list the welds after their tables).

## Also described in

- [Feature definitions › weld](../topics/feature-definitions.md#weld)
- [Feature definitions › weld › Gap, bevel height and contour of a weld](../topics/feature-definitions.md#gap-bevel-height-and-contour-of-a-weld)
- [Groove welds along seams and gaps](../topics/groove-welds-along-seams-and-gaps.md)
- [Fillet welds leaving a flat out](../topics/fillet-welds-leaving-a-flat-out.md)
- [Component libraries › The parts list](../topics/component-libraries.md#the-parts-list)
- [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries)
- [BUILD: profile assemblies › The cut list](../topics/build-profile-assemblies.md#the-cut-list)
- [Piping](../topics/piping.md)
- [All welds of a frame](../topics/all-welds-of-a-frame.md)
