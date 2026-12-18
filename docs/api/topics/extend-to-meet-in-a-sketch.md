# Extend to Meet in a sketch

`sketch.extend_to_meet` extends or shortens two curves to a point where they meet, so that they end in one shared corner point: two lines, a line and an arc, or two arcs. One undo step, `Extend to Meet in <sketch>`; the work step's kind is `extend_to_meet`, with both curves as `changed`.

| command | fields | result |
|---|---|---|
| `sketch.extend_to_meet` | `sketch`; `a`, `at_a` [x, y]; `b`, `at_b` [x, y]; `result` (a number, 0 by default) | the editing commands' fields, `joined` (the shared point), `results` (how many results there were), `result` (the one taken) |

```json
{"cmd": "sketch.extend_to_meet", "sketch": "F1", "a": "c3", "at_a": [2, 0],
 "b": "c4", "at_b": [20, 12]}
```

- **Where they can meet:** on the whole carriers, the endless line through a line's ends and the whole circle of an arc: two lines meet in one point, a line and an arc or two arcs in none, one (touching, within a millionth of the curves' size) or two.
- **What stays:** the part of each curve around its pick, as Trim reads a pick. A line's end on the meeting point's side of the pick moves there, extending or shortening the line. An arc whose circle meets the other curve on the arc moves the end on that side of the pick; at a point in the arc's gap it can reach it either way round, giving two results, the end nearer the pick first. A result that would leave a curve without length, or close an arc, is not one.
- **Which result:** the results are ordered by the sum of the distances from their meeting point to the two picks, nearest first; results at one point keep the order above. `result` takes one of them, counted round (so `result` 2 of two results is the first again): the application's Tab steps through them. The application's tool computes the same list for its preview.
- **One point:** a moving end that only this curve uses (and that is neither fixed nor projected) moves to the meeting point with its constraints and dimensions, which then measure the new place (as Extend's end does); an end shared with another curve stays with it, and the curve gets a new end. The two ends then become one point (Points that become one).
- **Constraints and dimensions keep their meaning:** a `length` or an `arc_length` of either curve takes the new value (a parameter with an expression or shared with another dimension keeps its value, and the solve then follows it); a `horizontal`, `vertical`, `parallel` or other constraint of the curve stays; a `midpoint` on either curve goes, since the middle moves. Curves that meet tangentially (a line touching an arc's circle, two touching circles) get a `tangent` between them when the sketch still solves with it.
- **Refused in words** (the message names no ids; its detail does for agents): one curve picked twice, a curve that is no line or arc, parallel lines, lines on one line, a line that misses an arc's circle, arcs whose circles do not reach each other or that share a centre, meeting points where a curve would shrink to nothing, and ends that already meet there.
