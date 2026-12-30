# `cope`

A coped end is cut to the outer surface of the member it meets, so that a tube sits on another tube.

A feature definition of type `cope` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Copes](../topics/copes.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `gap` |  |  |  |  | the room left for the weld, the same all round; left out, the one the end has, else 0. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "end": "b",
    "gap": 1,
    "member": "F9",
    "to": [
      "F5"
    ],
    "type": "cope"
  }
}
```

## In the reference

A coped end is cut to the outer surface of the member it meets, so that a tube sits on another tube. `build_edit`'s `joint` has the condition `cope`, for an end in a T, in an L (its members need not lie in one plane), and for one that passes beside the other member's axis:

```json
{"cmd": "build_edit", "component": "C4", "joint": {"end": "b", "condition": "cope", "gap": "1 mm"}}
```

- `gap`: the room left for the weld, the same all round; left out, the one the end has, else 0. `with`: the member it is cut to; left out, the one it is cut to now, else the nearest the end comes to.
- Round on round, round on square and square on round are cut at any angle from 5 degrees up and any offset at which they still touch. An open section (a beam, an angle) against an open one is cut to its real outline: the flanges are cut so that the web reaches the web.
- The end first reaches past the other member's middle: along sketch lines by the joint's condition `far_side`, which keeps it there when the lines move, else by the member's own length. Its miter goes.
- **It follows** both members: the cut is made anew where they stand whenever they move, turn or change size. The end keeps its frame and its face's name (`<F>:end_a`, `<F>:end_b`).
- **Several members coped at one member** near each other: each is cut to the ones before it, in the order of the frame's components, where they run into each other.
- Another condition takes the cope off, and so does removing the member it is cut to.

Refused in words: an end that comes to no member, or not to `with`; a slot profile or a part that is no profile; an end with an end cap or a plate; a profile tilted on its side; a member that cannot be made long enough.

The feature is `Cope<n>`, a feature of the coped member after the joints:

```json
{"type": "cope", "member": "F9", "end": "b", "to": ["F5"], "gap": 1}
```

`to` lists the derived parts it is cut to, the first the one it sits on, `links` where they all are seen.

`build_end_meets` gives each end its `cope`, null when it comes to no member: `components` (what it is or would be cut to), `coped`, `gap`, `angle` (between the two, radians) and `problem` (why it cannot be coped, in words, else null); its joint's `condition` is then `cope`. `build_parts` gives a member its `copes` (`{"a", "b"}`: `feature`, `to`, `gap`, `angle`). `build_cut_list` gives a coped member's row `coped` (`{"a", "b"}`: the angles, radians) and as its `length` the one to saw: the longest side.

**The template to wrap round the tube.** `cope_template` (`component`, `end`) unrolls the outside of a coped end flat: `points`, each the way round the tube and the height along it from the cut's lowest point, `around` (the length round the tube), `height`, `name`, `to`, `gap` and `angle`. On a cut sheet it is a part body with `coped` (`{"body": "F9.b0", "coped": "b"}`). It is drawn 1:1 with the cut as its upper edge, 20 mm of the tube behind it, a straight line along the tube at the cut's longest side and the member's name with its end (`Brace (end B)`); it prints and is written to DXF and SVG as the other parts. It takes no `face` and no marks. It follows the cope.
