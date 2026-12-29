# Simulation studies: bodies taken off a study

`edit_simulation_study` with `bodies` takes the settings of each body the study has no more off it in the same undo step, unless the command gives that part of the study itself. Its answer names them in `settings_off`, which is left out when none went:

```json
{"cmd": "edit_simulation_study", "name": "Bracket", "bodies": ["F1.b0"]}
```

```json
{"name": "Bracket", "settings_off": [
  {"body": "F2.b0", "body_name": "Lid", "setting": "material"},
  {"body": "F2.b0", "body_name": "Lid", "setting": "bolt", "name": "Bolt1"}]}
```

| Query | Fields | Answer |
|---|---|---|
| `simulation_bodies_off` | `study`, `bodies` as `edit_simulation_study` takes them | `settings`, the same rows for what would go; nothing changes |

| `setting` | What goes |
|---|---|
| `material` | the body's row in `materials` |
| `mesh_size` | the body in the `bodies` of `mesh.local`, and the whole size when it names nothing else |
| `plastic` | the body's row in `nonlinear.plastic` |
| `drop_law` | the body's row in `drop.bodies` |
| `beam`, `shell` | the body's row in `idealisations` |
| `thermal_condition` | the body in the condition's `bodies`, and the condition when it names nothing else; `name` is the condition's |
| `kept_body` | the body in `topology.keep_bodies` |
| `bolt` | the bolt whose body it is; `name` is the bolt's |
| `aircraft_part` | the body in a surface, a control surface (`name`) or the fuselage (no `name`); a control surface without its ends and its hinge goes with its last body |

A body the study has in several placements keeps what names the body alone until the last placement goes; a kept body, a bolt or an aircraft's part that names a placement goes with that placement, and its row has the `occurrence`. Supports, loads, contacts and sizes on faces, edges and vertices stay, and `simulation_check` says what they no longer find.

A setting that a command gives for a body the study does not have is refused, with the body's name: `Bracket: body Lid has a material but is not in the study`.
