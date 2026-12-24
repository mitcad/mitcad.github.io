# `derived_part`

The first body of a placed part's component (named `Part<n>`).

A feature definition of type `derived_part` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [BUILD: profile assemblies › derived_part](../topics/build-profile-assemblies.md#derived_part).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "config": "M6",
    "ends": {
      "a": {
        "angle": "45 deg",
        "tilt": "x"
      },
      "b": {
        "angle": 0
      }
    },
    "operation": "new_body",
    "parameters": {
      "L": "d12"
    },
    "source": "S1",
    "type": "derived_part"
  }
}
```

## In the reference

```json
{"type": "derived_part", "source": "S1", "config": "M6",
 "parameters": {"L": "d12"},
 "ends": {"a": {"angle": "45 deg", "tilt": "x"}, "b": {"angle": 0}},
 "operation": "new_body"}
```

The first body of a placed part's component (named `Part<n>`). To make it, the model:

1. evaluates the source's design with the configuration row `config` (the source's default when left out) and `parameters` set ({the source's user parameter: a [value](../topics/values.md)}; a cut-to-length part always lists its length parameter); in a closed table an option in `parameters` chooses the row, with the row's other parameters ([Options of inserted components](../topics/options-of-inserted-components.md), "The rows of a closed table");
1. copies its visible bodies in (with `bodies`, only those);
1. cuts its ends.

A library part or a linked design inserted with options (`insert_component` with `parameters`) is a derived part too: its component is linked, `link.feature` the derived part, and the source's rules hold for its values ([Options of inserted components](../topics/options-of-inserted-components.md)).

- **Values** (`parameters`): each a number in the source parameter's unit (a length in mm, an angle in rad), a text (a text option's, `'Black'`) or any expression of the design's parameters. A value bound to the design's parameters is never moved by the source's rules; a constant the rules do not allow is moved, with a warning. A length outside the `build` block's limits is a warning of the feature (the BUILD commands refuse it).
- **Bodies** (`bodies`): only the source's bodies of these names, in the source's order: one part of a library design of several parts (linked-designs.md, *Library designs of several parts*); every visible body when left out. A body it names that the design does not show in the options chosen is a warning; when it shows none of them, the feature fails with that reason. Such a part also gives the frames of its design's joints, `<feature>:mount(joint.F12.a)`, on which a joint between two of its parts joins them.
- **Ends** (cut-to-length parts only):
  - `angle` is the cut's angle from square, from 0 up to (not including) 90°.
  - `tilt` is the section axis the cut turns about: `x` or `y` of the source's section, the cut leaning towards +y or +x; `-x` and `-y` lean the other way.
  - The length is the part's outer length, its long point. End A is cut at z = 0 and end B at z = L, each by the plane through the section's outermost edge on the long side (the side the cut leans away from, measured from the section's bounds, so an asymmetric section works too). The body never reaches past 0 and L; the short point is the section's width across the tilt × tan(angle) shorter (a 20 mm profile of 500 mm cut at 45°: 500 on the long side, 480 on the short one). The cuts only take material away; the frames stay those of the length itself.
  - The cut is made inside the feature, not as a cut feature of its own, so the cut list reads it from the definition.
  - `cut_back` (`{"a": <value>, "b": <value>}`): an inward end cap's thickness; the body stops that much short of the end, cut square (moved in from a miter's plane on a cut end), the length and the frames stay ([End caps](../topics/build-profile-assemblies.md#end-caps)).
- **Names.**
  - The bodies are `<feature>.b<i>`, in the source's order.
  - A face of the source is `<feature>:part(<the source's face name>)`.
  - The end faces are always `<feature>:end_a` and `<feature>:end_b`, cut or not, so a sketch or hole on an end stays on it when its mitre changes.
  - The source's names do not change with its parameters (a profile's side faces are named after its section's curves). So sketches, holes and cuts on the part keep their place when the length or a mitre changes.
  - The face in `part(...)` is named in the source's own ids: they are no features of the design (references to `F7:part(F2:side(c1))` depend on F7 only, and copies leave the inner name as it is).
  - A square end's faces are the source's planar faces at z = 0 facing −z (z = L facing +z); the faces of the kernel's other names are kept.
- **Frames.**
  - Every `mount:<name>` joint origin of the source becomes a frame of the feature, `<feature>:mount(<name>)`, moved with the part's parameters (`end_b` follows the length).
  - A joint origin's `geometry` may name one: `{"mount": "F7:mount(slot_x+_1)"}` ([Kinds and frames](../topics/joints.md#kinds-and-frames)). Its origin and axes are then the frame's, not a face's middle.
- **Editing.**
  - The component can be activated and given features like any other component: a sketch on `F7:part(...)` and a hole, a cut.
  - Paste New copies the derived part with its own `parameters`. Move to Component, of its bodies and of its occurrence (another parent), keeps it.
  - Convert to Features (`convert_derived_part`) replaces it with its source's own features, every reference to it rewritten ([Convert to Features](../topics/convert-to-features.md)).
  - Results are cached by the source's digest, the row, the parameters' values and the ends; they are not kept in the result store (the source is evaluated again when the design opens).
- **Look and material**. A part whose library's `build` block names a `material` takes, on its bodies, the appearance its source's bodies all show (the end grain on its ends) and its library's material: the one the source's bodies all name, else the block's species or product with its density for the part's row (planed spruce 28 x 45 x 1800 mm is `Spruce`, 0.45 g/cm³, 1.02 kg). See [Materials](../topics/materials.md), "A part placed from a library". A part without them gets them when the design opens.
