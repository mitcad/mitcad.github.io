# The order of occurrences among their siblings

A parent component's occurrences are kept in an order: the order the browser and the queries (`components`, `instances`) list them in, kept in the design file by the order of `occurrences` (a file saved before opens as it is). A new occurrence comes last.

| Command | Fields | Effect |
|---|---|---|
| `reorder_occurrence` | `occurrence` (uid, name or path), `index` (its new place among the occurrences of its parent, counted without those moved; 0: first), `with` (other occurrences of the same parent that follow it, in this order; default none) | undo step `Reorder Arm:2` (several: `Reorder 3 Components`) unless the order does not change; nothing recomputed; result `index` (its place now) |

- Placements, joints, rigid groups and the timeline stay as they are; only the order changes. The occurrences of other parents keep their places in `occurrences`.
- **Refused:** an `index` past the end (more than the number of the parent's other occurrences); occurrences of different parents; a parent linked from another file (its order is the file's).
- The browser's folders keep their places: the application moves a row within its folder by placing the folder's occurrences together where its first one is (`with`), so that the folders stay in the order of their first occurrences.
