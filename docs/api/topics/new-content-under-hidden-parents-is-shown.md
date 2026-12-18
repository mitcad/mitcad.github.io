# New content under hidden parents is shown

A component that only hidden occurrences place cannot be seen, whatever its own light bulb and its occurrence's say. A command that adds content to such a component, `add_feature` (a new body), `create_component`, `insert_component` (Insert Component, Insert from Library), `import_file` and `paste_new`, shows those occurrences again as part of its own undo step, so that what it added can be seen (GitHub mitcad/a part inserted from the web into a component under a hidden parent stayed invisible with no word why).

- What the command added is told from the bodies and occurrences it did not have before: a new occurrence's component and a new body's.
- A component is in sight when it is the root or one of its placements has every occurrence on its path from the root shown; then nothing changes. Out of sight, the hidden occurrences on the path of its first placement are shown, the outermost first.
- Left as they are: an occurrence that follows a Show When condition (setting its value would drop the condition) and an occurrence the command made itself (an import's hidden part).
- One undo step: the command's, with its label; undo hides the occurrences again with what it added.
- The reply's `shown_parents` lists them: `occurrence` (uid), `name` (`Fairlead:1`) and `path` (the names from the root, `Fairlead:1/Post:1`). The application says it in the status bar ("Fairlead:1 was hidden; shown so the new component can be seen."; a new body for `add_feature`) and logs `Hidden parents shown: Fairlead:1 (by insert_component)`.

**New content joins an active isolation** (Cloud a part from Component from Web stayed out of the view after Move/Copy's OK, because six other components were isolated). An isolation (`set_isolation`, the document's `display.isolated`) hides the same way: the same commands add what they made to it when it would leave it out.

- Only while something is isolated (the items there at the marker); without an isolation nothing changes.
- A new occurrence is in the isolation when one of its paths from the root starts with an isolated occurrence's path; else it is added by its first path (`{"occurrence": "O3"}`, `O1/O4/O9` inside). Outer new occurrences go first, so an import's own parts, in the new occurrence, come with it.
- A new body is in the isolation when the isolation shows it on one of its placements (the body isolated there, or the placement in an isolated occurrence); else it is added in the occurrence of its first placement (`{"body": "F7.b0", "occurrence": "O1"}`; none for the root's).
- The isolation is joined, never removed: Unisolate stays the user's.
- One undo step: the command's, with its label, together with the hidden parents shown; undo takes the isolation back with what was added.
- The reply's `isolated_added` lists each added item: `occurrence` (the item's occurrence path of uids, empty for a root body), `body` (for a body), `name` (`Bracket:1`, or the body's name) and `path` (names from the root, `Fairlead:1/Bracket:1`, `Fairlead:1/Body2`). The application says it in the status bar ("Bracket:1 was outside the isolation; added to it so the new component can be seen."; Component from Web again as its Move starts and when it closes) and logs `Isolation joined: Bracket:1 (by create_component)`.
- Component from Web keeps making the component active before the insert active again afterwards, as documented in app/COMMANDS.md.
