# A setup's chosen program units

A setup records whether its program units were chosen: `post.units` (`millimetres` or `inches`) is stored in the file and reported by `cam_setups` (and `cam_operations`' setup) only when it was given to `cam_setup_add` or `cam_setup_edit`. A setup without it posts in millimetres, as before. `cam_setup_edit` without `post` keeps the choice; a `post` given again replaces all the post settings, so one without `units` leaves none chosen. Files of earlier versions, which wrote the units of every setup, read as chosen: their units as stored. New Setup copies the last setup's units only when they were chosen, else it starts from the design's length unit (app/COMMANDS.md, "New Setup like the last setup's chosen Program Units").

```json
{"cmd": "cam_setup_add", "setup": {"machine": "mill"}}
{"query": "cam_setups"}
→ {"setups": [{"id": 1, "post": {"arcs": true, "arc_tolerance": 0.01, …}, …}], …}
{"cmd": "cam_setup_edit", "setup": 1, "changes": {"post": {"units": "millimetres"}}}
{"query": "cam_setups"}
→ {"setups": [{"id": 1, "post": {"units": "millimetres", "arcs": true, …}, …}], …}
```
