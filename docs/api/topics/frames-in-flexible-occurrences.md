# Frames in flexible occurrences

The mount frames of what a flexible occurrence moves are where its joints stand now, at every depth of nesting ([Flexible subassemblies](../topics/flexible-subassemblies.md)):

- `mount_frames` gives them there, through every flexible occurrence on the way from the root. A rigid occurrence of the same component and the component's own design keep theirs.
- `insert_component` with `mount` and `mount_preview` place on them there. While a component is edited inside a flexible occurrence of it, a click's `point` and `toward`, and the answers' `at`, `world`, `zones` and `edge`, are where the design shows the picked component; `placement` stays the new occurrence's in the active component, whose own joints may stand elsewhere.
- `build_piping_ends` and `build_piping_choices` give the pipe ends (`at`) the same way.
- Mount Component (`build_mount`, `build_mount_shaft` and their previews) takes the frames of a flexible component it places where that occurrence's joints have them.
