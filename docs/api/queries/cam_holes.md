# `cam_holes`

Lists the holes and bosses of a milling setup's bodies along its Z: their faces, centers, diameters, tops, bottoms and steps, whether through, partial, countersunk or open from the setup's side, and the groups of alike holes; with a drilling, the holes it picks and its Hole Selection adds.

A query of [CAM: Hole Selection on Drill (H1b)](../topics/cam-hole-selection-on-drill-h1b.md). Asked as `{"query": "cam_holes", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- `min` and `max` are refused with it.
- `same_depth`, `same_top` (Only Same Hole Depth, Only Same Z Top Height): only holes as deep as, or with their top level with, a picked hole; refused with no hole picked.
- With a Bottom given, a found blind hole that the drill's tip would go deeper than (the Bottom, lowered by the point and Break-Through Depth with Drill Tip Through Bottom) is refused, at Generate and in `cam_holes`' `drilled`: "Hole Selection found a hole 6 mm deep at X45 Y30: the drilling's Bottom goes deeper. ..." A drill-pointed hole lets the tip go past its wall by the drill's point length.
- Refused on a lathe setup.

## In the reference

A drilling's `kind` takes `holes` (left out: the picks alone, as before): `{mode, min, max, same_depth, same_top, partial}`. The holes it finds in the setup's bodies (`cam_holes`) are drilled after the picked ones, found again whenever the model changes (a new hole of the rule makes the drilling out of date; Generate drills it).

- `mode: same_diameter`: every hole with the diameter of a picked hole (a pick of a hole's wall; a pick of a point or an edge compares with nothing). `min` and `max` are refused with it.
- `mode: diameter_range`: every hole from `min` to `max` (a hole's smallest step; either may be left out, not both; any length, a parameter's expression); no pick needed.
- `same_depth`, `same_top` (Only Same Hole Depth, Only Same Z Top Height): only holes as deep as, or with their top level with, a picked hole; refused with no hole picked.
- `partial` (Include Partial Holes): holes whose wall is not a whole turn too; left out by default.
- A hole is added only when it is `open` (no material over its top from the setup's side); never a boss. Each added hole is a `point` input on its drilled wall (its smallest step) with its placement's occurrence, so Auto Bottom from a blind wall works as for a picked hole (a modelled thread's bore, which has no face: a fixed point on its axis, so it needs Bottom set); a drilling has one Bottom, so holes of different depths need Bottom set or Only Same Hole Depth.
- With a Bottom given, a found blind hole that the drill's tip would go deeper than (the Bottom, lowered by the point and Break-Through Depth with Drill Tip Through Bottom) is refused, at Generate and in `cam_holes`' `drilled`: "Hole Selection found a hole 6 mm deep at X45 Y30: the drilling's Bottom goes deeper. ..." A drill-pointed hole lets the tip go past its wall by the drill's point length. Picked holes are not checked (as before).
- Refused on a lathe setup. A parameter's rename rewrites `min` and `max`, and now also the cycle values `dwell`, `peck_reduction`, `min_peck` and `break_through` (H2a), which are checked when the operation is added or edited.

## Also described in

- [CAM: the holes of a setup's bodies (H1a)](../topics/cam-the-holes-of-a-setups-bodies-h1a.md)
