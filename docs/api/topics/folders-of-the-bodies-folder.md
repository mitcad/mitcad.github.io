# Folders of the Bodies folder

A body can be listed in a folder of its component's Bodies folder in the browser: organisation only, like its name, kept with the body in the design file (`"folder": "Glass"` on the body's entry) and restored by undo. The `.f3d` import puts the file's bodies into the folders the file keeps them in, and names them as the file does.

| Command | Fields | Effect |
|---|---|---|
| `set_body_folder` | `uid` (body), `folder` (a name; null or left out: the Bodies folder itself) | undo step `Move Body1 to Glass` / `Take Body1 out of its Folder` unless nothing changes; nothing recomputed; the body must exist at the marker; an empty name is refused |

- A folder is a name: the bodies of a component with the same `folder` share it, and a folder no body names any more is gone. Folders do not nest.
- The `bodies` query lists `"folder"` for a body in one (left out otherwise).
- Body names are unique within a component (`rename_body` refuses a name another body of the same component has); bodies of different components may share one, as an imported design's do. A command that takes a body by name finds the first body of that name at the marker; give the uid where names repeat.
- The application's browser lists a component's folders under its Bodies folder, before the bodies in no folder, each with the bodies in it; a folder's eye shows whether a body in it is shown and shows or hides them all (their light bulbs, one undo step: `Hide Glass`; bodies that follow Show When stay as they are).
