# `emboss`

Profiles of one sketch (a set, as an extrusion's; the glyphs of its texts bound regions too) raised from a face by `depth` and joined, or sunk into it and cut.

A feature definition of type `emboss` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › emboss](../topics/feature-definitions.md#emboss).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `depth` |  |  |  |  | a length greater than 0 (`the emboss depth must be greater than zero, got …`). |
| `mode` |  |  |  | no | `raise` (the default: out of the material, joined), `sink` (into the material, cut), `new_body` or `new_component` (raised as for `raise`, the raised shape made a body of its own, in a new component… |
| `participants` |  |  |  |  | the bodies joined or cut; empty for the face's body, or all bodies without a face. |
| `face` |  |  |  |  | the face the profiles are raised from; what happens depends on the face and on `projection`, `direction` and `more_faces` (below). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{t1.g0.c0}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 1, "mode": "raise",
 "participants": []}
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 1,
 "along_axis": "lift", "around_angle": "90 deg", "rotation_angle": "90 deg"}
{"type": "emboss", "profiles": [{"sketch": "F4", "region": "r{t1.g0.c0}"}],
 "face": {"body": "F1.b0", "face": "F1:side0"}, "depth": 1,
 "projection": true, "direction": {"body": "F1.b0", "edge": "E{…|…}"}}
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 45, "taper_angle": "10 deg"}
{"type": "emboss", "profiles": [{"sketch": "F4", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "more_faces": ["F2:side(c2)"],
 "depth": 1, "mode": "new_component"}
```

## In the reference

```json
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{t1.g0.c0}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 1, "mode": "raise",
 "participants": []}
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 1,
 "along_axis": "lift", "around_angle": "90 deg", "rotation_angle": "90 deg"}
{"type": "emboss", "profiles": [{"sketch": "F4", "region": "r{t1.g0.c0}"}],
 "face": {"body": "F1.b0", "face": "F1:side0"}, "depth": 1,
 "projection": true, "direction": {"body": "F1.b0", "edge": "E{…|…}"}}
{"type": "emboss", "profiles": [{"sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "depth": 45, "taper_angle": "10 deg"}
{"type": "emboss", "profiles": [{"sketch": "F4", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "more_faces": ["F2:side(c2)"],
 "depth": 1, "mode": "new_component"}
```

Profiles of one sketch (a set, as an extrusion's; the glyphs of its texts bound regions too) raised from a face by `depth` and joined, or sunk into it and cut. Emboss wraps or projects flat sketch profiles; whole bodies (lofts, mirrors and combines too) are bent round an axis by [wrap_body](../topics/feature-definitions.md#wrap_body).

- `depth`: a length greater than 0 (`the emboss depth must be greater than zero, got …`).
- `mode`: `raise` (the default: out of the material, joined), `sink` (into the material, cut), `new_body` or `new_component` (raised as for `raise`, the raised shape made a body of its own, in a new component for `new_component`; the face's body is left as it is, and participants are refused with them, as for any new body).
- `participants`: the bodies joined or cut; empty for the face's body, or all bodies without a face. A raise that touches none, or a sink that cuts into none, fails. A mesh body is refused as a participant and as the face's body ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).
- `face`: the face the profiles are raised from; what happens depends on the face and on `projection`, `direction` and `more_faces` (below).
- No `face`: from the sketch plane along its normal (raise) or against it (sink). `projection`, `direction` and `more_faces` need a face (`a projected emboss needs the face to project the profiles onto`).

Faces are named as an extrusion's: `side(<segment>)` the walls, `end(<region>)` the top of a raised profile or the floor of a sunk one, `start(<region>)` its foot on the face (inside the body after a raise). The tool is a new solid joined or cut as the other kinds are; the body's face is not changed in place.

#### Emboss on a planar face

The profiles are extruded along the sketch normal from the face's plane (projected onto it when the planes are not parallel), out of the material or into it.

#### Emboss wrapped onto a cylinder or a cone

Without `projection`, `direction` or `more_faces`, a cylindrical or conical `face` takes the profiles wrapped onto it. Wrap is the default there: a projection keeps the profiles' shape as seen along the direction, a wrap their lengths around the face.

- A cylindrical face: the sketch plane must be parallel to the axis (within 1e-6; `to wrap onto face …, the sketch plane must be parallel to the cylinder's axis`). A sketch point at distance `s` across the axis (from the line where the axis lies under the sketch) and `z` along it goes to the angle `s / r` about the axis, at `z`, from the radial direction towards the sketch plane (the sketch normal for a plane through the axis): lengths around the face are the sketch's, not projected ones. The profiles grow radially by `depth`: outwards on an outer face when raised, inwards when sunk; on a bore's wall the other way. A sink that reaches the axis (`the depth … mm reaches the axis of face …`), profiles wider than the circumference and a sketch across the axis fail.
- A conical face: the profiles are laid onto the cone by its development, the sketch laid against the cone along the generator under the sketch's origin. With the sketch plane parallel to the axis, a sketch point at `s` across the axis and `t` along it (from the origin's height, towards where the cone widens) goes to the distance `hypot(s, t + ρ0)` from the apex along the generator turned `atan2(s, t + ρ0) / sin α` about the axis (α the half angle, ρ0 the slant distance of the origin's height): lengths, angles and areas on the cone are the sketch's. With the sketch plane tangent to the cone (its normal within 1e-6 of the half angle from right angles to the axis, as the cone's normals are, such as a construction plane Tangent to the face), the plane is the development along the generator it touches: `s` runs round the cone across that generator and `t` along it (from the origin's height), so lengths along the generator and across it are the sketch's; a plane moved along such a plane's normal maps as that plane. The profiles grow along the cone's normals by `depth` (the top a cone of the same angle), out of the material when raised; on a countersink's wall the other way. A sketch origin past the apex (`to wrap onto face …, the sketch's origin must lie beside the cone, not beyond its apex`), profiles past the apex or around the cone, a sink that reaches the axis, and a sketch plane neither parallel to the axis nor tangent to the cone (`the sketch plane must be parallel to the cone's axis or tangent to the cone`) fail.

#### Wrap offsets

On a cylindrical or conical face, wrapped, `along_axis` (a length), `around_angle` and `rotation_angle` (angles: numbers in radians, or expressions such as `"90 deg"` or a parameter's name) move the profiles from where the sketch puts them, before they are wrapped (in Rust; the kernel gets the moved frame and regions).

- `along_axis` moves the sketch along the face's axis, counted towards +Z of the component, or towards +Y for an axis across Z, else +X (the face's own axis may point either way; an extruded rod's cylinder has its axis against the extrusion).
- `around_angle` turns it about the axis, right-handed about that direction.
- `rotation_angle` turns the profiles in the sketch, counter-clockwise about the middle of their bounds, so that on the face they turn about their middle and keep their shape.
- On a cylinder the wrapped profiles move rigidly; on a cone the moved sketch's origin is where the development is laid against it, so Along Axis lays them at the new height.
- Each is left out when absent (0: the sketch's wrap) and written when given, 0 too. Values that are not numbers fail the feature (`the wrap's offset … is not a number`), and given values that are not 0 fail it when the profiles are not wrapped (a planar face, a projection, no face): `Along Axis, Around and Rotation move only profiles wrapped onto a cylindrical or conical face`.
- `around_angle` and `rotation_angle` warn beyond one turn as other one-turn angles do.

#### Emboss by projection

`face` any other face (a sphere, a torus, a B-spline or other free-form face), or any face with `"projection": true`, a `direction` or `more_faces`: the profiles are projected onto the face along the sketch normal, or along `direction`.

- `direction`: a reference: an axis, a straight or circular edge, a sketch line, a face of revolution's axis, or a plane or planar face's normal; it must cross the sketch plane (`the projection direction: …`).
- `projection` is written only when true; a face that is neither planar, cylindrical nor conical needs neither it nor `direction`.
- Each projected region is raised from the face by `depth` along the face's normals (or sunk into it): its top is the region offset from the face, so it follows the face's curvature, and its walls stand along the normals on the region's boundary.
- The line through a sketch point along the direction may meet the face more than once (a sphere twice): each profile takes the part of the face nearest ahead of the sketch plane along the direction, else the nearest behind it.
- A profile that misses the face, falls partly off it or reaches past where the face turns away from the direction (a sphere's rim) fails the feature with an error that names its region (`the profile r{…} falls partly off face F1:side0 along the projection …`).

#### Emboss onto several faces

`more_faces`: further faces of the body of `face`, by name, which the profiles are projected onto together with `face`. The faces of one body share their edges, so a projected profile may cross the edges between them (the faces of a body revolved from a spline of several pieces): its piece of the faces runs on across them, and it is raised from them or sunk into them along each face's normals into one solid.

- `more_faces` implies the projection, as `direction` does: a wrap and a planar face take one face.
- Each face is listed once and comes from a feature before the emboss; a list without `face` is refused as a projection without a face. Left out when empty (one face).
- Each further face is followed as `face` is when the body changes.
- A profile is refused, named, only when it falls partly or wholly off all of the faces (`the profile r{…} falls partly off faces F2:side(c1), F2:side(c2) along the projection …`; the person reads `… falls partly off the faces …`, every face painted).

#### Emboss taper

`taper_angle`: the walls tilted from where they stand without it (along the face's normals), an angle (a number in radians, or an expression such as `"10 deg"` or a parameter's name) strictly between -90 and 90 degrees (`the emboss's taper angle must lie between -90 and 90 degrees, got … deg`), signed as an extrusion's taper: positive widens the profiles away from the face (the top, or a sink's floor, larger than the foot), negative narrows them. Left out when absent (0: walls along the normals) and written when given. Every kind of emboss takes it:

- a planar face or no face: the extrusion's taper (a sketch plane not parallel to the face takes none, as an extrusion's start plane);
- wrapped onto a cylinder or a cone: the top's boundary is the foot's moved within the top surface by `depth tan(taper)` along its normal there. Each wall is ruled between its edge on the foot and its moved edge (or that corner) on the top. A 10 x 10 square on a cylinder of radius 25 raised 45 is 28 around the axis and 10 along it at the top; at 10 degrees `28 + 2 * 45 tan(10 deg)` and `10 + 2 * 45 tan(10 deg)`;
- projected: measured as the projection sees the profiles, the region moved so in the sketch plane by `depth tan(taper)`, projected onto the face and grown along its normals, the top that solid's far faces; the walls ruled between foot and top. On a plane it is an extrusion's taper.

A wrapped taper whose walls meet or vanish on the way (the top's moved loops collapse: a slot it closes, a narrow part it eats away) is built as an extrusion's taper of the profile laid out on the top's development, its topology events resolved as an extrusion's (a slot fills from where its walls meet), bent onto the surfaces: a point h up goes h / depth of the way from the foot to the top at its parameters. The foot and the top lie on the cylinders or cones; the walls keep their `side(<curve>)` names. The depth stays radial at any angle (the top on the radius of the face plus `depth`): a narrowing taper ends the feature only where nothing of the profile is left, as an extrusion's taper (a triangle of 15 mm sides on a cylinder of radius 50 builds to 4.515 mm at -45 degrees and 8.047 mm at -30, where its top's inradius, stretched around the axis by (50 + depth) / 50, meets the move). Refused:

- a taper that closes the whole profile before the top: `the taper closes the whole profile before the emboss reaches its Depth; make the Depth smaller or the Taper Angle closer to zero`, the top's collapse naming the region in the error's detail (`the taper collapses the profile r{…}: …`; with how far the profile reaches where the flat taper tells it) and the foot's edges as its places (the square above at -10 degrees: 10 - 2 * 45 tan(10 deg) < 0 along the axis);
- one that cannot be built so: `the taper closes part of the profile on its way, and the geometry kernel could not build that; make the angle smaller`, the collapse in the error's detail, the foot's edges as its places.

A projected taper on a curved face whose top collapses fails (`the taper collapses the profile: its top has other edges than its foot`; `the tapered top of the profile could not be built`, `a tapered wall of the profile could not be built`).

#### Emboss on a sketch on a curved face

A sketch drawn on a cylindrical or conical face, or on a general cone or cylinder ([Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)), is embossed without a `face`: its profiles are raised or sunk on the sketch's face (`depth`, `mode`, `taper_angle`, and `along_axis`, `around_angle`, `rotation_angle` moving them on the face, as on a wrap). A `face`, `projection` or `direction` of its own is refused (`a sketch on a curved face is embossed on that face: no face, projection or direction of its own`).

On a general cone (straight lines through one point) or a general cylinder (parallel straight lines):

- **Taper.** The model moves each region's loops on the development of the face moved by the depth along its normals: the moved face is made of the same lines moved along their normals; across them the normal turns at the rate `nu` (per mm across a general cylinder's lines, per radian about a general cone's apex), so a sketch point `(x, y)` lies at `(x + h M(x), y)` on a moved general cylinder (`M` the integral of `nu`) and at `rho e(psi) + W(psi) - (0, rho0)` on a moved general cone (`W` `h` times the integral of `nu e'(psi)`). There the loops move by `depth tan(taper)` (outwards from the region: the outer loop grows, holes shrink), their corners where the moved neighbours meet (continued straight past their ends, or cut short), and come back to the face as curves on it. A wall then leans from the face's normal by the taper angle. Refused in words: a taper that closes part of the profiles (`the taper closes part of the profiles before their top: use a smaller depth or a taper angle closer to zero`; the events a cylinder's taper resolves are not resolved here) and a depth that folds the moved face over (`the depth is more than the face's bend allows where the profiles lie: …`).
- **Offsets.** `along_axis`, `around_angle` and `rotation_angle` move the profiles in the face's development: Rotation turns them about the middle of their bounds (counter-clockwise in the sketch), Along moves them along the sketch's y axis (the face's straight line through the sketch's origin, away from a cone's apex), Around turns them as on the cylinder or cone of revolution that fits the face best along that line (its normal turning at the face's rate `nu` there): on a general cylinder across the lines by `around / nu` (that cylinder's radius times the angle), on a general cone about the apex by `around sin(a)`, `a = acot(|nu|)` that cone's half angle, right-handed about its axis counted as Along Axis counts (towards +Z, else +Y, else +X). A face of revolution that only its lines make (a loft from a circle to a point on its axis) so turns them about its axis by the angle. A face flat along that line is refused: `the face is flat along its straight line through the sketch's origin, so there is no axis to turn the profiles about: leave Around at 0 and move them in the sketch`.

#### Emboss imports and tests

The `.solidcraft` import maps the file's embosses onto it (a deboss sinks), and the `.f3d` import the file's embosses (a negative depth sinks).
