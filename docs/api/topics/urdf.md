# URDF

`export` with `"format": "urdf"` (or a `.urdf` path) writes the design's mechanism as a URDF robot description for ROS 2. The MCP tool `model_export` and the Export dialog (*URDF robot for ROS 2 (\*.urdf)*) take it too.

**Fields:** `path`, `package` (the ROS package's name: lower-case letters, digits and single underscores, starting with a letter; by default the file's name made one, `My Arm.urdf` → `my_arm`), `refinement` (as the other mesh exports), `colors` (body uid or name: sRGB in [0, 1], over the appearances), `effort` (default 100: N·m on turns, N on slides) and `velocity` (default 1: rad/s, m/s), the limits URDF requires on `revolute` and `prismatic` joints. The package is the whole design at the marker: `bodies`, `coordinates`, `occurrence`, the print bed, slicer and animation fields are refused.

**Package:** a folder beside `path` named after the package:

- `urdf/<file name>.urdf`;
- `meshes/<link>_<body>.stl`: binary STL, metres, in the link's frame, referred to as `package://<package>/meshes/…`;
- `package.xml` (format 3) and `CMakeLists.txt` (ament_cmake) that install `urdf/` and `meshes/`, so the folder builds in a workspace as it is.

Lengths are metres, angles radians, masses kg and inertia kg·m².

**Links:** one per unit of the root component that moves as one: its top-level occurrences joined by rigid joints (as-built ones too) and rigid groups. The grounded occurrences and the root's own bodies are the base link `base_link`, whose frame is the design's origin; with neither, the first unit is the base, with a warning. Other links are named after their first occurrence (`Arm:1` → `Arm_1`), made unique and XML-safe. Each other link's frame is its parent joint's frame at joint value 0, and its visuals, collisions and inertial are written in it.

- Each shown body of a link is a `visual` and a `collision` with its mesh; the visual's `material` is the body's colour (`colors`, its appearance's base colour, an imported colour), none without one. Hidden and empty bodies are left out (`skipped`).
- The `inertial` combines the bodies' masses, centres and inertia as `properties` gives them (parallel axes), turned into the link's frame. Bodies without a material use the default material's density, counted in one warning. A link without bodies weighs 1e-6 kg (1e-9 kg·m²).

**Joints**, from the root component's joints in effect at the marker (suppressed ones and those after the marker are not), named after the joint features. The URDF joint's value is the MitCad joint's value: its zero is the MitCad joint's zero, its angle, offset and flip folded into the origins.

| MitCad | URDF |
|---|---|
| `rigid` | none: its sides are one link |
| `revolute` with `rz` limits | `revolute` (`lower`/`upper` from `min`/`max`) |
| `revolute` without limits | `continuous` |
| `slider` | `prismatic` along its slide axis; without limits ±1 m, with a warning |
| `cylindrical`, `pin_slot`, `planar`, `ball` | a chain of single-axis joints in the kind's motion order (`<joint>_tz`, `<joint>_rz`, …) through links `<joint>_1`, `<joint>_2` of 1e-6 kg; `planar` too, as kdl_parser makes URDF's own `planar` fixed |

A turn with one limit only gets half a turn on the other side, a slide 1 m, each with a warning.

- **Direction:** the tree grows from the base link. A joint whose `a` side is nearer the base is written reversed: parent and child swapped, the chain in reverse order and each axis negated, so that its value and limits stay the MitCad joint's.
- **Tree only:** a joint that would close a loop is left out with a warning that names it (the first joints found from the base, breadth first in timeline order, are kept); a unit no joint leads to from the base is fixed to the base where it is, with a warning. Joints of a constraint set and joints inside components are not written (warnings).

**Result:** `path`, `format` (`urdf`), `folder`, `package`, `urdf` (the file), `links`, `joints` (names, in the file's order), `meshes` (file names), `bodies` (uids written), `skipped`, `left_out` (`joint`, `name`) and `warnings` (in words).

With `check_existing: true`, if any planned output already exists, the command returns `path`, `format` and `existing_files` (their paths) without writing. The Export dialog uses this to ask before replacing any package files.

```json
{"cmd": "export", "path": "/work/arm.urdf", "refinement": "low"}
→ {"format": "urdf", "folder": "/work/arm", "package": "arm",
   "urdf": "/work/arm/urdf/arm.urdf", "links": ["base_link", "Arm_1"],
   "joints": ["Joint1"], "left_out": [], "warnings": []}
```
