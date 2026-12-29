# Mount Component: a shaft into a hole

A component mounted by a round face, a rod, a pin or an axle, goes coaxially into a hole of any body of the design (a profile's, a plate's, a bearing's bore in an imported component). Nothing is cut and the hole's component is not changed; the mount is one joint in the Build host.

| Command | Fields | Result |
|---|---|---|
| `build_mount_shaft` | `component`, `shaft`, `hole`, `depth`, `joint`, `angle`, `clearance`, `flip`, `series` (below) | as `build_mount`'s: `component`, `occurrence`, `joint`, empty `points`, `holes` and `hardware`, `warnings`; one undo step `Mount <name>` (`Edit <name>` when it mounts a shaft mount again) |

| Query | Fields | Result |
|---|---|---|
| `build_mount_shaft_preview` | `build_mount_shaft`'s fields, and `point` (top level: the pointer, in the Build host) | the shaft mount previewed without changing the design: `component`, `name`, `kind` `shaft`, `placed` (whether a hole places it), `placement` (`origin`, `x`, `y`, `z` in the design), `shaft_diameter`, `hole_diameter`, `hole_length`, `blind`, `depth`, `mouth` and `inward` (in the design), `joint`, `warnings`; `moved` (the move from where the component is drawn now, as rows) and `occurrence` (its path from the root) when it has an occurrence in the Build host. With no `hole` and a `point`, the shaft's ghost with its tip at the point, turned as it is now |

```json
{"cmd": "build_mount_shaft", "component": "Rod",
 "shaft": {"body": "F4.b0", "face": "F4:side0"},
 "hole": {"occurrence": "Block:1", "geometry": {"body": "F2.b0", "face": "F3:wall"},
          "point": [20, 203, 1]},
 "depth": 10, "joint": "revolute"}
```

- `component`: the component to mount (uid or name). A component mounted as a shaft already is mounted again: the edit (one undo step `Edit <name>`, the same joint edited), its `shaft` and `hole` kept from its record when left out, the other fields as given (their defaults when left out). A Build part or a component mounted on a profile is refused in words.
- `shaft`: the shaft's round face on the component (a cylinder face with the material inside; a hole's wall is refused in words). Its tip, the end that goes in, is the end its axis points to; `flip` takes the other end. Left out: the component's `shaft` mount frame (*Mount frames*: on its axis where it bears on the hole's rim, z towards its tip), refused in words when it has none.
- `hole`: `occurrence`, the path from the Build host to the hole's component (`""` for the host's own bodies); `geometry`, the hole's round wall (a cylinder face with the material outside) or its rim (a round edge); `point`, the click in the Build host's coordinates. A wall opens at the end past which its body has no material (probed one radius past each end of the wall on its axis, so that a drill point counts as closed): a blind hole from its open end; a hole open at both ends at the end nearer `point` (without it, the end its axis points to). A rim opens where it is, into the round wall of its diameter it bounds, else away from the flat face it lies on. A hole in the component mounted itself is refused in words. A hole's mount frame goes too, by its joint origin in `geometry` or by its name in `frame` ([Placing on a hole frame](../topics/placing-on-a-hole-frame.md)).
- `depth` (mm or a text with its unit): how far the tip goes into the hole past its mouth; 0, the default, puts the tip's end flush with the mouth; negative leaves it out by that much.
- `joint`: `revolute` (the default: the shaft turns freely about its axis) or `rigid`; `angle`, a rigid joint's turn about the axis (a number in radians, or a text with its unit).
- `clearance` (mm, 0.5 when left out): how much smaller than the hole the shaft may be without a warning.
- `series`: a mounted component, on a profile or as a shaft, whose operation the mount joins in the same undo step ([The mounts of one operation](../topics/the-mounts-of-one-operation.md)). A shaft that is in that operation already stays the one mount it is, one of another operation leaves that one. Another component is refused in words; the preview does not read it.
- `point` (top level): the preview's only, refused by the command.

The joint: side `a` on the shaft (the round edge at its tip, else a fixed frame there; with the shaft frame, that frame), side `b` on the hole (the round edge at its mouth, else a fixed frame there, in the hole component's coordinates), so that both follow their geometry's edits; `offset` the depth and `flip` set so that the tip's way points into the hole along its axis.

Warnings (answer `warnings`, in words; the mount is made): the shaft larger than the hole (`The shaft (Ø8 mm) is larger than the hole (Ø7.8 mm): it does not fit.`), smaller by more than the clearance (`The shaft (Ø8 mm) is 2 mm smaller than the hole (Ø10 mm), more than the clearance of 0.5 mm.`), deeper than a blind hole (`The shaft goes 5 mm deeper than the hole, which is 15 mm deep.`). With the shaft frame, its `diameter` (when it gives one) is the shaft's.

The record: the component's Build record (role `mounted`) keeps the joint and no `adds`, its `mount` the fields with `kind` `shaft` (`build_mounts`' `mount.kind`). `build_mounts` lists it, the timeline's mount cell holds its joint, `build_mount_dissolve` and `build_mount_remove` take it as any mount, also in an operation of several, where a shaft mounted again stays. `build_mount_edit` (and Build's edit of a mounted component) mounts it again with the fields given over its record's (`hole`, `flip`; a profile mount's field is refused in words: `a shaft mount is changed by its shaft, hole, depth, joint, angle, flip and clearance`). A repeat or a pattern of a shaft mount is refused in words. Replace Component of a shaft-mounted component needs no mount setup ([Replace Component of a Build part or a mounted component](../topics/mount-component.md#replace-component-of-a-build-part-or-a-mounted-component)). `build_mount_setup` refuses a round face, pointing here ([Mount setup](../topics/mount-component.md#mount-setup)).
