# CAM: Duplicate an operation

`cam_operation_duplicate` `{operation}` → `{"operation": id}` puts a copy of an operation right after it in its setup, to change and use again:

- The copy keeps every saved value and reference of the operation (kind, tool, inputs, depths, heights, speeds and feeds, stepover, stock to leave, direction, entry, tabs, lead, suppressed, a rest machining's source) and gets a new id. Editing either leaves the other as it is.
- Its name is the operation's with the next number no operation of the design has: " (2)", " (3)" when " (2)" is taken (compared without case). A copy of a copy numbers from the same name: duplicating `Contour 1 (2)` gives `Contour 1 (3)`. Duplicating `Contour 1` twice gives the order `Contour 1`, `Contour 1 (3)`, `Contour 1 (2)`, `Contour 2`.
- It is not generated yet (`not_generated`) until the next `cam_generate`, which computes it from its own values.
- One undo step, `Duplicate CAM Operation`, takes the copy away.
- A manual G-code block placed after the operation stays after it, so it comes before the copy.
- Refused, the setup unchanged: an operation the design does not have ("There is no such CAM operation."), and a setup that already has its most operations ("A setup has at most 256 operations.").

The app's Browser has **Duplicate** on an operation's right-click menu; the copy's row comes right below the operation's.
