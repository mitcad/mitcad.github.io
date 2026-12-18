# `motion_link`

`add_feature` and `edit_feature` take the definition as it is (its offset as given, zero without one).

A feature definition of type `motion_link` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Motion links](../topics/motion-links.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `reverse` | value | mm |  |  | turns the follower the other way (a cam's follower rides it from the other side). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "a": {
      "joint": "F7",
      "motion": "rz"
    },
    "b": {
      "joint": "F8",
      "motion": "tx"
    },
    "coupling": {
      "radius": {
        "geometry": {
          "body": "F4.b0",
          "face": "F4:side(c1)"
        },
        "occurrence": "O2"
      },
      "type": "rack_pinion"
    },
    "offset": "d12",
    "type": "motion_link"
  }
}
```

## In the reference

```json
{"type": "motion_link", "a": {"joint": "F7", "motion": "rz"}, "b": {"joint": "F8", "motion": "tx"},
 "coupling": {"type": "rack_pinion",
              "radius": {"occurrence": "O2", "geometry": {"body": "F4.b0", "face": "F4:side(c1)"}}},
 "offset": "d12"}
```

| `coupling` | Fields | `b` follows `a` |
|---|---|---|
| `ratio` | `ratio` (unitless, not zero) | `b = ratio · a + offset` (mm or radians each) |
| `gear` | `ra`, `rb` (sizes), `internal` | two turns: `b = −(ra / rb) · a + offset` (`+` for an internal, ring gear) |
| `rack_pinion` | `radius` (a size) | a turn and a slide, either way round: the slide travels `radius` per radian |
| `screw` | `lead` (a size) | a turn and a slide (a cylindrical joint's own two, or a revolute joint and a slider): `lead` per turn |
| `cam` | `profile`, `follower`, `tip` | the follower rides the cam's profile (below) |

- **Sizes** (`ra`, `rb`, `radius`, `lead`, a roller's `radius`) are a value (a parameter, an expression or a number, mm; tooth counts work as sizes in proportion) or round geometry picked on an occurrence, a joint origin (`occurrence`, `geometry`): the radius of a cylindrical, conical or spherical face, a circular edge or a sketch circle or arc, found again on every recompute.
- `reverse` turns the follower the other way (a cam's follower rides it from the other side). `offset` (mm or an angle, as `b`'s motion) is added to the follower's value.
- **Joints:** `a` and `b` name joints (or as-built joints) of the link's component, or with `occurrence` of a flexible occurrence's component (Flexible subassemblies), and one of their free motions each; the two must differ (a screw may name one cylindrical joint's `rz` and `tz`). Gears couple two turns; a rack and pinion and a screw a turn and a slide.
- **Solving:** at its point of the timeline the link works out its relation and solves its two joints together with every joint, constraint and link sharing moving occurrences with them (one row `b − relation(a)`). A follower whose driver is driven (a position or a rest value, or followed from a driven motion) lets go of its own position; a driven follower whose driver is free drives the driver. `drive_joint` (and a study's keys) take away the positions of the motions linked to the ones they drive (through links), so the last driven motion drives; a cam's follower is not driven (refused: drive the cam). Drags move linked joints together; the degrees of freedom count the link (two gears on revolute joints: one). A contact of a contact set stops the whole linked motion (the linked joints move in each sample of Drive Joint, a drag, Animate Joint or a study). A free driving turn is known from the placements only within a turn: the solve takes the turn its follower says (a gear past half a turn keeps its mate).
- **Cam:** `a` is a revolute joint (the cam), `b` a slider (a translating follower) or a revolute joint (an oscillating one). `profile` is a joint origin on the side of `a` that turns: a planar face (its outer boundary) or curves of a sketch (`{"sketch": "F3", "curves": [...]}`: the profile they bound, the one sharing most of them, the largest with none). In the cam's fixed frame (the other side's frame) the profile lies square to the axis and turns by a's value. The follower's guide is the side of `b` on the part the cam turns against (else `b`'s own side `b`); a translating follower comes along its slide axis through its tip, from the side of the cam's axis its tip is on now; an oscillating one swings about its axis (along the cam's) from its arm pointing away from the cam's axis, toward the cam the way its arm is turned now. `follower`: `{"type": "knife"}` (default), `{"type": "roller", "radius": <size>}` or `{"type": "flat"}` (a sliding follower only). `tip`: the knife's point or the roller's centre on the follower (a joint origin; a roller picked by its round face is its own tip); without it a sliding follower's tip is its joint frame's origin; a swinging one needs it. Over one turn of the cam the follower stands where it first touches the profile (360 samples, followed sample by sample for a swinging one; a jump off the profile is refused), its value there with its tip where it is now along its line (or arm): it touches the cam, `offset` added. Between samples a monotone cubic.
- Failures name the link and the cause: a joint not in effect, a coupling that does not fit its motions, a size that is not positive, a profile not on the turning part, not flat or square to the axis, a follower that misses the cam.

| Command | Fields | Result |
|---|---|---|
| `add_motion_link` | `a`, `b` (`joint` by uid or name, `motion`), `coupling` (occurrences of picked geometry by uids or names), `reverse`, `offset`, `as_built` (default: true but for a cam), `name`, `component` | `uid`, `name`, `parameters`, `state`, `solved`; without `offset` and with `as_built`, the offset that keeps the joints where they are at the marker (b's value less what the relation gives for a's); undo step `Add MotionLink1` |

`add_feature` and `edit_feature` take the definition as it is (its offset as given, zero without one).

| Query | Fields | Result |
|---|---|---|
| `joints` |  | also `links`: per link `uid`, `name`, `component`, `coupling`, `a` and `b` (`joint`, `name`, `motion`), `reverse`, `status`, `error`, `state` (`placed`, `satisfied`, `failed`, `suppressed`), `solved` (b follows a at the marker), `ratio` (a linear coupling's b per a), `offset`, `values` (`a`, `b` at the marker), `moved` |
| `motion_link_offset` | `a`, `b`, `coupling`, `reverse`, `component` (as `add_motion_link`) | `offset`: what `as_built` would give (Motion Link's panel) |

The `.solidcraft` import maps the file's motion links onto these (.solidcraft import).
