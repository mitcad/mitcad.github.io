# `emboss`

Profiles of one sketch (a set, as an extrusion's; the glyphs of its texts bound regions too) raised from a face by `depth` (> 0) and joined, or with `"mode": "sink"` sunk into it and cut.

A feature definition of type `emboss` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › emboss](../topics/feature-definitions.md#emboss).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face` |  |  |  |  | a planar face: the profiles are extruded along the sketch normal from the face's plane (projected onto it when the planes are not parallel), out of the material or into it. |
| `face` |  |  |  |  | a cylindrical face: the profiles are wrapped onto the cylinder. |
| `face` |  |  |  |  | a conical face: the profiles are laid onto the cone by its development, the sketch laid against the cone along the generator under the sketch's origin. |
| `face` |  |  |  |  | any other face (a sphere, a torus, a B-spline or other free-form face), or any face with `"projection": true` or a `direction`: the profiles are projected onto the face along the sketch normal, or… |
| `participants` |  |  |  |  | the bodies joined or cut; empty for the face's body, or all bodies without a face. |
| `taper_angle` | value | rad |  |  | the walls tilted from where they stand without it (along the face's normals), an angle (a number in radians, or an expression such as `"10 deg"` or a parameter's name) strictly between -90 and 90… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "depth": 1,
    "face": {
      "body": "F2.b0",
      "face": "F2:side(c1)"
    },
    "mode": "raise",
    "participants": [],
    "profiles": [
      {
        "region": "r{t1.g0.c0}",
        "sketch": "F3"
      }
    ],
    "type": "emboss"
  }
}
```

## In the reference

```json
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{t1.g0.c0}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 1, "mode": "raise",
 "participants": []}
```

Profiles of one sketch (a set, as an extrusion's; the glyphs of its texts bound regions too) raised from a face by `depth` (> 0) and joined, or with `"mode": "sink"` sunk into it and cut.

- `face` a planar face: the profiles are extruded along the sketch normal from the face's plane (projected onto it when the planes are not parallel), out of the material or into it.
- `face` a cylindrical face: the profiles are wrapped onto the cylinder. The sketch plane must be parallel to the axis. A sketch point at distance `s` across the axis (from the line where the axis lies under the sketch) and `z` along it goes to the angle `s / r` about the axis, at `z`, from the radial direction towards the sketch plane (the sketch normal for a plane through the axis): lengths around the face are the sketch's, not projected ones. The profiles grow radially by `depth`: outwards on an outer face when raised, inwards when sunk; on a bore's wall the other way. A sink that reaches the axis, profiles wider than the circumference and a sketch across the axis fail.
- `face` a conical face: the profiles are laid onto the cone by its development, the sketch laid against the cone along the generator under the sketch's origin. With the sketch plane parallel to the axis, a sketch point at `s` across the axis and `t` along it (from the origin's height, towards where the cone widens) goes to the distance `hypot(s, t + ρ0)` from the apex along the generator turned `atan2(s, t + ρ0) / sin α` about the axis (α the half angle, ρ0 the slant distance of the origin's height): lengths, angles and areas on the cone are the sketch's. The profiles grow along the cone's normals by `depth` (the top a cone of the same angle), out of the material when raised; on a countersink's wall the other way. A sketch origin past the apex, profiles past the apex or around the cone, and a sink that reaches the axis fail.
- Wrap offsets: on a cylindrical or conical face, wrapped, `along_axis` (a length), `around_angle` and `rotation_angle` (angles: numbers in radians, or expressions such as `"90 deg"` or a parameter's name) move the profiles from where the sketch puts them, before they are wrapped (in Rust; the kernel gets the moved frame and regions). `along_axis` moves the sketch along the face's axis, counted towards +Z of the component, or towards +Y for an axis across Z, else +X (`counted`: the face's own axis may point either way; an extruded rod's cylinder has its axis against the extrusion); `around_angle` turns it about the axis, right-handed about that direction; `rotation_angle` turns the profiles in the sketch, counter-clockwise about the middle of their bounds, so that on the face they turn about their middle and keep their shape. On a cylinder the wrapped profiles move rigidly; on a cone the moved sketch's origin is where the development is laid against it, so Along Axis lays them at the new height. Each is left out when absent (0: the sketch's wrap; older files read as before) and written when given, 0 too. Values that are not numbers fail the feature, and given values that are not 0 fail it when the profiles are not wrapped (a planar face, a projection, no face): `Along Axis, Around and Rotation move only profiles wrapped onto a cylindrical or conical face`. `around_angle` and `rotation_angle` warn beyond one turn as other one-turn angles do.

```json
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 1,
 "along_axis": "lift", "around_angle": "90 deg", "rotation_angle": "90 deg"}
