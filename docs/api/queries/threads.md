# `threads`

Lists the threads on the bodies (thread features and tapped holes) with their standards, sizes, diameters, pitches and the faces they are on; with `linked`, the cosmetic threads of linked bodies and library components instead.

A query of [Queries](../topics/queries.md). Asked as `{"query": "threads", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cosmetic` |  |  |  | no | (optional, false: only the cosmetic threads, the ones the view draws; a modelled thread is in the geometry, and its faces are not measured then) |
| `linked` |  |  |  | no | (optional, false: the cosmetic threads of linked bodies and library components instead of the design's own, The threads of linked bodies) with `bodies` (optional: of these bodies… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "cosmetic": true,
  "query": "threads"
}
```

```json
{
  "linked": true,
  "query": "threads"
}
```

## Result

threads on the bodies (thread features and tapped holes): `feature`, `name`, `body`, `face`, `standard`, `designation`, `class`, `right_handed`, `modeled`, `major_diameter`, `minor_diameter`, `pitch`, a multi-start thread's `starts` and `lead`, a tapped hole's thread along part of its wall its `depth` (mm from the hole's start: its offset and length, as the hole's callout gives it; the drawing sheet's hole callouts write it), and from the face `internal`, `radius`, `start`, `end` (points on the axis where the thread begins and ends; a cosmetic thread's end chamfers move them to where their cones meet the cylinder). A modelled thread whose crest lies on its face leaves pieces of the face between its grooves, and the face at the marker is measured. A modelled thread feature whose crest lies off its face (a class's diameters, a radial clearance) takes or covers all of the face along its part, leaving nothing of it (over the whole face) or only what lies outside the part, which does not show where the thread runs: it is listed with the face measured on the body before the feature, as long as the faces it made from it are on the body, and its end chamfers move `start` and `end` to where their cones meet the crest. A tapped hole's modelled thread whose crest lies off its wall (a radial clearance) is listed on the wall as the hole measured it before cutting the thread, as long as the thread's faces made from it are on the body. A tapped hole's cosmetic thread is listed on every copy of its wall too, whatever feature made the copy: a mirror or a pattern (of the hole, of faces or of bodies), a `move` with `copy` or a `derive` (so on a mirrored component's body too), through copies of copies (`F7:inst1(F3:hole0.wall)`): under the hole's `feature` with the copy's `body` and `face`, its size, class, hand and part as the hole's, measured on the copy's wall from the copy's start; a modelled one's copies are in the geometry and are not listed. A copy a pattern scales (a Size per Step's) is listed at the size it is built with: the size of the thread's series at or below its major diameter times the copy's factor (an M10 hole's copies at 90 %: M9x1.25, M8x1.25, M7x1), with that size's `designation`, diameters and `pitch`, a custom thread's major diameter times the factor at its pitch, named `<major>x<pitch>`; a thread with no size that small is not listed on that copy (the pattern makes no such copy of a hole). Copies that are not scaled are listed at the hole's size. Where a pattern steps the thread's length, its offset, its starts or a custom thread's major diameter or pitch for a copy of the hole, or a table pattern's row sets them, the copy is listed with those values, as its hole callout writes them. Every thread is listed where its body is after later moves and scales, at the size it has there ([The thread of a body scaled after it](../topics/the-thread-of-a-body-scaled-after-it.md)). A cosmetic thread feature is listed on the copies of its faces the same way (`F6:inst1(F4:side(c1))`): under the thread's `feature` with the copy's `body` and `face`, its size, class, hand, part and end chamfers as the thread's, measured on the copy from the copy's own end, for the copies of a mirror or pattern (a table pattern too, but for a row that leaves the thread out) whose features include the thread (or a mirror or pattern that does), of a mirror or pattern of bodies or faces after the thread, and of a `move` with `copy` or a `derive` after it (so on a mirrored component's body too), through copies of copies; a copy made without the thread (its feature mirrored alone, the body mirrored, moved or derived before the thread) is listed under no thread. A cosmetic thread feature that a pattern or mirror repeats alone is listed on each face it puts the thread on, a face at the place of the thread's own moved there (another hole of an earlier pattern of the plain hole), under the thread's `feature` with that face's `body` and `face`, and on the copies of those that a later mirror or pattern of bodies or faces makes. A copy that a thread feature threads itself (a hole's wall's too) is listed under that feature only, and so are the copies made of it after that feature. Copies are listed in the order of their names

## Also described in

- [The thread of a body scaled after it](../topics/the-thread-of-a-body-scaled-after-it.md)
- [Interference](../topics/interference.md)
- [Threaded joints in the interference check](../topics/threaded-joints-in-the-interference-check.md)
- [Interference over a motion](../topics/interference-over-a-motion.md)
- [Accepted overlaps](../topics/accepted-overlaps.md)
- [Feature definitions › Patterns › table_pattern](../topics/feature-definitions.md#table_pattern)
- [Feature definitions › Patterns › Fillets and chamfers among the features](../topics/feature-definitions.md#fillets-and-chamfers-among-the-features)
- [Feature definitions › Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides)
- [Feature definitions › thread](../topics/feature-definitions.md#thread)
- [Feature definitions › thread › Custom and multi-start threads, modelled trapezoidal threads](../topics/feature-definitions.md#custom-and-multi-start-threads-modelled-trapezoidal-threads)
- [Feature definitions › thread › Custom threads with a basis, a designation and a class](../topics/feature-definitions.md#custom-threads-with-a-basis-a-designation-and-a-class)
- [Feature definitions › thread › Thread depth and fade](../topics/feature-definitions.md#thread-depth-and-fade)
- [Feature definitions › thread › Thread undercuts from public tables](../topics/feature-definitions.md#thread-undercuts-from-public-tables)
- [Feature definitions › thread › A face at its crest](../topics/feature-definitions.md#a-face-at-its-crest)
- [Pulleys › pulley](../topics/pulleys.md#pulley)
- [Cosmetic taper pipe threads measured on their cone](../topics/cosmetic-taper-pipe-threads-measured-on-their-cone.md)
- [Cosmetic threads on a sheet shown flat](../topics/cosmetic-threads-on-a-sheet-shown-flat.md)
- [Tapped holes in a sheet laid flat by Unfold](../topics/tapped-holes-in-a-sheet-laid-flat-by-unfold.md)
- [Copies of a cosmetic taper pipe thread over the whole face](../topics/copies-of-a-cosmetic-taper-pipe-thread-over-the-whole-face.md)
- [Recognize Threads](../topics/recognize-threads.md)
