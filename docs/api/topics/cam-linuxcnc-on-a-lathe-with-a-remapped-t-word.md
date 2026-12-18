# CAM: LinuxCNC on a lathe with a remapped T word

GitHub mitcad/: a LinuxCNC lathe whose T word is remapped to load the tool and apply its geometry and wear offsets reads a bare `T3` as tool 3 without wear, and a G43 after the change applies the geometry alone. Two turning dialects write for such a lathe, listed by `cam_dialects` with `"lathe": true` after `linuxcnc_turning`, taken as a lathe's `controller`, a setup's `dialect` and `cam_post`'s `dialect` (opt-in: nothing chooses them by itself):

| Id | Label | Station 3, offset number 13 |
|---|---|---|
| `linuxcnc_turning_t_station_offset` | LinuxCNC (turning, T remap: station, offset) | `T0313` |
| `linuxcnc_turning_t_offset_station` | LinuxCNC (turning, T remap: offset, station) | `T1303` (the order of LinuxCNC's `lathe-fanucy` sample) |

- **`cam_post`:** the `linuxcnc_turning` program line for line (`.ngc`, motion, G33 threads with K, `G30` alone before each change with `change_g30`, the spindle started again after each change, coolant), but each tool change is the T word alone with two digits each, no `M6` (the T word is the whole change, as on a Fanuc lathe) and no G43 whatever `post.tool_length_offset` says (the remap applies the offsets), and the program's list of tools names each tool by the same word (`(T0313 THREADING TOOL)`). A tool without an offset number of its own takes its station's (`T0303`); a design's machine tool takes its own as `offset` ([CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)). Read back as LinuxCNC reads it.
- **Refused in words before posting:** a station or offset number outside 1 to 99 ("Thread: the tool's turret station and offset number must each be from 1 to 99 to fit the remapped T word.", after the tools' own check, "A turret station must be from 1 to 99."); the rest as `linuxcnc_turning`, naming the dialect ("LinuxCNC (turning, T remap: station, offset) has flood and mist coolant here, no air blast.").
- `linuxcnc_turning` and `fanuc_turning` write as before.

The controller's expected configuration (the INI lines, the prolog and the remap's G-code for both orders) is in docs/cam.md, "Turning".
