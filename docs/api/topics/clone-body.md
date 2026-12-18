# Clone Body

```json
{"cmd": "clone_body", "body": "F2.b0"}
{"query": "body_timeline", "body": "F4.b0"}
```

| Command | Fields | Result |
|---|---|---|
| `clone_body` | `body` (it must exist at the timeline marker, in a component that can be changed) | `feature` (the copy step, a `move` with `copy` and the identity), `body` (the clone, `<feature>.b0`), `body_name`, `component_feature` (the `component_from_bodies` step), `component`, `name`, `occurrence`; undo step `Clone Body1` |

| Query | Fields | Result |
|---|---|---|
| `body_timeline` | `body` | `body`, `name`, `features` (feature uids in timeline order), `component` (the component the body is in after the last of them) |

- Both steps go in at the marker, in the body's own component, whichever component is active; the new component is made inside it, placed where the body is (the identity), with one occurrence, and named after the clone (`Body2`; a taken name gets ` (1)`, as Create Components from Bodies names it). A new component of a component that takes none goes beside it as a new-component feature's does (the design policy).
- The copy reads the source as the timeline leaves it at the copy step: a change of a step before it changes both bodies; a step after it on one of them (a feature on the source in its component, or on the clone in the new one) changes that body only. With the marker rolled back, the source's later steps stay the source's.
- A copy that does not build (the body is not there at that step, its shape failed) is refused, `the body could not be copied at this step of the timeline`, and nothing stays. A body the marker does not reach: `the body does not exist at the timeline marker`.
- The design file stores the two steps as they are (`move` and `component_from_bodies`); nothing new is saved.
- `body_timeline` lists, over the whole timeline (also after the marker): the step that made the body; every later step that may change it, classified by definition as a recompute's final bodies classify them (the bodies a step names, any body of its component, any body at all), following the body into the component a `component_from_bodies` on it makes; and, step by step backwards, what each of those uses (its referenced features: a sketch, construction geometry, the creator of a body it reads with that body's own steps before it), in any component. The source's list so holds the copy step (it names the source); the clone's holds the source's steps through the copy, the copy and the component step. A body that no step made is refused. The application's timeline filter on a body (Show in Timeline Only on a body's row) shows these steps and the joints that place the body's component.
