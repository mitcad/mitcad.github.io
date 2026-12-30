# `wing_info`

Gives a wing's numbers from its feature or a definition not made yet: the half span with and without the wingtip, the wingspan and the area, each station's place, chord, incidence and airfoil, each panel's outline and transition, a winglet's lengths, or in words why the values make no wing.

A query of [Wing: a solid panel from two airfoils › A wing of several sections](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections). Asked as `{"query": "wing_info", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid`, `def` |  |  |  |  | or both as above |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "wing_info",
  "uid": "F1"
}
```

## Result

Answer: the numbers and lines below; for values that make no wing only `error`, a sentence, with `error_detail` and `places` where there are some

## In the reference

```json
{"query": "wing_sections", "op": "split", "section": "p1", "at_ratio": "50 %",
 "def": {"type": "wing", "plane": "xy", "span": "Span = 800 mm", "root_chord": "300 mm",
         "root_profile": {"type": "naca_four_digit", "camber_ratio": 0,
                          "camber_position_ratio": 0, "thickness_ratio": "12 %"},
         "operation": "new_body"}}
{"query": "wing_info", "uid": "F1"}
```

`wing_info` answers in mm, mm² and radians:

- `half_span` (the panels' spans together), `half_span_with_tip`, `wingspan` (from one end to the other with the wingtips; of a single half the same as `half_span_with_tip`) and `planform_area` (each panel's mean chord, along its chord distribution, times its span, of every half there is, without the wingtips);
- `stations`, the root's first: `id` (`root` or the section's), `name`, `at` (its distance from the root's plane), `point` (its quarter chord before the incidence), `chord`, `incidence_angle`, `twist_angle` (against the station before; null at the root), `profile` (the airfoil's designation or its file's name; null when it has none) and `outline`;
- `panels`: `id`, `name`, `start` and `end` (distances from the root's plane), `chord_distribution` (`linear` or `elliptical`), `outline` (a closed line round the panel: its inner section, trailing edge, outer section and leading edge) and `station` (the closed outline of its outer section);
- `mirrored_panels` with both halves: the same of the mirrored one;
- `tip_alignment` with an aligned wingtip: `chord_ratio` (the point of the chord), `line` (that point's line through the last panel and on to the tip's end, without the tip's own `offset`, `height` and `sweep_angle`) and `end_point` (where the tip has that point with them); of a wing with both halves the first one's;
- `developed_half_span` and `developed_wingspan`: the same along the wing as seen from the front, its dihedral and a winglet's length with it;
- `transition` of each of the `panels`: `break`, `tangent` or `smooth`;
- `winglet`, and `mirrored_winglet` with both halves: `developed_length`, `junction_length` (the bend's), `projected_span` and `projected_height` (the tip's quarter chord from the last station, negative below it) and `stations`: where it starts, where its bend ends and its tip, each with `along`, `point`, `x_axis`, `y_axis`, `normal`, `chord`, `incidence_angle` and `outline`.

## Also described in

- [Wing: a solid panel from two airfoils › A wing of several sections](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections)
