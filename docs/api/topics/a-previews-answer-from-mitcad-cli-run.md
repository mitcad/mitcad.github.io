# A preview's answer from mitcad-cli run

`mitcad-cli run <script> --preview <command.json> <answer.json>` evaluates the `add_feature` or `edit_feature` command in `<command.json>` after the script as a command panel previews it (preview), nothing committed, and writes the preview's answer to `<answer.json>`: its `status`, `bodies`, a pattern's `elements` and `element_points` and the rest. The preview is cleared before `--save` and the report, which stay as they are. A test reads there what a panel shows from the preview, such as where a pattern's dots are ([Where a pattern's elements are](../topics/where-a-patterns-elements-are.md)), with the real kernel.

Its edit's preview has a point for every element, each at its copy (mid-height of the wall, at the outline, one spacing from its neighbours or a little less across a corner, where the element's transform moves the original's point); the suppressed ones have points of their own and keep them when their copies come back.
