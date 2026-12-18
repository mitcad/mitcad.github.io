# Folders of a component's occurrences

An occurrence can be listed in a folder of its parent component's occurrences in the browser, as a body can in a folder of its component's Bodies folder ([Folders of the Bodies folder](../topics/folders-of-the-bodies-folder.md)): organization only, like a name. It changes no geometry, timeline, bill of materials, joint, drawing or export; it is kept with the occurrence in the design file (`"folder": "Frame"` on its entry of `occurrences`, left out when in none; a file saved before has none) and restored by undo.

| Command | Fields | Effect |
|---|---|---|
| `set_occurrence_folder` | `occurrence` (uid, name or path), `folder` (a name; null or left out: in no folder) | undo step `Move Rail:1 to Frame` / `Take Rail:1 out of its Folder` unless nothing changes; nothing recomputed; result `folder` |
| `rename_occurrence_folder` | `component` (uid or name), `folder`, `name` | every occurrence of the component in the folder takes the name; undo step `Rename Frame to Profiles`, none for the same name; nothing recomputed |
| `rename_body_folder` | `component` (uid or name), `folder`, `name` | the same for a folder of the component's Bodies folder: every body of the component at the marker in it takes the name |

- A folder is a name: the occurrences of one parent with the same `folder` share it, and a folder no occurrence names any more is gone. Folders do not nest. Names are trimmed.
- **Refused:** an empty name; an occurrence whose parent is linked from another file (its occurrences come from that file); a rename of a folder the component does not have, or to a name another of its folders of the same kind has.
- **Reparenting** an occurrence (`reparent_occurrence`, Move to Component) leaves its folder: it comes into its new parent in none.
- The `components` query lists `"folder"` on an occurrence in one (left out otherwise).
- Several occurrences or bodies go into a folder by an array of these commands, one undo step (the application names it `Move 3 Components to Frame`; Ungroup on a folder's row is such an array with no `folder`, `Ungroup Frame`).
- The application's browser lists a component's folders among its occurrences, before the occurrences in no folder, in the order of their first occurrences, each with its occurrences under it in the model's order; a folder's eye shows whether an occurrence in it is shown and shows or hides them all (their light bulbs, one undo step: `Hide Frame`; occurrences that follow Show When stay as they are).
