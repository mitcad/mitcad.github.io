# Named views

| Command | Fields | Result |
|---|---|---|
| `add_named_view` | `name` (the next free `NamedView<n>` when left out), `eye`, `target` (points, mm), `up`, `perspective` (default false), `orthographic_faces` (default false: Perspective with Orthographic Faces, perspective but orthographic while the view looks along one of the six face directions; `perspective` then says what the view was saved in), `height` (mm of the model the view shows at the target), `replace` (default false: a name in use is refused), `display_state` (optional: a [Display State](../topics/display-states.md) by its name that the view brings with its camera; one that is not there is refused) | `name`; undo step `Add Named View Detail` (`Change Named View Detail` when replaced) unless nothing changes |
| `rename_named_view` | `name`, `new_name` | undo step |
| `delete_named_view` | `name` | undo step |

Named views change no geometry and recompute nothing; they are saved in the design file (`"views"`, left out when there are none). The view named `Home` is the document's home view. Reorient Design turns them with the design.
