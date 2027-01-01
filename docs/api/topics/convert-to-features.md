# Convert to Features

A placed library part (a [`derived_part`](../topics/build-profile-assemblies.md#derived_part), e.g. a BUILD timber member or profile, or a part linked with options) is made of its source evaluated with its configuration row and parameters; its section cannot be edited. `convert_derived_part` replaces it in its component with the source's own features, evaluated with the part's row and values, so that it can be edited like any other part, **with the assembly kept as it is**. One undo step, `Convert to Features`.

```json
{"cmd": "convert_derived_part", "component": "C3"}
{"cmd": "convert_derived_part", "feature": "F7", "check": true}
→ {"check": false, "component": "C3", "history": true,
   "features": [{"uid": "F21", "name": "Sketch4"}, {"uid": "F22", "name": "Extrude3"},
                {"uid": "F23", "name": "mount:end_a"}, ...],
   "bodies": {"F7.b0": "F22.b0"}, "rewritten": ["Joint2", "Constraint1", "Sketch5"]}
```

| Command | Fields | Result |
|---|---|---|
| `convert_derived_part` | `feature` (the `derived_part`) or `component` (the part's component: its derived part); `check` (default false: with true nothing changes, the answer says what it would make, or the refusal why not) | `check`, `component`, `features` (`uid`, `name` of each new feature, in timeline order), `history` (false: the source's bodies have no history, the part became a plain body), `bodies` (each body of the part and the body that took its place), `rewritten` (the features whose references were rewritten, by name) |

**What it makes**, at the part's place in the timeline:

- The source's features copied as Paste New copies them (new uids, the source's names as they are, as every history copy keeps them; the sketches keep their curve ids), evaluated with the part's row: the section sketch and its extrusion. The part's `parameters` stand for the source's parameters of the same names: the extrusion's distance is the very parameter the part's length was (a parameter a [`bound_length`](../topics/build-profile-assemblies.md#bound_length) drives keeps driving it). A copied feature's own parameter whose expression only names one of the part's own parameters gives its slot to that parameter; the part's other own parameters go to the first new feature that uses them. The row's other parameters come along as user parameters, as Paste New brings a design's.
- A mitred end (`ends`) as a construction plane at the end's angle and tilt (a plane at an angle through the long side's edge at the end; end B's moved along its normal by `L · cos(angle)` so that it follows the length) and a box on it that cuts away what is beyond, as the part's own cut; the angle stays the part's parameter. Joinery and rips (`cuts`) as a box cut each.
- Every `mount:<name>` joint origin of the source copied with its name: the component's own mount frames, at the same places, on the copied features.
- A source without a section to extrude (no extrusion: an imported part's base feature, primitives) becomes a plain body of the component (`history` false): one base feature holding the evaluated bodies, its faces `<base>:import(<j>)` in the bodies' face order, and its mount frames as fixed joint origins `mount:<name>` where they are.

**References follow, nothing is made again.** Every reference to the part's geometry in the design is rewritten in place: joints, assembly constraints, rigid groups, motion links, bound lengths, fasteners' joints, other components' sketch planes, projections, construction planes and paths, and what the design keeps besides features: annotations, drawings, CAM setups, analyses, image references, print plates, filament changes, comments, the directions and axes of explode view steps, the other BUILD parts' records and faces' appearances. A bare `<F>` (a comment on the part) becomes the feature of its first body; an asymmetric fillet's or chamfer's edges whose new names sort their faces the other way keep their sides (their set split and flipped, as Paste New does), and a flange whose length or width runs to one of the part's mount frames, which it reads as a point, reads the joint origin in its place as a point too and keeps its size (`to_point`, `from_point`: [picked sizes](../topics/feature-definitions.md#flange-sizes-from-picked-geometry)):

| The part's | Becomes |
|---|---|
| `<F>:part(<source face>)` | the copied feature's face of the same source name |
| `<F>:end_a`, `<F>:end_b` | the square end's face of the extrusion (its start or end), or the mitre box's `bottom` |
| `<F>:cut_a(<F>:<face>)`, `<F>:cut_b(...)`, `<F>:joint_<k>(...)` | that face of the end's or the joinery's box |
| `{"mount": "<F>:mount(<name>)"}` | the copied joint origin (`"F23"`), which is a plane, a line (its z axis) and a point (its origin) as the frame was: a construction axis or point, a Flex item's node or a Curve on Face's end on the frame stays, and so does a joint on a fixed point (`{"point": [x, y, z]}`) whose `direction` is along the frame |
| the part's link in a feature's `datum_links` (`{"<F>": {"source": "O1"}}`) | the same link for each joint origin the feature then names (`{"F23": {"source": "O1"}}`), so that a construction plane of another component on the part's frame stays where it was and follows the part; a link the feature used for no frame goes |
| `<F>.b<i>` | the copied features' i-th body |

A saved [Display State](../topics/display-states.md) keeps the light bulbs and the isolation of the part's bodies for the bodies that took their place, and a body's place in a construction set is that of the body it became. An appearance given to the part's feature ([`set_feature_appearance`](../topics/appearances-that-follow-a-features-faces.md)) goes to each new feature that makes or changes faces, before any the source gave them, so the faces it painted show it still. The part's feature in a selection set becomes the feature of its first body, as a comment on it does.

Joint values, limits, links and the solved placements stay as they were. A bound length may end at a joint origin as it ends at a part's frame (`to`: the plane through its origin across its z axis; `centre` and `through` measure the bodies of its component). The names of the part's bodies with the formulas they follow, their attributes, properties and flat patterns, their mass overrides (at one placement too; else the ones the part's design gives them) and their places in selection sets go to the bodies that took their place.

A step of an [explode view](../topics/exploded-views.md#explode-view-steps) that moves a body of the part moves the body that took its place, along and about the same geometry. A view isolated to a body of the part is isolated to the body it became, and a body the view does not pick (`set_selectable`) is still not picked, in each occurrence. A step whose direction or axis was already gone before the conversion does not refuse it: the step reports it as before.

**Refused, not half done.** The command changes nothing when:

- a reference names geometry of the part no new feature makes (a frame or face the source does not have): `Convert to Features: a joint would lose the part's geometry it is on: the part's features do not make it`, the part's face painted on hover, the feature and the name in the detail;
- a feature that built would fail, or an occurrence would move (more than 1e-6 mm), in the converted design: the failure's places, the names in the detail;
- the part is after the timeline marker or suppressed, its source is not in the design, its values break a rule of its source, or its source places bodies in components of its own;
- the part is one part of a library design of several parts: its design would make the other parts' bodies too.

**What is lost.** The component no longer follows its library: its BUILD record, its library record and its link (of a part linked with options) go, so library updates and configuration rows no longer change it, and the BUILD tools that need a member (spacing, fitting fasteners by section, Timber Frame membership, `build_edit`) no longer treat it as one; it is listed with the other parts. What its lists showed is kept as properties of the component in the `Library` set (source `library`): `Designation`, `Supplier`, `Part number`, `Material`, `Grade` (a member's), `Section` (`45 x 95 mm`) and `Length`; the parts list reads a stored `Designation` and `Supplier` for a component that is no library part. The cut list keeps its row as it was listed (the component's `listed`, saved with it: its row for itself, the section's area and its source's stock), counted with the part's quantity, and cuts its stock as before the conversion. A copy of the component made with `paste_new` keeps the row and the stock too, also when a body was moved into it and it is copied as its bodies. The component keeps the source's purchased items as the part's values gave them ([Purchased items of a design](../topics/purchased-items-of-a-design.md)). A source no derived part uses any more goes with the last one.
