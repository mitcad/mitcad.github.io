# CAM: turning into undercuts

A `turn_rough`'s or `turn_finish`'s `kind` takes `plunge`: how it goes into undercuts, walls that fall towards the chuck (a neck, a recess in a bore, a ball's back).

| `plunge` | Meaning |
|---|---|
| `"none"` | Don't plunge; the default, left out of the operation when it is the choice: every undercut bridged. A roughing stays a G71 |
| `"tool"` | Tool geometry: down walls as steep as the tool's back angle (from its insert and holder) less 2 degrees, so that the trailing edge clears the wall it has cut; where a wall is steeper the contour leaves it along a line at that angle until the line meets the part again, and what lies under the line is left. A tool without its insert and holder fails the operation in words: "Plunge by Tool geometry needs the insert and holder of tool 1: give them in Machines and Tools (Edit Tool), or choose Free or Don't plunge." |
| `"free"` | Down every wall, however steep (90 degrees); the user makes sure the tool and its holder reach |

In the application: Turn Roughing's and Turn Finishing's **Plunge** (app/COMMANDS.md, the turning panels; the user guide's lathe steps).

## Turn Finishing into undercuts

The finish takes the undercut in one pass, so with `"tool"` and `"free"` the depth it goes under the bridged contour (radius, measured along X at every point of the contour, between the vertices of an arc too) must not pass the insert's depth of cut (the tool's `flute_length`), unless the roughings before it leave less there ([Turn Roughing into undercuts](../topics/cam-turning-into-undercuts.md#turn-roughing-into-undercuts)). With no roughing that counts, the operation fails with the depths in words: "The undercut is 2 mm deep (radius), 1 mm deeper than the insert's depth of cut (1 mm): rough it first with a Turn Roughing that plunges, finish it with Don't plunge, or with an insert that cuts that deep.", the deepest point of the contour as its place (a point, painted on hover), and the detail for agents with where it is: "The undercut at Z -12 is 2 mm deep (radius), 1 mm deeper than the insert's depth of cut (1 mm)." (work Z; in the raw `error`'s placed tail). An undercut within the insert's depth of cut is finished whether a roughing is before it or not.

A plunging finish is a G70 only where its contour is the roughing's (a part without an undercut); otherwise `cam_post` writes it move by move.

## Turn Roughing into undercuts

With `"tool"` or `"free"` the roughing goes into the undercuts:

- **The contour** is the finish's contour at the plunge angle, offset all round by the larger of `stock_to_leave` (radial, X) and `stock_to_leave_z` (axial, Z): a true offset of the contour, so a wall, a floor and a wall falling towards the chuck each keep that much. (A shift by the two allowances, as G71 makes it, would leave less than either on a wall falling towards the chuck.) Without a plunge the two allowances stay as they are: X on the diameters, Z on the faces.
- **Levels** one `depth_of_cut` apart from the stock's surface (the outside's, or the bore's) down to the contour's deepest point. Each level cuts along Z wherever the contour is below it. A pass open to the face starts in front of it; a pass inside a pocket starts with a feed in X down to its level where the contour falls through it, on a wall no steeper than the plunge angle.
- **Pocket by pocket**, depth first: each pocket is taken to its bottom before the next. Between passes the tool travels only over stock already cut (the level above's after its retract) and backs off at 45 degrees by `retract`, never more than half the pass, so it stays clear of the pocket's far wall.
- **Then once along the contour**, and back to the start.
- **Written as moves:** a G71 cannot plunge. A roughing without a plunge stays a G71 where the post writes cycles, in the same program too; `cam_post` writes the plunging one's generated moves.

**A plunging finish after roughings** may take an undercut deeper than its insert's depth of cut when the roughings before it leave no more than the insert cuts. The roughings that count: `turn_rough` operations before the finish in the setup, of the finish's side and on its spindle (`sub_spindle` alike), following the same geometry (the same points profile, or both the model), not suppressed, not refused for their place (the main spindle's after the sub-spindle's), and whose toolpath can be computed (its tool, its values and its passes valid); each within its own limits. One roughing at angle `a` leaves, at a point of the finish's contour, the depth from that point up to the roughing's own contour at `a` (along X, as the finish's refusal measures the undercut; zero where the roughing plunged at least as far), plus the larger of its two stocks to leave, plus by how much its nose radius is bigger than the finishing tool's (what it leaves in the inside corners). The least any of them leaves counts, at the point where it is most. With one that leaves too much, the finish fails in words: "After the roughing before it, 2.2 mm (radius) is left in the undercut, 0.7 mm more than the insert's depth of cut (1.5 mm): let the roughing plunge as far as the finish or leave less stock, or finish it with Don't plunge.", the point as its place, and for agents "After the roughing before it, the undercut at Z -12 has 2.2 mm (radius) left, 0.7 mm more than the insert's depth of cut (1.5 mm)."

**Out of date:** a plunging finish's fingerprint holds those of the roughings of its side before it on its spindle, in order: editing one (its kind, tool, depth of cut, stocks to leave, heights), suppressing it, or moving it or the finish across the other puts the finish out of date too; the other operations stay as they were.
