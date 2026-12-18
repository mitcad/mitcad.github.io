# CAM: A limit in X on turning

**`limit_x`** (in an operation's `turning`, a diameter in the work's X; left out: no limit, and nothing changes) is taken by `turn_rough`, `turn_finish` and `turn_face`, together with the limits along Z and the plunge modes ([Turning limits and the spun target](../topics/cam-turning-limits-and-the-spun-target.md)). It only decides where the tool cuts; the design is not changed.

- **Roughing and finishing** do not cut past it into the part: on the outside not below it, in a bore not above it. Where the part goes past it the contour runs **along** it, continuous, so the material there is left as a clean diameter; the diameters on the other side of it are cut as before. The side's profile within the Z limits is clipped to the limit (an arc or a slope crossing it is split where it crosses) before the contour is made from it, so the bridged contour, the plunge contour, the nose compensation and the G71 or G70 profile all keep to it. A roughing without a plunge stays a G71.
- **Facing** stops at it, short of the centre: each pass is fed to the limit, then out along the face it has just cut by the nose's width (at least the clearance), clear of the ridge the nose leaves at the limit, before it comes away from the face; no rapid comes inside that. A limit at or inside where facing ends anyway (0, the centre, or the stock's bore) changes nothing.
- **A finish into an undercut after roughings** checks what each roughing really leaves ([Turn Roughing into undercuts](../topics/cam-turn-roughing-into-undercuts.md)): a roughing with an X limit leaves the material past it, so the check only gets stricter.
- **0** on the outside is no limit (nothing is below it); in a bore a limit at or inside the stock's own bore leaves nothing to open.

**Refused, in words:** "The X limit must not be negative.", "The operation's limits must be numbers.", "Nothing to rough within the X limit: it leaves no stock to cut there.", "Nothing to finish within the X limit: it leaves no stock to cut there." (the side's profile within the limits, clipped to the X limit, nowhere inside the stock) and, for facing, "The X limit is at or outside the stock's diameter: facing has nothing to cut."

In the application: **Limit X** under Turn Roughing's and Turn Finishing's **Limits**, and under Turn Facing's own **Limits** (empty: "No limit"; app/COMMANDS.md).
