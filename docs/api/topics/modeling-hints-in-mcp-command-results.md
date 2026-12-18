# Modeling hints in MCP command results

The MCP `model_command` tool returns `hints` by default: up to three short findings about features the call added or edited. Each has `rule`, `target` (the feature uid), `message` (the finding and advice), and `guide` (`topic` and `anchor`, read with `model_reference {"guide": "<topic>"}`).

The rules are `sketch-underconstrained`, `fixed-placement`, and `volatile-parent`, shared with the `design_review` query. Untouched features, merely recomputed dependants and old failures are not included. An empty `hints` array means no finding for the edited features. A stopped command array reviews only the entries that actually ran; a refused and rolled-back array returns its refusal without hints. Undo and redo produce no hints.

Set `"hints": false` beside `command` to omit feedback and avoid the review query. It is a boolean. This works with `timeline: "changed"`, `"full"`, or `"none"` in both headless and live MCP; it is not a field of an individual model command. These are modeling suggestions, not errors or extra edits.
