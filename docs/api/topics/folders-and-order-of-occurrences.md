# Folders and order of occurrences

Organization in the browser only: nothing here changes a placement, a joint, the timeline or the geometry, and nothing is recomputed.

## Folders of a component's occurrences

An occurrence can be listed in a folder of its parent component's occurrences in the browser, as a body can in a folder of its component's Bodies folder ([Folders of the Bodies folder](../topics/visibility-and-display.md#folders-of-the-bodies-folder)): organization only, like a name. It changes no geometry, timeline, bill of materials, joint, drawing or export; it is kept with the occurrence in the design file (`"folder": "Frame"` on its entry of `occurrences`, left out when in none; a file without it has none) and restored by undo.

| Command | Fields | Result |
|---|---|---|
| `set_occurrence_folder` | `occurrence` (uid, name or path), `folder` (a name; null or left out: in no folder) | `folder` (the occurrence's folder after it, or null); undo step `Move Rail:1 to Frame` / `Take Rail:1 out of its Folder` unless nothing changes; nothing recomputed |
| `rename_occurrence_folder` | `component` (uid or name), `folder`, `name` | `folder` (the new name, trimmed); every occurrence of the component in the folder takes the name; undo step `Rename Frame to Profiles`, none for the same name; nothing recomputed |
| `rename_body_folder` | `component` (uid or name), `folder`, `name` | `folder` (the new name, trimmed); the same for a folder of the component's Bodies folder: every body of the component at the marker in it takes the name (`Rename Glass to Panes`) |
| `reorder_folder` | `component` (uid or name), `kind` (the list: `components`, the occurrences placed in it; `bodies`, `sketches` or `construction`, its Bodies, Sketches or Construction folder), `folder`, `index` (its new place among the folders of the list, counted without those moved; 0: first), `with` (other folders of the list that follow it, in this order; default none) | `index` (its place after the move), `folders` (the list's folders in their order); undo step `Reorder Frame` (several: `Reorder 2 Folders`), none when the design keeps that order already; nothing recomputed |

```json
{"cmd": "reorder_folder", "component": "C0", "kind": "bodies", "folder": "Glass", "index": 0}
```

- **The order of the folders** of a list is that of their first items until `reorder_folder` gives them one. The design then keeps it by component and list (`"folder_order": {"C0": {"bodies": ["Glass", "Frame"]}}` in the design file, left out when no list was reordered; a build before it refuses a design that has one), and the `components` query lists it on the component (`"folder_order": {"bodies": ["Glass", "Frame"]}`). Folders it does not name, such as new ones, come after those it names, in the order of their first items. A renamed folder keeps its place; one that loses its last item leaves the order. A copy of the component brings the order. An exported script brings that of the folders it makes (sketches and construction). Refused: a folder the list does not have, an index past the end, and `components` of a component linked from another file.
- A folder is a name: the occurrences of one parent with the same `folder` share it, and a folder no occurrence names is gone. Folders do not nest. Names are trimmed.
- **Refused:** an empty name (`the folder name is empty`); an occurrence whose parent is linked from another file (its occurrences come from that file), and a rename of the folders of such a component's occurrences; a rename of a folder the component does not have (`Root has no folder Rails among its components`, `… among its bodies`), or to a name another of its folders of the same kind has (`… already has a folder named Profiles`).
- **Reparenting** an occurrence (`reparent_occurrence`, Move to Component) leaves its folder: it comes into its new parent in none.
- The `components` query lists `"folder"` on an occurrence in one (left out otherwise).
- Several occurrences or bodies go into a folder by an array of these commands, one undo step (the application names it `Move 3 Components to Frame`; Dissolve Folder on a folder's row is such an array with no `folder`, `Dissolve Folder Frame`).
- The application's browser lists a component's folders among its occurrences, before the occurrences in no folder, in the order above, each with its occurrences under it in the model's order; a folder's eye shows whether an occurrence in it is shown and shows or hides them all (their light bulbs, one undo step: `Hide Frame`; occurrences that follow Show When stay as they are).

## The order of sibling occurrences

A parent component's occurrences are kept in an order: the order the browser and the queries (`components`, `instances`) list them in, kept in the design file by the order of `occurrences` (a file opens in the order it lists them). A new occurrence comes last.

| Command | Fields | Result |
|---|---|---|
| `reorder_occurrence` | `occurrence` (uid, name or path), `index` (its new place among the occurrences of its parent, counted without those moved; 0: first), `with` (other occurrences of the same parent that follow it, in this order; default none) | `index` (its place after the move); undo step `Reorder Arm:2` (several: `Reorder 3 Components`) unless the order does not change; nothing recomputed |

- Placements, joints, rigid groups and the timeline stay as they are; only the order changes. The occurrences of other parents keep their places in `occurrences`.
- **Refused:** an `index` past the end (more than the number of the parent's other occurrences: `index 5 is out of range: Frame has 3 components, so the index is from 0 to 2`); occurrences of different parents (`Arm:1 and Pin:1 are not placed in the same component`); a parent linked from another file (its order is the file's).
- The browser's folders keep their places: the application moves a row within its folder by placing the folder's occurrences together where its first one is (`with`), so that folders that were never reordered (`reorder_folder` above) stay in the order of their first occurrences.