```

- `face` any other face (a sphere, a torus, a B-spline or other free-form face), or any face with `"projection": true` or a `direction`: the profiles are projected onto the face along the sketch normal, or along `direction` (a reference: an axis, a straight or circular edge, a sketch line, a face of revolution's axis, or a plane or planar face's normal; it must cross the sketch plane). Each projected region is raised from the face by `depth` along the face's normals (or sunk into it): its top is the region offset from the face, so it follows the face's curvature, and its walls stand along the normals on the region's boundary. The line through a sketch point along the direction may meet the face more than once (a sphere twice): each profile takes the part of the face nearest ahead of the sketch plane along the direction, else the nearest behind it. A profile that misses the face, falls partly off it or reaches past where the face turns away from the direction (a sphere's rim) fails the feature with an error that names its region (`the profile r{…} falls partly off face F1:side0 along the projection …`). The body's face is not changed in place: the tool is a new solid joined or cut as the other kinds are.

```json
{"type": "emboss", "profiles": [{"sketch": "F4", "region": "r{t1.g0.c0}"}],
 "face": {"body": "F1.b0", "face": "F1:side0"}, "depth": 1,
 "projection": true, "direction": {"body": "F1.b0", "edge": "E{…|…}"}}
```

`projection` is written only when true; a face that is neither planar, cylindrical nor conical needs neither it nor `direction`. Wrap (`projection` false) stays the default on a cylinder or cone: a projection there keeps the profiles' shape as seen along the direction, a wrap their lengths around the face.

- No `face`: from the sketch plane along its normal (raise) or against it (sink). `projection` and `direction` need a face.
- `participants`: the bodies joined or cut; empty for the face's body, or all bodies without a face. A raise that touches none, or a sink that cuts into none, fails.
- `taper_angle`: the walls tilted from where they stand without it (along the face's normals), an angle (a number in radians, or an expression such as `"10 deg"` or a parameter's name) strictly between -90 and 90 degrees, signed as an extrusion's taper: positive widens the profiles away from the face (the top, or a sink's floor, larger than the foot), negative narrows them. Left out when absent (0: walls along the normals; older files read as before) and written when given. Every kind of emboss takes it:
  - a planar face or no face: the extrusion's taper (a sketch plane not parallel to the face takes none, as an extrusion's start plane);
  - wrapped onto a cylinder or a cone: the top's boundary is the foot's moved within the top surface by `depth tan(taper)` along its normal there. Each wall is ruled between its edge on the foot and its moved edge (or that corner) on the top. A 10 x 10 square on a cylinder of radius 25 raised 45 is 28 around the axis and 10 along it at the top; at 10 degrees `28 + 2 * 45 tan(10 deg)` and `10 + 2 * 45 tan(10 deg)`;
  - projected: measured as the projection sees the profiles, the region moved so in the sketch plane by `depth tan(taper)`, projected onto the face and grown along its normals, the top that solid's far faces; the walls ruled between foot and top. A wrapped taper whose walls meet or vanish on the way (the top's moved loops collapse: a slot it closes, a narrow part it eats away) is built as an extrusion's taper of the profile laid out on the top's development, its topology events resolved as an extrusion's (a slot fills from where its walls meet), bent onto the surfaces: a point h up goes h / depth of the way from the foot to the top at its parameters. The foot and the top lie on the cylinders or cones; the walls keep their `side(<curve>)` names. One that closes the whole profile before the top is the emboss's own refusal, which says what to change: `the taper closes the whole profile before the emboss reaches its Depth; make the Depth smaller or the Taper Angle closer to zero`, the top's collapse naming the region in the error's detail (`the taper collapses the profile r{…}: …`; with how far the profile reaches where the flat taper tells it) and the foot's edges as its places (the square above at -10 degrees: 10 - 2 * 45 tan(10 deg) < 0 along the axis). The depth stays radial at any angle (the top on the radius of the face plus `depth`): a narrowing taper ends the feature only where nothing of the profile is left, as an extrusion's taper (GitHub mitcad/a triangle of 15 mm sides on a cylinder of radius 50 builds to 4.515 mm at -45 degrees and 8.047 mm at -30, where its top's inradius, stretched around the axis by (50 + depth) / 50, meets the move); one that cannot be built so fails with `the taper closes part of the profile on its way, and the geometry kernel could not build that; make the angle smaller`, the collapse in the error's detail, the foot's edges as its places. A projected taper on a curved face whose top collapses fails as before (on a plane it is an extrusion's taper).

```json
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 45, "taper_angle": "10 deg"}
```

Faces are named as an extrusion's: `side(<segment>)` the walls, `end(<region>)` the top of a raised profile or the floor of a sunk one, `start(<region>)` its foot on the face (inside the body after a raise). The `.solidcraft` import maps SolidCraft's emboss onto it (a deboss sinks), and the `.f3d` import the file's embosses (a negative depth sinks).

Emboss wraps flat sketch profiles; whole bodies (lofts, mirrors and combines too) are bent round an axis by `wrap_body` ([Wrap Body](../topics/wrap-body.md)).
