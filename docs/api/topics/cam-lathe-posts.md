# CAM: lathe posts

`cam_post` writes a lathe setup's program in its dialect (the setup's `dialect`, else its machine's `controller`), reads it back before giving it, and refuses a program that does not read back as meant. The milling dialects do not post a lathe setup ("MitCad does not write lathe G-code for that controller."). The dialects, their labels and `cam_post`'s fields are in [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Blocks of the user's own: [CAM: manual G-code](../topics/cam-manual-g-code.md).

## Fanuc (turning)

`fanuc_turning`: `%`, the program number, X as a diameter, G99 feeds per revolution, G50/G96/G97, G71/G70 and the two-block G76 when `post.canned_cycles`, else G1, G2, G3 and G32; the tool change `T<station><offset>` (`T0101`, [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)). Live tools, planes and the sub-spindle are written as their sections say. `cycles` lists the cycles written (`[["G71", line], ...]`).

## LinuxCNC (turning)

A lathe's `controller` may be `linuxcnc_turning` ("LinuxCNC (turning)", `.ngc`), listed by `cam_dialects` with `"lathe": true` after `fanuc_turning`; a setup's `dialect` and `cam_post`'s `dialect` take it too. The milling dialect `linuxcnc` does not post a lathe setup, and `linuxcnc_turning` on a mill is refused as a turning dialect ("The machine Router is a milling machine; LinuxCNC (turning) writes for lathes.").

- **`cam_post`:** every operation longhand, also with `post.canned_cycles` (the program says so in a comment): `%`, no program number, `G21 G18 G7 G90 G91.1 G40 G80 G95` (diameter mode, feeds per revolution), `G64 P` with `post.arc_tolerance`, the work offset; per tool change the change position's rapid and `T<station> M6 G43` (`G43 H<offset>` for a tool with an offset number of its own; `T<station> M6` alone with `post.tool_length_offset` false, for an M6 remapped to apply the offset); the spindle `G96 D<limit> S<m/min> M3` (ft/min in inches) or `G97 S<rpm> M3`, started again after each change (M6 stops it there); coolant `M8`, mist `M7`, `M9`; G0 to G3 (X a diameter, I a radius); threads as `G33 Z K` passes, K the lead along the move in every block; tapping on center as `G33.1 Z K`, K the tap's pitch; `G97` (a constant speed again), `M2` and `%` at the end. Read back as LinuxCNC reads it before it is given (`cycles` empty).
- **Refused in words:** live tools ("LinuxCNC (turning) has no live tools on a C axis here."), the sub-spindle ("Back face: LinuxCNC (turning) has no sub-spindle here."), air blast ("LinuxCNC (turning) has flood and mist coolant here, no air blast."), probing the work zero.

## LinuxCNC with a remapped T word

A LinuxCNC lathe whose T word is remapped to load the tool and apply its geometry and wear offsets reads a bare `T3` as tool 3 without wear, and a G43 after the change applies the geometry alone. Two turning dialects write for such a lathe, listed by `cam_dialects` with `"lathe": true` after `linuxcnc_turning`, taken as a lathe's `controller`, a setup's `dialect` and `cam_post`'s `dialect` (opt-in: nothing chooses them by itself):

| Id | Label | Station 3, offset number 13 |
|---|---|---|
| `linuxcnc_turning_t_station_offset` | LinuxCNC (turning, T remap: station, offset) | `T0313` |
| `linuxcnc_turning_t_offset_station` | LinuxCNC (turning, T remap: offset, station) | `T1303` (the order of LinuxCNC's `lathe-fanucy` sample) |

- **`cam_post`:** the `linuxcnc_turning` program line for line (`.ngc`, motion, G33 threads with K, `G30` alone before each change with `change_g30`, the spindle started again after each change, coolant), but each tool change is the T word alone with two digits each, no `M6` (the T word is the whole change, as on a Fanuc lathe) and no G43 whatever `post.tool_length_offset` says (the remap applies the offsets), and the program's list of tools names each tool by the same word (`(T0313 THREADING TOOL)`). A tool without an offset number of its own takes its station's (`T0303`); a design's machine tool takes its own as `offset`. Read back as LinuxCNC reads it.
- **Refused in words before posting:** a station or offset number outside 1 to 99 ("Thread: the tool's turret station and offset number must each be from 1 to 99 to fit the remapped T word.", after the tools' own check, "A turret station must be from 1 to 99."); the rest as `linuxcnc_turning`, naming the dialect ("LinuxCNC (turning, T remap: station, offset) has flood and mist coolant here, no air blast.").

The controller's expected configuration (the INI lines, the prolog and the remap's G-code for both orders) is in docs/cam.md, "Turning".

## A lathe's tool change position by G30

Most lathe controls keep a tool change position of their own, set once at the machine: the G30 position (the second reference point on a Fanuc control, parameters 5181 to 5189 on LinuxCNC). A lathe can go there instead of to the setup's change position.

```json
{"cmd": "cam_machine_put", "machine": {"id": "lathe", "machine": {
  "controller": "fanuc_turning",
  "lathe": {"turret_stations": 8, "chuck_diameter": 160, "chuck_length": 50,
            "change_g30": true}}}}
```

- `lathe` `change_g30` (optional, default false; written only when set): the machine keeps it, and so does its library copy. When it is on, the program goes to the tool change position by G30 everywhere it would go there by a rapid: before each tool change (a live tool's too), before manual code and at the end. The rapid to the setup's change position is left out. Before the sub-spindle's hand-over the turret goes to the setup's change position.
  - Fanuc (`fanuc_turning`): `G30 U0. W0.`, straight to the second reference point in X and Z. A G30 without U and W moves no axis there.
  - LinuxCNC (`linuxcnc_turning` and the remapped T words): `G30` alone. Every axis goes to the G30 position. An axis word would add a point to pass through first, and U and W are axes there.
- After G30 the post assumes nothing about where the tool is. The next turning move writes its motion and both X and Z. A live tool comes in one rapid leg at a time, as from the change position: across first, at the Z where G30 left the tool, then along its axis.
- MitCad does not know the G30 position. The toolpaths, the lathe check and the simulation take the setup's change position as where the tool changes. Set that position near the G30 position. At the machine, check that the G30 position is clear of the chuck, the stock and the part for every tool on the turret. Check also the way there: G30 goes straight from where the last cut left the tool, and on a Fanuc control each axis may move at its own rapid rate, so the path need not be a straight line. On LinuxCNC check that a remapped M6 does not move to another position first. With `change_g30` off the program goes to the setup's change position by a rapid.
- **The program check** reads G30 as a move to a place the program does not say. A move that names only one of X and Z right after it is refused, unless it is a rapid while the spindle stands (a live tool's approach leg). Refused, in words: a G30 with X or Z; on a Fanuc control one without both U0. and W0., or with other values, or with a P other than 2 (another reference point); on LinuxCNC one with U or W; a G30 with anything else in its block (another G code, a T word); a G30 in polar or cylindrical interpolation or the tilted working plane. G30.1 is not read.
