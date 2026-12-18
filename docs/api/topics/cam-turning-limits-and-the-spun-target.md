# CAM: turning limits and the spun target

Limits turn one stretch of a part: one feature, a diameter left for a later tool or setup, a bearing seat or a thread kept off, facing stopped short of a centre drill, a bore or a tailstock centre. The spun target turns a mill-turn part to its spun shape before the live tools mill it. Limits only decide where the tool cuts; the design is not changed.

In the application: Turn Roughing's and Turn Finishing's **Limits** (**Limit Z+** for `limit_from`, **Limit Z-** for `limit_to`, **Limit X**), Turn Facing's own **Limits** (**Limit X**; empty: "No limit"), and the setup's **Spun Target** under **Lathe** (app/COMMANDS.md; the user guide's lathe steps).

## Turning limits along Z

A `turn_rough` or `turn_finish` operation's `turning` takes `limit_from` (towards the face) and `limit_to` (towards the chuck), lengths in the work's Z. Each left out: from the face, or to where the part ends; with neither the operation covers its whole side. Between them:

- **The stretch:** the side's profile is cut at the limits, the last point at `limit_from` and the first at `limit_to` (a shoulder at a limit belongs to the neighbour beyond it). The contour is made of that stretch (bridged, or at the plunge angle), so an undercut starting in front of the limit does not hide the stretch.
- **The stock beyond the limits is left as it is**, whatever an operation before did there: the tool's nose never goes past a limit below the stock's surface.
- **At `limit_to`** the contour stops as at a shoulder and goes straight out; it does not go on by the nose radius as it does at the part's end.
- **At `limit_from`** inside the part the tool goes down into the stock from clear of it, no steeper than its entry angle ([Going down into the stock at a limit](../topics/cam-turning-limits-and-the-spun-target.md#going-down-into-the-stock-at-a-limit)).
- **Roughing:** with only `limit_to`, a roughing without a plunge stays a G71 (its profile ends at the limit and goes straight out); with `limit_from` inside the part it is written as moves, as a plunging roughing ([Turn Roughing into undercuts](../topics/cam-turning-into-undercuts.md#turn-roughing-into-undercuts)), leaving the larger stock to leave all round.
- **Finishing** stays a G70 over its blocks.
- **A plunging finish after roughings:** each roughing's limits count; a roughing leaves the stock as it is beyond its own limits.
- **Refused in words:** "The limit towards the face must be in front of the limit towards the chuck.", "The operation's limits leave none of the part's profile between them.", "The operation's limits must be numbers."

## A turning limit in X

`limit_x` (in an operation's `turning`, a diameter in the work's X; left out: no limit) is taken by `turn_rough`, `turn_finish` and `turn_face`, together with the limits along Z and the plunge modes.

- **Roughing and finishing** do not cut past it into the part: on the outside not below it, in a bore not above it. Where the part goes past it the contour runs **along** it, continuous, so the material there is left as a clean diameter; the diameters on the other side of it are cut. The side's profile within the Z limits is clipped to the limit (an arc or a slope crossing it is split where it crosses) before the contour is made from it, so the bridged contour, the plunge contour, the nose compensation and the G71 or G70 profile all keep to it. A roughing without a plunge stays a G71.
- **Facing** stops at it, short of the centre: each pass is fed to the limit, then out along the face it has just cut by the nose's width (at least the clearance), clear of the ridge the nose leaves at the limit, before it comes away from the face; no rapid comes inside that. A limit at or inside where facing ends anyway (0, the centre, or the stock's bore) changes nothing.
- **A finish into an undercut after roughings** checks what each roughing really leaves: a roughing with an X limit leaves the material past it.
- **0** on the outside is no limit (nothing is below it); in a bore a limit at or inside the stock's own bore leaves nothing to open.
- **Refused in words:** "The X limit must not be negative.", "The operation's limits must be numbers.", "Nothing to rough within the X limit: it leaves no stock to cut there.", "Nothing to finish within the X limit: it leaves no stock to cut there." (the side's profile within the limits, clipped to the X limit, nowhere inside the stock) and, for facing, "The X limit is at or outside the stock's diameter: facing has nothing to cut."

## Going down into the stock at a limit

At a `turn_rough`'s or `turn_finish`'s `limit_from` inside the part the tool comes in along Z at a rapid above the stock and goes down into the stock no steeper than its entry angle; what lies under that line is left.

- **The entry angle:** with `plunge` `"tool"` or `"free"` the plunge angle ([CAM: turning into undercuts](../topics/cam-turning-into-undercuts.md)); `"free"` goes straight down (the user makes sure the tool can), and `"tool"` without the insert and holder is refused ("Plunge by Tool geometry needs the insert and holder of tool …"). With `"none"` the tool's back angle less 2 degrees, from its insert and holder.
- **A turning tool or boring bar without its insert and holder** has no known room behind its nose: sent straight down, the edge behind the nose of a usual turning insert would cut the stock in front of the limit, which the limit leaves. Its entry angle is 0, and with `"none"` the operation is refused before any path or G-code: "The tool cannot go down into the stock at the limit towards the face: choose Plunge Free, or a tool whose insert leaves room behind its nose." The same words refuse any entry angle of 0.
- **No entry, no limit on the tool:** an operation without `limit_from`, with only `limit_to`, or with `limit_from` in front of the part's face never goes down into the stock at a limit and works with any tool.
- The roughing, the finish and the finish's check of what the roughings before it leave all take the angle from one place, so a refused roughing counts as one that leaves nothing known.

## The spun target

A lathe setup's `lathe` takes `spun_target` (true; left out of the file when off). The turned profile is then the bodies spun about the spindle axis: the outside at every Z as far from the axis as any body reaches there at any spindle angle, the bore as near as any reaches into it (within the bore's Z), so turning leaves every feature off the section's plane (a boss, a flat, a lug) for the live tools. The stock `around_bodies` is sized round the spun outside. The live tools' operations read the bodies as they are; only the turning profile (`work.turning.part` in `cam_setups`, the turning operations, the simulation's target) changes.

- **How:** the bodies' meshes (0.005 mm deviation, in work coordinates) are read triangle by triangle at their corners' Z, at the section's corners' Z (just above and below each) and every 0.25 mm between: the farthest each reaches from the axis there (the ends of its slice) and the nearest (the slice's point nearest the axis). Where any of them lies more than twice the deviation beyond the section, its readings, moved out by the deviation (in for the bore), join the section's lines; the outside is their upper envelope over Z, the bore their lower one, straight across where they jump.
- **Exact where nothing is off the plane:** a turned part with nothing beyond its section keeps the section's profile as it is, arcs and all. Where the mesh widens it, the section's arcs become short lines within a tenth of the deviation and the mesh's parts stand up to the deviation proud of the bodies.
- **On the sub-spindle** the part's back is spun the same way.
