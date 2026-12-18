# CAM: Save as My Post for MillenniumOS and Estlcam, the editor's remaining fields

`cam_my_post_template` copies every milling dialect, MillenniumOS and Estlcam too: a milling post (`milling`) may also hold, each left out of the post when not used (an earlier MitCad reads the other copies as before and refuses these settings in words):

| Field | Meaning |
|---|---|
| `tool_table` | Lines written once per tool of the program where a line of `header` is `{tool_table}`: `{tool}`, `{name}`, `{name_q}`, `{length}`, `{diameter}`, `{radius}` (MillenniumOS: `M4000 P{tool} R{radius} S"{name_q}"`) |
| `probe` | Probing the work zero, written where a line of `header` is `{probe}` when the setup's `probe_work_zero` asks for it: `{work_offset}` (`G55`), `{work_offset_number}` (`2`). Empty: the post has no command for it, and a setup that asks is refused ("This post has no command for probing the work zero.") |
| `one_work_zero` | `true`: the controller has one work zero; a setup with another work offset than G54 is refused ("This post has one work zero, set in its controller; choose G54 as the setup's work offset.") |
| `notices_mm`, `notices_inch` | Comment texts written before the header in a program in millimeters or in inches, even with comments off (Estlcam's units to set) |

Refused in words when the post is put: a tool table or probing without its header line ("The post's tool table is written where a line of its header is {tool_table}: add that line to the header."), `{tool_table}` or `{probe}` inside a longer line, and a value in braces the part does not have.

`cam_dialects` gives `probes_work_zero: true` for a dialect that probes the work zero when the setup asks (MillenniumOS, a post of your own with `probe` lines); the setup panel shows *Probe the Work Zero First* for them.
