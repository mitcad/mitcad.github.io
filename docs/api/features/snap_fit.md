# `snap_fit`

A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out…

A feature definition of type `snap_fit` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Plastic part features › snap_fit](../topics/plastic-part-features.md#snap_fit).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F15.b0",
    "catch_depth": 1,
    "catch_length": 3,
    "face": "F15:top",
    "hook": [
      1,
      0,
      0
    ],
    "length": 15,
    "point": [
      20,
      20,
      4
    ],
    "thickness": 1.5,
    "type": "snap_fit",
    "width": 6
  }
}
```

## In the reference

```json
{"type": "snap_fit", "body": "F15.b0", "face": "F15:top", "point": [20, 20, 4],
 "hook": [1, 0, 0], "length": 15, "thickness": 1.5, "width": 6,
 "catch_depth": 1, "catch_length": 3}
```

A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out `catch_depth` towards `hook` (across the direction) over `catch_length` (shorter than the arm), a triangle from its foot out to the tip. Faces `side(c1)` … `side(c6)` round its side profile (c1 the arm's foot, c2 its face on the hook's side, c3 and c4 the catch, c5 the tip, c6 its back), its ends `start(…)` and `end(…)`. It can be patterned and mirrored, unless it has a `mating_face`.

It also takes these fields, each of them optional:

```json
{"type": "snap_fit", "body": "F8.b0", "face": "F8:top", "point": [420, 8, 4],
 "square_to": {"body": "F8.b0", "face": "F8:side1"}, "length": 15,
 "thickness": 1.5, "width": 6, "catch_depth": 1, "catch_length": 3,
 "rule": "F10", "mating_face": {"body": "F9.b0", "face": "F9:side3"}}
```

| Field | Meaning |
|---|---|
| `square_to` | in place of `hook` (one of the two is needed): a face `{"body", "face"}` the catch points square out of, its normal taken across the arm (a curved face's nearest to the arm); followed by its topological name |
| `flip` | true: the catch points the other way |
| `other_side` | true: the arm stands on the other side of the wall and grows away from it, against the direction; `point` stays on `face` |
| `fit_foot` | true: the foot reaches a curved or leaning wall everywhere across the width and the thickness; without it the foot is flat, as in snap fits saved before, and a strongly curved wall leaves a gap under its ends. The application writes it where the wall is not flat, for the other side and with a direction of its own |
| `rule` | a plastic rule before it: its clearance is the window's, and an arm (`thickness`) outside its walls is a warning |
| `mating_face` | a flat face `{"body", "face"}` of another body of the component, facing the catch and reached by it: the window the catch goes into is cut into that body |
| `window_through` | true: the window goes through the wall behind the face; else `catch_depth` and the clearance deep, from the face |
| `clearance` | round the catch on every side of the window: added on both sides of `catch_length` and of `width`, and to the depth; default the rule's, else 0 |

The foot is found by crossing lines along the arm with the body, a grid of them over the foot: the arm starts just below the lowest place of the wall under it. The window's walls are the feature's faces `side(c21)` … `side(c24)`, its bottom `end(…)`; a wall it splits gives bodies of the feature's own. The feature changes both bodies.

Refused in words, the face painted where one is the cause: neither `hook` nor `square_to`, or both; a `square_to` face that lies across the arm; a wall too curved or too thin for the foot, which would come out on its other side; a mating face that is not flat, is of the same body, does not face the catch or lies where the catch does not meet it. The catch itself must go into the face, inside the face's edges: a face parallel to the arm lies less than `catch_depth` from it, and on a leaning or turned face some part of the catch's triangle, across its `width`, passes through. A catch that only touches the face is refused, and neither `clearance`, the rule's nor `window_through` makes it longer. No body is changed then.
