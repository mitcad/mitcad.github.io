# CAM: the next tool selected ahead of its change

A milling setup's post settings (`cam_setup_add`, `cam_setup_edit`: `post`) take `preload_next_tool` (a boolean; left out: the dialect's default, and left out of the saved setup until given). With it on, a tool change by the machine's controller (`tool_changer` `controller`) is followed, after the tool length offset when one is written, by the next different tool of the program in the posted order, its T word on a line of its own, so that a carousel gets it ready while this tool cuts:

```
T1 M6
G43 H1
T2
```

- Programs of tools 1, 1 and 2: `T2` after the first change, none after the last change (no different tool follows), nothing at the repeated tool; programs 1, 2, 2, 1: `T2` after the first change, `T1` after the second.
- Never at a manual change (`manual`, or no machine) nor where the program's macro loads the tools (`macro`), even with the setting on.
- On by default for LinuxCNC (milling). The other milling dialects have no such command: `false` changes nothing, `true` is refused in words ("Mach3 has no command for selecting the next tool ahead of its change."). The turning posts do not read it.
- A post of your own (`cam_my_post_template`, `cam_my_post_put`): a milling post's `preload` lines (`{tool}`, `{name}`, `{name_q}`, `{length}`, `{diameter}` of the next tool; left out of the post when empty). A new copy of LinuxCNC has `["T{tool}"]` and writes as the dialect; the other copies and LinuxCNC copies saved before have none, write what they wrote and refuse `true` ("This post has no command for selecting the next tool ahead of its change."). The post editor's *Next tool* row (`camMyPostPreload`) edits it.
- Its `first_retract` lines (no values) are the move up before the first tool change: `["G53 G0 Z0"]` in a new copy of LinuxCNC (which writes no `G49`), Mach3 or Mach4; left out when empty (the other copies, and copies saved before): the safe height in the work offset. The post editor's *First move up* row (`camMyPostFirstRetract`) edits it.
