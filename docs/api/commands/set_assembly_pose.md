# `set_assembly_pose`

Turns an occurrence's Assembly Pose on or off for this session. On, a posed occurrence shows where it is posed and one that joints or constraints hold where they place it; off, it shows where it is built. Not saved, no undo step, no timeline feature; the design is recomputed. A Joint or Constraint added to an occurrence turns it on.

A command of [Assembly Pose](../topics/assembly-pose.md). Run as `{"cmd": "set_assembly_pose", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: a path from the root ("O1/O3", "Hinge:1/Arm:1") or a uid or name |
| `on` | boolean |  |  | yes | Assembly Pose on |

## Example

```json
{
  "cmd": "set_assembly_pose",
  "occurrence": "Arm:1",
  "on": true
}
```

## Result

occurrence, assembly_pose {on, posed, joined}.

## Refusals and errors

- Refused for a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one, one a pattern places and one of a linked design.
- A definition that is not a `move_occurrence` is refused (`Pose Component moves components: pick a component, not a body`).

## In the reference

GitHub mitcad/. Components are posed for the session, apart from the design: to see and pick what one hides, or to stage it before a Joint or Constraint, without a Move in the timeline.

- **An occurrence's Assembly Pose** is on or off for the session. An occurrence that no joint, constraint row or rigid group holds (unjoined) has it off by default and shows where it is built: its own placement, moved by the timeline's features. One they hold (joined) has it on by default and shows where they place it. A Joint or Constraint added to an occurrence turns its Assembly Pose on (one more joint, row or group holds it). The `components` query's tree gives each occurrence whose state is not an unjoined one's default `assembly_pose`: `{"on", "posed", "joined"}`.
- `set_assembly_pose` `{occurrence, on}`: turned on or off. Off, a posed occurrence shows where it is built (its pose kept for the next on), and a joined one where it was before the first joint, constraint set or rigid group placed it; on, its pose or where the joints place it. Answer: `occurrence` (its path of names) and `assembly_pose`.
- `pose_occurrence` `{occurrence, by}`: an unjoined occurrence moved by `by` (a transform in the design's coordinates, rows or `{translation, rotation}` as `create_component`'s) from where it is shown: its pose, its Assembly Pose on. The pose is where a recompute starts it, in place of its own placement: a Move of it in the timeline moves it on from there. Refused for a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one, one a pattern places and one of a linked design.
- `reset_assembly_pose` `{occurrence}`: the pose taken away, its Assembly Pose still on; `reset` false when it had none.
- `pose_by_move` `{def, component?}` (Pose Component): the occurrences a `move_occurrence` definition moves, posed where its preview puts them, without adding the Move. Its preview (`preview` with this command) is the Move's `add_feature` preview. Answer: `posed` (uids) and `names`. A definition that is not a `move_occurrence` is refused (`Pose Component moves components: pick a component, not a body`).
- **Not the design:** a pose is no undo step and no timeline feature, no file keeps it, and the design stays saved (`modified` false). Undo and Redo keep the poses as they are. The occurrence's own placement (`transform`, what the file keeps) stays. Each command recomputes the design from the start with the poses and gives it a new revision.
- **Joints and constraints take precedence:** a pose is only where a recompute starts an occurrence. A joint or constraint placed on it moves it as always, its free motions staying where the pose put them (the solver's start); its limits hold. A drag of a joined occurrence (`drag_occurrence`) keeps where it leaves it as its own placement and takes its pose away.
