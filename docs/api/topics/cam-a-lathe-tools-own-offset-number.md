# CAM: a lathe tool's own offset number

A lathe tool in a design's machine tools may have an offset number of its own, apart from its turret station: the controller's geometry and wear offsets the tool is written with.

- **`cam_tool_put`** and the tools of **`cam_machine_put`** take `offset` (an integer, 1 to 99) on a lathe tool (`turning`, `boring`, `grooving`, `parting`, `threading`); left out, the tool takes its station's number. It is kept and saved with the tool (`"offset": 13` in the tool as `cam_machines` lists it, none when left out) and shown by `cam_tool_shape` as `cam_tool_put` would keep it.
- **`cam_post`** writes it with every tool change and in the program's list of tools, each dialect in its own words; station 3 with offset 13, and without an offset of its own:

| Dialect | Tool change | Without `offset` |
|---|---|---|
| `fanuc_turning` | `T0313` | `T0303` |
| `linuxcnc_turning` | `T3 M6 G43 H13` (`(T3 H13 …)` in the list of tools) | `T3 M6 G43` |
| `linuxcnc_turning_t_station_offset` | `T0313` | `T0303` |
| `linuxcnc_turning_t_offset_station` | `T1303` | `T0303` |

- **Refused in words** when the tool or the machine is put (nothing changed) and again before posting: an offset outside 1 to 99 ("Tool 3's offset number must be from 1 to 99.") or on a milling tool or drill ("Tool 5 is not a lathe tool: only lathe tools take an offset number.").
- **Machines and Tools** (Add Tool…, Edit Tool… on a lathe): Offset Number beside Turret Station, from 1 to 99, "Same as station" at its lowest step (no offset of its own); hidden for a live tool.
