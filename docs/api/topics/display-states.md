# Display States

A Display State is the display saved under a name in the design file, so that everyone who opens the design can bring it back in one undo step: View › Show's kinds of the whole design and of each occurrence ([View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)), the folders' eyes, Isolate, the root's Origin folder and the light bulbs of every feature that has one, every body and every occurrence. The display itself is in the design too, but for Isolate, which stays per user in a project (`.mitcad/local/display/`); a state keeps the Isolate it was saved with.

| Command | Fields | Result |
|---|---|---|
| `add_display_state` | `name` (the next free `DisplayState<n>` when left out), `replace` (default false: a name in use is refused) | `name`; undo step `Add Display State Review` (`Change Display State Review` when replaced) unless nothing changes |
| `apply_display_state` | `name` | undo step `Apply Display State Review` unless the display is already so |
| `rename_display_state` | `name`, `new_name` | undo step `Rename Display State Review`; the named views that bring it, and the render shots and drawing views that show by it, follow |
| `delete_display_state` | `name` | undo step `Delete Display State Review`; the named views that brought it keep their cameras alone; with `shots` and `drawing_views` (`{"drawing", "view"}`) and a warning when render shots or drawing views show by it: they keep its name and show the design's display ([Display States in renders and exports](../topics/display-states.md#display-states-in-renders-and-exports)) |

| Query | Fields | Result |
|---|---|---|
| `display_states` |  | in the order saved: `name`, `origin`, `isolated`, `show` (every kind and group by its key, as the `document` query's), `scoped` (by occurrence path, while any), `folders` (by component, the folders hidden, while any), `features`, `bodies`, `occurrences` (each light bulb by uid: true shown), `named_views` (the named views that bring it, while any), `shots` (the render shots that show by it, by name, while any), `drawing_views` (`{"drawing", "view"}` of the drawing views that show by it, while any) |

- Applying a state puts back the display as saved and the light bulbs of the features, bodies and occurrences that are still there; what was added after the state was saved keeps its own light bulb. The parts of an occurrence made unique are the original's to it: it shows and hides them alike, and its Isolate follows what moves ([Component links in copies and moves](../topics/component-links-in-copies-and-moves.md)). A body or an occurrence whose light bulb changes stops following its Show When, as when its light bulb is clicked. Nothing is recomputed.
- A state that hides a component's origins (`folders`) also hides those of the component that takes its place by `replace_component`, `set_component_parameters` or `set_occurrence_parameters`, in the same undo step. A component inside the replacement takes the setting of the one it is paired with ([Components inside a replaced board or design](../topics/inserting-designs-as-components.md#components-inside-a-replaced-board-or-design)). When only some occurrences change, the old component's setting stays for the others. A replacement that was in the design when the state was saved keeps the setting the state has for it.
- A named view with `display_state` ([Named views](../topics/named-views.md)) brings the state with its camera: the application applies it when the view is shown.
- Kept in the design file as `"display_states": [{"name": "Review", "hidden": {"planes": true}, "features": {"F1": false}, ...}]` (left out when there are none); `hidden` and `scoped` as `display` keeps them. Designs saved before have none and read as they were.

## Display States in renders and exports

A Display State can be chosen where a picture or a drawing is made, without applying it: the model works out the bodies the state shows on copies of the display and the light bulbs, the state put in as `apply_display_state` would put it: View › Show's kinds of the design and of each occurrence, the folders' eyes, Isolate and the light bulbs of the bodies and occurrences. The design's own display stays as it is and no undo step is made. One function serves all of these:

| Where | How |  |
|---|---|---|
| `instances` query | `"display_state": "Review"` | the placements the state shows, as `"shown": true` lists them once the state is applied; not with `hidden`. What `mitcad-cli render --display-state` renders ("Final render") |
| render shot | the shot's `display_state` ([Render shots](../topics/render-settings.md#render-shots)) | the bodies a render through the shot shows (`mitcad-cli render --shot`); a state that is not there is refused when it is set |
| drawing view | a base view's `"subject": {"type": "display_state", "name": "Review"}` (`drawing-views.md`, "Base views") | the state's bodies in the drawing's component, worked out each time the view is drawn; its projected, section and detail views show them too |
| `export` | `"display_state": "Review"` (`import-export.md`, "Export of the visible bodies") | the visible bodies as the state shows them; stands for `visible`. MCP's `model_export` takes it too |

- **Renaming** a state renames it in the named views, the render shots and the drawing views that name it, in the same undo step.
- **Saving a state again** (`add_display_state` with `replace`) changes what the shots and views that name it show; nothing of theirs changes.
- **Deleting** a state is not refused: the named views drop it (they keep their cameras), while the render shots and drawing views keep its name and show the design's display. The `delete_display_state` answer lists them (`shots`, `drawing_views`) with a warning, each drawing view says in its `warnings` that its display state is gone, and `mitcad-cli render --shot` warns on stderr. Saving a state of that name again, or choosing another state or none (`edit_render_shot` with `display_state` null, `edit_drawing_view` with another `subject`), ends it. A shot whose state is gone still takes other edits (its camera).
- The `display_states` query lists with each state the shots (`shots`) and drawing views (`drawing_views`) that show by it.
- The design file keeps a shot's `display_state` and a view's subject with the rest of them; a design without them reads as before.
- The `drawings` query's sheet `contents` give a base view of a state its `display_state` and, once the state is deleted, `"display_state_gone": true`: the application's Drawings card marks such a view. The application chooses the states in the Render workspace's Frame stage, a base view's panel and File › Export ("Display States for shots, drawing views and Export").
