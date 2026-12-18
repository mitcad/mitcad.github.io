# `build_mount_setup`

Gives a component of the design its mount setup for Mount Component: the flat face it lies on and its mount holes, picked on its bodies, stored as mount:<name> joint origins of the component (a face frame, and hole frames with their diameters). One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_setup", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component (uid or name) |
| `face` | object |  |  | yes | The flat face it lies on: {"body", "face"} of one of its bodies |
| `holes` | array of object |  |  | yes | Its mount holes on that face: each a round edge (its rim, {"body", "edge"}) or a hole's face ({"body", "face"}) |
| `name` | string |  |  | no | The face frame's name; left out: base (the holes are hole_1, hole_2, ...) |

## Example

```json
{
  "cmd": "build_mount_setup",
  "component": "Bracket",
  "face": {
    "body": "F2.b0",
    "face": "F2:bottom"
  },
  "holes": [
    {
      "body": "F2.b0",
      "face": "F3:side1"
    }
  ]
}
```

## Result

component, face (feature, name), holes (feature, name, diameter). Refusals in words: no bodies or only meshes, a face that is not flat, a hole not square to the face, a hole picked twice, a face name in use. The build_mount_holes query lists the face's holes. model_reference {"section": "Mount Component"}.

## Refusals and errors

- Refused in words, with nothing changed: a component without bodies or with meshes only (`... needs a model with a solid to be mounted: a STEP, IGES or BRep file or a MitCad design; a mesh (STL, OBJ, glTF, 3MF) has no faces and holes to mount by`), a face that is not flat, a pick off the component, a hole not square to the face, no hole, a hole twice, a face name its frames use already.
- `component`: a component of the design with its mount setup, by uid or name; its occurrence in the Build host that no joint places (one inserted at the origin) is the one placed, else a new one; a component mounted already is refused (repeat it, or mount a copy).
- Slot nut over no slot is refused.
- The profile's component must allow references to others and the component references from others (both by default); else it is refused in words.
- `build_mount_edit` (`component` and any of `build_mount`'s `at`, `across`, `rotate`, `flip`, `side`, `face`, `holes`, `hole` and `hardware`; another field is refused) does so for all of them, the fields left out kept.
- A replacement without a mount setup is refused in words (`<name> has no mount setup: pick the face it lies on and its mount holes, then replace again`), with nothing changed: the old component stays.
- Refusals in words: no bodies or only meshes, a face that is not flat, a hole not square to the face, a hole picked twice, a face name in use.

## In the reference

Build's Mount Component puts any component of the design (a bracket, a motor, a plate, a model inserted with Component from Web) on a profile's side by its **mount setup**, cuts its holes into the profile and, optionally, puts library screws in them. Everything it makes is ordinary design content: an occurrence placed by a joint, construction points, Hole features and fastener components, owned by the component's Build record (role `mounted`), as a connector owns its holes and fasteners.

**Mount setup.** `build_mount_setup` gives a component its mount face and holes, in the existing format: a `face` mount frame and `hole` mount frames with their `diameter` (`mount:<name>` joint origins, "Mount frames"):

```json
{"cmd": "build_mount_setup", "component": "Bracket",
 "face": {"body": "F3.b0", "face": "F3:bottom"},
 "holes": [{"body": "F3.b0", "edge": "E{...|...}"}, {"body": "F3.b0", "face": "F7:side(...)"}],
 "name": "base"}
```

- `face` is a flat face of the component's bodies (of a STEP assembly's too: each frame goes into the component whose body it is on); `holes` round edges (a rim) or hole faces (STEP B-spline cylinders count), each square to the face. A hole frame lies where the hole's axis meets the face, on the rim there when one is (else on a fixed frame), its z out of the component through the face as the face frame's; `name` (`base` when left out) names the face frame, the holes are `hole_1`, `hole_2`, ... The answer: `{component, face: {feature, name}, holes: [{feature, name, diameter}]}`, one undo step `Mount Setup of <name>`.
- Refused in words, with nothing changed: a component without bodies or with meshes only (`... needs a model with a solid to be mounted: a STEP, IGES or BRep file or a MitCad design; a mesh (STL, OBJ, glTF, 3MF) has no faces and holes to mount by`), a face that is not flat, a pick off the component, a hole not square to the face, no hole, a hole twice, a face name its frames use already.
- The query `build_mount_holes` (`component`, `face`, optional `like`, a hole pick) lists the holes of the face: the round hole faces whose axes cross it square and open on it, each once, with `centre` (the component's coordinates), `world` (where the component is first placed), `diameter`, `edge` (the rim on the face) and `face`; with `like`, those of its diameter (within 0.01 mm): picking one hole offers all holes of its size. `setup` says whether the component has its mount setup (a face frame and a hole frame with a diameter); without `face` only that, with no holes.
- A frame's `diameter` (mm, a number or a value of the parameters) is for `hole` and `shaft` frames only and above 0; `library check` reads and compares it, and Publish to Library writes it into `mounts` (*Mount frames*).

**Mounting.** `build_mount` (the query `build_mount_preview` takes the same fields and changes nothing):

```json
{"cmd": "build_mount", "component": "Bracket",
 "at": {"occurrence": "O2", "geometry": {"body": "F5.b0", "face": "..."},
        "point": [20, 0, 500], "offset": 100, "from": "a"},
 "across": 0, "rotate": "90 deg", "flip": false,
 "hole": {"kind": "tapped", "depth": "first_wall"},
 "hardware": {"screw": "iso4762", "washer": true},
 "repeat": {"count": 5, "distance": 150}}
```

- `component`: a component of the design with its mount setup, by uid or name; its occurrence in the Build host that no joint places (one inserted at the origin) is the one placed, else a new one; a component mounted already is refused (repeat it, or mount a copy). `face` (its face frame, the first when left out) and `holes` (its hole frames, all when left out) choose among its frames.
- `at`: the profile's side as Build's placements pick it (`occurrence` from the Build host, the side's face, the click), `offset` from `from` (`a`: the component's near face from end A; `b`: its far face from end B; `middle`: its middle from the profile's), or, without `offset`, the click (from end A). `side` names the side frame instead of the pick (a mount keeps it). A side with two or more slots takes the component centred across it; `across` (mm) moves it along the side's y. `rotate` turns it in quarter turns about the side's normal, `flip` end for end.
- The joint: a slider between the component's face frame and the side's frame, flipped (face to face), its slide bound to `from` as Build's side placements are (`build_edit` edits it; the assembly tools too), `angle` the turn, `x_offset`/`y_offset` the offset across.
- `hole`: `kind` `none`, `drill`, `tapped` or `slot_nut` (an extensible list; when left out a slot nut where the hole lies over a slot, as connectors' holes, else a drilled hole); a drilled hole's `diameter` (the ISO 273 normal clearance of the screw size the component's hole is a clearance of when left out: 5.5 is M5, a 5.5 mm hole), a tapped hole's `thread` (that size, its bore the thread's minor diameter D1, as the Hole command cuts it); `depth` `first_wall` (to where the hole's axis first leaves the profile's material), `through` or `distance` with `distance` (mm). Slot nut over no slot is refused.
- Per hole, in the profile's component, after the joint: a construction point (`coordinates` of the component's hole frame, 0, 0, 0) linked by its `datum_links` to the component's occurrence, and a Hole placed `at` that point with `plane` the profile's side frame (`{"mount": "F5:mount(slot_x+_1)"}`): it starts on the side's face, square to it, into the profile. Linked geometry reads the placements at its own place in the timeline, so the holes follow the component when its joint is edited or it is dragged. The profile's component must allow references to others and the component references from others (both by default); else it is refused in words.
- `hardware` (optional): `screw` `iso4762`, `iso4017` or `iso10642` of MitCad's component library (`library`, `url`, `rev` name another), `washer` (ISO 7089; none under a countersunk head), `nut` (ISO 4032 behind a drilled hole, its bearing face against the first wall's inside), `slot_nut` (a library part held by its `slot` frame, for Slot nut holes), `screw_part`/`washer_part` (another library's part, in the row given), `length` (mm). The length when left out: the component's wall at the hole (measured beside the hole, as connectors' walls are), the washer, then 1.5 d in a tapped hole, the slot nut's height, or the first wall and the nut behind a drilled hole, rounded up to the next of the standard lengths (`SCREW_LENGTHS`); a wall not found is a warning and no screw. Each piece is a fastener component on the hole frame, `added_by` the mounted component.
- `repeat` (K6): `count` mounts in all, each `distance` further along from the one before (towards end A from end B): the first the component itself, the others copies of it (Paste New), each its own component, joint, points, holes and hardware, their records' `set` the first; one undo step.
- The answer: `{component, occurrence, joint, points, holes, hardware, copies, warnings}`; the record's `mount` keeps the fields (without the click) to mount again. One undo step `Mount <name>`.

**Editing and keeping it up to date.**

- `build_edit` of a mounted component (`at.offset`, `at.from`, `rotate`, `flip`) mounts it again: its joint, points and holes edited in place (the same uids), its hardware made anew. `build_mount_edit` (`component` and any of `build_mount`'s `at`, `across`, `rotate`, `flip`, `side`, `face`, `holes`, `hole` and `hardware`; another field is refused) does so for all of them, the fields left out kept.
- A timeline step added after the mount that moves the component (a new joint, a Move feature) is not seen by its points. The query `build_mounts` lists the mounted components with their `mount`, `out_of_date` and the `message` in words; `build_mount_refresh` (`component`) moves its points and holes to the marker, after that step, one undo step `Bring the holes of <name> along`.
- `build_remove` of a mounted component takes its points, holes and hardware with it (as a connector's), and a joint on a frame of a component inside it.
- The Cut List lists its holes as the profile's machining (`at` the side frame of the Hole's placement); the linked points are not the profile's own features, so identical profiles stay grouped.
- `part_info` reads a mounted component's mount frames from its own joint origins (and those of the components it holds), so that Build's rules see it as a part.

**Replace (Build-aware).** After `replace_component` re-pointed what held the old component, a Build part's record moves to the replacement in the same undo step (the Replace's label), with what it added: a connector's holes and fasteners stay its own (the fasteners' `added_by` names the replacement). A mounted component's replacement that is a component of the design made later on the timeline is first followed by the mount: its joint, points and holes move, in their order, after the replacement's last feature, so that they can read its frames (left where they are when another feature before that place uses them; Replace then says what to move). A mounted component is mounted again by the replacement's mount setup: its points and holes on the same hole frames (else in their order) are edited in place, the same uids with new diameters; more holes are added; a point or hole no longer needed is deleted unless another feature uses it, else kept and reported in `warnings`; the screws are chosen again. A replacement without a mount setup is refused in words (`<name> has no mount setup: pick the face it lies on and its mount holes, then replace again`), with nothing changed: the old component stays.

## Also described in

- [Mount Component: a shaft into a hole › `build_mount_shaft`](../topics/mount-component-a-shaft-into-a-hole.md#build_mount_shaft)
- [Mount Component: slot nut, set edit, Replace set up later](../topics/mount-component-slot-nut-set-edit-replace-set-up-later.md)
- [Mount Component: slots, hidden frames, the preview's move](../topics/mount-component-slots-hidden-frames-the-previews-move.md)
- [Mount Component: a mount dissolved](../topics/mount-component-a-mount-dissolved.md)
