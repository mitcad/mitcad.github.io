# CAM: Copies of operations and setups

Copy and Paste of operations and of a whole setup, in one design or between two, each as one undo step.

| Command | Fields | Result |
|---|---|---|
| `cam_operations_paste` | `setup` (the setup the copies go into), `operations` (ids of this design's operations) or `copied` (another design's operations, each whole as that design's `cam_operations` gives it), `index` (the first copy's place; last when left out), `machine` (put into the design first, as `cam_machine_put` puts it) | `{setup, operations, follows_none, needs_picks, needs_tabs, left_out, patterns_left_out}`; undo `Paste CAM Operations` |
| `cam_setup_paste` | `setup` (a setup of this design) or `copied` (another design's, whole as that design's `cam_setups` gives it), `name` (the copy's; the next free one when left out), `machine` | The same, `setup` the copy's id; the copy is the last setup; undo `Paste CAM Setup` |

- **What follows what.** Copies made together keep following each other: a rest machining (Rest Machining, or Adaptive Clearing's and 3D Roughing's) follows the copy of its chosen operation, a V-Carve Clearance clears for the copy of its V-Carve, and a copied setup's toolpath patterns and manual G-code name the copies. A copy put into its original's setup without the operation it follows follows the same one as the original. Otherwise it follows none, its name is in `follows_none`, and Generate refuses it until one is chosen. The same holds for `cam_operation_duplicate`, `cam_template_insert` (where the name is in `needs_picks`) and the setups `nest_parts` makes from a template.
- **In the same design** the copies keep their picks; into another setup a points profile stays behind (the operation is in `needs_picks`), unless its setup is pasted. `operations` are pasted in the order their setups have them, whatever order they are named in. Into another setup each is checked as a move into it is (its tool on that setup's machine, the flips). Names are the next free ones, as `cam_operation_duplicate` gives them.
- **From another design** (`copied`) nothing that names something of that design comes along: picks but the stock, entry and predrill positions, a Round Finishing's center (the operation is in `needs_picks`), holding tabs at picked positions (the contour then has none: `needs_tabs`), a points profile unless its setup is pasted. An operation that cuts a Router Edge is not pasted (`left_out`); manual G-code after it follows the operation before it. A setup also leaves its bodies, fixtures, stock body, work zero and axes and `placement`. A direction or an axis its toolpath patterns pick comes in the numbers it was worked out to (`directions`, `center`); where it was not found, the direction goes along the work X or Y (the pattern's name is in `needs_picks`) and the pattern round the axis is not pasted (`patterns_left_out`). The ids in `copied` serve only to tell what follows what. `tool` is a number on the machine of the setup pasted into; give `machine` with the tools it lacks. A name the design has becomes the next free one.
- Refused, the design unchanged: neither or both of the two sources, an operation or setup the design does not have, a place between a toolpath pattern's operations, a full setup, and operations that all cut Router Edges of the other design.

```json
{"cmd": "cam_operations_paste", "setup": 2, "operations": [3, 4]}
{"cmd": "cam_setup_paste", "setup": 1, "name": "Setup 1 (copy)"}
```
