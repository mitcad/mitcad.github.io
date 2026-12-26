# An occurrence's origin drawn by its eye

Each occurrence's Origin folder in the application's Browser has an eye: on, the application draws that component's origin (point, axes and planes) pale where the occurrence places it, whatever component is active, Root included, so that a component's origin can be seen while positioning it in an assembly. It is not picked in the view (a click takes what lies behind it); the folder's rows pick the origin as before. Display state the design keeps, per occurrence path, off by default; each change is one undo step that recomputes nothing.

| Command | Fields | Result |
|---|---|---|
| `set_occurrence_origin_visible` | `occurrence` (its path from the root by uids or names, `O1/O4` or `Arm:1/Pin:2`, or its uid or name while it is placed in one place only), `visible` (true or false) | `{}`; one undo step `Show Origin of A:1` (`Hide Origin of A:1`; a path's names joined by `/`), none when it is so already |

```json
{"cmd": "set_occurrence_origin_visible", "occurrence": "O1", "visible": true}
{"cmd": "set_occurrence_origin_visible", "occurrence": "Arm:1/Pin:2", "visible": false}
```

- **Per occurrence path.** A component placed in a subassembly that is placed twice has two paths (`O1/O2`, `O3/O2`), each with its eye. An occurrence given by its uid or name alone that is placed in more than one place is refused (`the occurrence is placed in more than one place: give its path from the root`), as one that is not there (`there is no such occurrence`); the root is refused too (`the design's own origin has the Origin folder's light bulb: give an occurrence`), whose origin `set_origin_visible` shows.
- **What else decides.** The model keeps the eye only; the application draws the origin while View › Show › Origins shows origins (in the whole design and in the occurrences on the path, `set_view_show`), the root's Origin folder is shown (`set_origin_visible`), the component's own origins are shown (`set_folder_visible`, folder `origins`), the occurrence and those above it are shown and Isolate keeps it. While the component is the active one its origin is drawn as before, at the occurrence where its sketches are shown, whatever its eyes say.
- **The `document` query** gives `display.occurrence_origins`: the paths by uids of the occurrences whose eye is on and that are still in the design (left out when none). A deleted occurrence's eye is left out, and an undo that brings the occurrence back brings it back. The eyes stay on their occurrences through Make Unique, Reparent Occurrence and the other commands that change the paths to them ([Links between components in copies and moves](../topics/links-between-components-in-copies-and-moves.md)). Saved in the design file under `display.occurrence_origins`; a design saved before has none. The application allows the command in a read-only document.
