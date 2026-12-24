# CAM: Helical Bore

A Helical Bore mills round holes and round pockets to size: in each hole the tool goes down a helix from the top to the bottom and once round level there. A hole too wide for one helix is cleared by helices from the middle out, so no core is left standing in a blind hole; a finishing pass, when asked for, is one more helix at the wall after them.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {
  "kind": {"type": "helical_bore", "pitch": 1, "finish": {"stock": 0.1, "feed": 400},
           "holes": {"mode": "diameter_range", "min": 8, "max": 30}},
  "tool": 1}}
```

## A Helical Bore's kind

- `pitch` (Pitch, a length): the most each turn goes down. `angle` (Ramping Angle, degrees): the steepest the tool's center goes down. Both are limits: with both given the shallower holds, turn by turn the same. With no `pitch` a turn goes down at most the smaller of the tool's flute length and diameter; with neither the angle is 3 degrees; a `pitch` alone has no limit of angle.
- `finish` (Finishing Pass; left out: none) `{stock, feed}`: what the roughing leaves on the wall for it (0.1 mm when left out, at most a quarter of the room beside the tool) and its feed (the cutting feed when left out). `{}` is a finishing pass with both by default.
- `holes`: more holes by a rule, as a Drill's ([Hole Selection on Drill](../topics/cam-drill-and-holes.md#hole-selection-on-drill)).
- Of the operation's own fields it uses `depths` `top` and `bottom`, `heights`, `stepover` (how much wider each next helix is; 0.4 of the width the tool's end cuts flat when left out), `stock_to_leave` (the walls), `axial_stock_to_leave` (the floor) and `direction` (climb: counter-clockwise). It has no `step_down`, entry, leads or tabs ("A Helical Bore has no Stepdown: its Pitch and Ramping Angle set how deep each turn goes.").

The holes are cut the nearest next, from the work zero. The tool feeds down only over a hole, from the Feed Height to the top; every move down in the material is a helix. Down it goes no faster than the Plunge Feed: a steep helix is slowed to it. After the level turn it leaves the wall in a half circle and lifts in the middle.

## A Helical Bore's holes and their bottoms

- Inputs: `point` inputs at a hole's wall (a cylindrical face), a circular edge or a sketch circle (`{"sketch": "F3", "curve": "c1"}`); also `edges` and `curves` that are whole circles, and a `face` or `region` whose outline is one circle. A hole is as wide as what is picked.
- With `depths.bottom` left out each hole goes to its own bottom: a wall to where it ends, a hole through the setup's bodies to the stock's bottom, a circular edge that is no hole's to the level floor inside it. A sketch circle does not tell ("A sketch circle does not tell how deep its hole is: set Bottom for this selection.").
- `cam_operation_auto` gives `bottom` as `{value, source}` (`blind_hole`, `stock_cutout`, `picked_floor`) or, for holes of different depths, `{min, max, source: "picks_by_hole"}`; and `bore_angle` (`default`, or `{source: "none"}` beside a `pitch`), `bore_pitch` (`angle`: what the angle gives in the widest hole) and `bore_finish_stock` (`default`).
- A change of a body or sketch the holes are read from puts the toolpath out of date.

## What a Helical Bore refuses

- A tool as wide as a hole or wider ("The tool is as wide as the hole or wider: a helical bore needs a tool narrower than the hole.", with the hole's place).
- A pitch longer than the flutes ("Each turn of the helix goes deeper than the tool's flutes are long: make the pitch smaller."), a hole deeper than the tool sticks out of its holder.
- A tool other than a flat or bull nose end mill.
- A stock to leave or a finishing stock that takes all the room beside the tool, a stepover wider than the tool's flat, a helix of more than 10 000 turns.
- A pick that is no round hole along the tool, a covered hole or material in the way inside it ("Material of the part is in the way inside a picked hole."), a boss inside a picked circle.
- A `bottom` deeper than a blind hole that `holes` found ("Hole Selection found a hole less deep than the Bottom: leave the Bottom empty, so that each hole is cut to its own.").
- A lathe setup, live tools too, in the words of any milling operation that does not go there.

## Helical Bore in Make Hole Operations

In `cam_hole_plan` a group without a thread that no drill at hand fits has `bore`: `{number, name, from, place, diameter}`, the end mill of the setup or the machine that bores it (the widest up to 0.8 of the hole, else the widest that fits, reaching the floor). The group is planned as a Helical Bore (`operation: "helical_bore"`, named `Bore Ø…`, with a finishing pass, each hole to its own bottom) when `tools` chooses an end mill for it, and without a choice when its holes are larger than every drill. It gets no Spot.

## The helix in the programs

The moves are whole turns with Z going down: one G2 or G3 line a turn on every milling post that writes arcs (two half turns where the controller takes no whole turn), short lines where the setup's post has `arcs` off. Simulate, the collision check and the program check read them as any toolpath's.
