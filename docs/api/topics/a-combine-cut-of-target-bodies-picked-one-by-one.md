# A Combine Cut of Target Bodies picked one by one

A `combine` cut's explicit `cut_scope` (see "A Combine Cut across the components of an assembly") may name the bodies it cuts: `bodies`, beside `included`, each `{"component", "occurrence", "body"}` where it was picked. Of the included occurrences only these bodies are cut, so one cutter (one or more tools, united; a closed Form, a loft, a sweep, an imported solid) cuts several bodies at once: folded sheets at any angle and ordinary solids, in one component or in several occurrences:

```json
{"type": "combine", "tools": ["F9.b0"], "operation": "cut",
 "sheet_walls": "square",
 "cut_scope": {"context": {"component": "C0", "occurrence": ""},
   "targets": {"type": "explicit",
     "included": [{"component": "C1", "occurrence": "O1"},
                  {"component": "C3", "occurrence": "O3"},
                  {"component": "C0", "occurrence": ""}],
     "bodies": [{"component": "C1", "occurrence": "O1", "body": "F3.b0"},
                {"component": "C3", "occurrence": "O3", "body": "F8.b0"},
                {"component": "C0", "occurrence": "", "body": "F5.b0"}]}}}
```

- **Where each body is cut** is as for the scope's components: a body of a component placed once in its definition, one of a linked component or of a component placed more than once at the picked occurrence only (machined, its other occurrences and its design stay as they are), a body of the Combine's own component in its definition at the context occurrence (its bodies are named there). A body the tools reach that is not named, the tool bodies and every other occurrence keep their geometry. On a machined occurrence a named definition body stands for the pieces an earlier assembly cut shows in its place.
- **Walls.** `sheet_walls` as for any Combine cut: with `square` each sheet's walls are square to its own faces and it keeps its Flat Pattern; a body that is no sheet metal gets the ordinary Boolean cut in either mode.
- **A body the tools miss** is left as it is and said, as a one-body Combine's unchanged target is (a remark, not a failure): "The tools remove no material from one of the target bodies, so it is unchanged." (some of them / all of them, in the same words).
- **A failing target fails the whole cut** before anything changes: the preview's `cut_targets` row of its occurrence is not eligible and gives the reason, and no other target is cut. A named body that is gone fails it, in words: "A target body is no longer there: an earlier change removed it or moved it to another component. Pick the target bodies again."; a mesh body with its refusal. The cut's error names the failing target's occurrence first, as its row does (as a target whose Boolean fails): "Root / Bracket:1: A target body is no longer there: …", so that a panel without the rows (Combine's Target Bodies) still says which target it is.
- **Refused, in words:** a body named twice ("a target body is listed more than once"), one whose occurrence is not in `included` ("a target body lies in a component the cut does not include"), one also in `excluded_bodies` ("a target body is also left out of the cut"), and a tool among them ("a body cannot be both a target body and a tool body").
- **Kept** through saving and opening, copies (the bodies mapped as the excluded ones are), Save Component as Design (with their occurrences) and moves of occurrences and features (`places_mut`). An Extrude, a Revolve or a Hole may take `bodies` too; their panels do not write it.
