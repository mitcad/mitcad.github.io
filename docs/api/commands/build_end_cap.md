# `build_end_cap`

Closes ends of profiles cut to length (tubes, bars, slot profiles) with plates of their outer sections, each cap a part of its own joined to its end; an end that has a cap has it changed. One undo step.

A command of [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps). Run as `{"cmd": "build_end_cap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `ends` | array of object |  |  | yes | The ends to cap: a BUILD part (uid or name; an end cap stands for its member's end) and its end |
| `thickness` | number or string | mm or rad |  | yes | The plate's thickness, greater than 0: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `chamfer` | number or string | mm or rad |  | no | The plate's corners chamfered, at least the section's corner round; left out or 0: none: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `direction` | one of `outward`, `inward` |  | `outward` | no | outward: the plate past the end; inward: the member cut back by the thickness and the plate in its place |
| `inset` | number or string | mm or rad |  | no | How far the plate is set in from the outside of the section; left out: flush: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `ratio` | number or string | mm or rad |  | no | Or the inset as a share of the thickness (0.2); not with inset: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "build_end_cap",
  "ends": [
    {
      "component": "C2",
      "end": "a"
    },
    {
      "component": "C2",
      "end": "b"
    }
  ],
  "thickness": 5
}
```

```json
{
  "chamfer": 6,
  "cmd": "build_end_cap",
  "direction": "inward",
  "ends": [
    {
      "component": "C2",
      "end": "b"
    }
  ],
  "inset": 1,
  "thickness": "5 mm"
}
```

## Result

caps (component, occurrence, member, end, name, designation, new), count; refusals in words (a mitered end, a part on the end, an inset or chamfer that does not fit). The build_end_caps query previews them and lists the caps. model_reference {"section": "End caps"}.

## Refusals and errors

- An inset that would split the outline into parts (across a waist narrower than twice the inset) or make a part of it vanish is refused in words, as is one that leaves nothing.
- A chamfer that leaves nothing of a side between two corners is refused.
- A section whose outline has no corner (round, oval, elliptical: its curves run on into each other) refuses a chamfer in words.
- **Refusals, in words.** A part that is no profile cut to length; an end that is mitered (an end cap goes on a square end: square it with Ends first; `build_edit`'s `ends` and `shared_mitre` refuse to miter an end that has a cap); an end another BUILD part is placed on (a library cap, a profile on its end); an inset that leaves nothing of the section, or that splits a closed section's outline into parts; a chamfer less than the corners' round, or one that leaves nothing of a straight or curved side; a chamfer of a section without corners (round, oval, elliptical); an inward cap as long as the member.
- The feature fails, in words, on a mitered end and on the refusals above when its values change.
- With `ends` and a `thickness` (and the other fields of `build_end_cap`) it also previews them without changing the design: `plates` (`component` and `end` of each member's end, `cap`: the cap there already or null, `outline`: the plate's points round its start face in the design's coordinates, arcs in short lines; `along`: the vector across its thickness; `size`, `thickness`, `area`, `disc`) and `problems` (`component`, `problem`: each refusal in words, with the member it is about).
- Result: caps (component, occurrence, member, end, name, designation, new), count; refusals in words (a mitered end, a part on the end, an inset or chamfer that does not fit).

## In the reference

An **end cap** (the app's End Cap) closes the open end of a profile cut to length (a steel tube, a bar, a slot profile) with a plate made of the member's section. Each cap is a BUILD part of its own: a component named `<member> End Cap` (role `end_cap`, no library source) whose body is an `end_cap` feature, joined to the member's end frame (`end_a`, `end_b`) by a rigid joint, flipped, so that it follows the member when it moves, its section when its size or row changes and its end when its length changes.

```json
{"cmd": "build_end_cap",
 "ends": [{"component": "C3", "end": "a"}, {"component": "C3", "end": "b"}],
 "thickness": "5 mm", "inset": "1 mm", "chamfer": "6 mm", "direction": "inward"}
```

| Field | Meaning |
|---|---|
| `ends` | The ends to cap: a BUILD part (uid or name) and its end, `a` or `b`. An end picked twice is capped once; an end cap named instead stands for its member's end |
| `thickness` | The plate's thickness, greater than 0 |
| `inset` | How far the plate is set in from the outside of the section (left out: flush) |
| `ratio` | Or the inset as a share of the thickness (`0.2` of 5 mm: 1 mm); not with `inset` |
| `chamfer` | The plate's corners chamfered by this much, at least the corners' round; left out or 0: none |
| `direction` | `outward` (the default): the plate past the end; `inward`: the member cut back by the thickness and the plate in its place |

The answer lists the `caps`: `component`, `occurrence`, `member`, `end`, `name`, `designation` and `new` (false for an end that had a cap: the cap there is changed, not doubled), and their `count`; one undo step, `End Cap <member>` (`End Caps x<n>` for several).

**The plate.** Its outline is the member's outer section as the geometry gives it, read from the member's end face (`<F>:end_a`, `<F>:end_b`) across the end frame's z. The face's boundary falls into loops; the one that encloses the most is its **outer loop**, the others are its holes. The section is **closed** when

- its outer loop is convex (it never turns inward), whatever holes the face has: a tube or a bar of a convex shape (square, rectangular, round, oval, elliptical, hexagonal, octagonal, or a convex section sketched by the user); or
- the face has exactly **one hole and it is the inside of a wall**: a hollow section of any outline, such as an L-, T- or star-shaped tube or a tube with a notch. The wall is the face's area over the mean of the two loops' lengths (exactly the wall of a tube whose inside is its outside offset); every point of the outer loop lies between 0.4 and 2.5 walls from the hole, and every point of the hole as far from the outer loop. A tube's corners stay inside that band (a sharp outer corner lies 1.41 walls from a sharp inner one), a slot profile's corners lie much further from its core bore.

Why not by convexity alone, or by the face alone: a solid section whose outline turns inward is, by its geometry, an angle, a channel or a beam (a solid L bar and an angle have the same end face), so the geometry cannot call it closed; a hole that is no wall's inside is a slot profile's core bore, and several holes are a slot profile's chambers. A hollow wall round one hole is what only a tube has.

- A **closed section** gets its outer loop. The inset offsets the loop inwards with the sketch offset's construction: its lines and arcs exactly (a corner round shrinks by the inset and a round smaller than the inset leaves a sharp corner; a corner that turns inward gets a round of the inset's radius about it), an ellipse or a spline as a spline within the sketch offset's tolerance. An inset that would split the outline into parts (across a waist narrower than twice the inset) or make a part of it vanish is refused in words, as is one that leaves nothing. A round tube or bar makes a disc.
- An **open section** (an angle, a channel, a beam, a slot profile, a solid section whose outline turns inward) gets the rectangle round the section with the round of each of its corners, a circular edge whose centre lies its radius in from both sides of the corner. The inset shrinks the rectangle on every side and the rounds by as much.

A chamfer cuts each corner of the outline that points outward:

- a corner between two straight sides rounded by an arc tangent to both, its legs the chamfer long from where the sides meet (45 degrees on a right-angled corner); the chamfer must be at least as long as a round reaches along the sides (its radius on a right-angled corner);
- every sharp corner, where the outline's curves meet with a tangent break: between two straight sides, a straight side and a curve (an arc, an ellipse's arc, a spline), or two curves. Its legs reach the chamfer's length from the corner in a straight line (on a curve, the chord from the corner); the curve keeps the rest of itself.

A corner that points inward (an L's inner corner) is left as it is: a chamfer there would add to the plate. A chamfer that leaves nothing of a side between two corners is refused. A section whose outline has no corner (round, oval, elliptical: its curves run on into each other) refuses a chamfer in words. The size the lists give (`Plate 40 x 40 x 5`, `width` and `height`) is that of the rectangle round the plate (a hexagon's across its corners and across its flats), the `area` the outline's own.

**Inward.** The member's derived part gets a `cut_back` at that end (`{"a": <value>, "b": <value>}`, [derived_part](../topics/build-profile-assemblies.md#derived_part)): its body stops that much short of z = 0 or L, cut square, the end faces still `<F>:end_a` and `<F>:end_b`; its length, frames and joints stay. The cap's thickness is that parameter (an expression of it), so the two are one value. The cut list lists the member that much shorter.

**Refusals, in words.** A part that is no profile cut to length; an end that is mitered (an end cap goes on a square end: square it with Ends first; `build_edit`'s `ends` and `shared_mitre` refuse to miter an end that has a cap); an end another BUILD part is placed on (a library cap, a profile on its end); an inset that leaves nothing of the section, or that splits a closed section's outline into parts; a chamfer less than the corners' round, or one that leaves nothing of a straight or curved side; a chamfer of a section without corners (round, oval, elliptical); an inward cap as long as the member.

**Removing.** A member's record lists its caps among what it `adds`: they go with it (`build_remove`). A cap removed alone gives an inward cap's member its length back.

**The `end_cap` feature.**

```json
{"type": "end_cap", "member": "F7", "end": "b", "thickness": "d30",
 "inset": 1, "chamfer": 6, "direction": "inward"}
```

`EndCap<n>`: the plate of a BUILD profile's derived part (`member`, in another component, before it in the timeline) at `end`, in that end frame's coordinates (x and y across the member, z out of the end; an outward plate from z = 0 to the thickness, an inward one from minus the thickness to 0). Its body is `<F>.b0`, faces `<F>:side(…)`, `<F>:start(…)` and `<F>:end(…)` as an extrusion's, its frame `<F>:mount(seat)` (z towards the member) the one the joint mates. The feature fails, in words, on a mitered end and on the refusals above when its values change.

The same feature on a **planar end face** of a body of its own component (`"face": {"body": "F4.b0", "face": "F4:end(…)"}` instead of `member` and `end`; the `.solidcraft` import's frame members' end caps): the plate lies on the face, z its outward normal, x along the face's longest straight edge, the section the face's boundary: its outer loop for a closed section, else the box of the boundary with its arcs' rounds, as above; it is a new body of the component, and an inward cap cuts the member's body back by the section's box.

**Queries.**

- `build_end_caps` lists the design's end `caps`: `component`, `feature`, `member`, `end`, `direction`, `thickness`, `inset`, `ratio`, `chamfer`, `designation`. With `ends` and a `thickness` (and the other fields of `build_end_cap`) it also previews them without changing the design: `plates` (`component` and `end` of each member's end, `cap`: the cap there already or null, `outline`: the plate's points round its start face in the design's coordinates, arcs in short lines; `along`: the vector across its thickness; `size`, `thickness`, `area`, `disc`) and `problems` (`component`, `problem`: each refusal in words, with the member it is about).
- `build_parts` gives a cap its `end_cap` (as `build_end_caps`' entries) and its plate as its `designation`, every part its `end_caps` (`{"a", "b"}`: the cap component or null), its `cut_back` (`{"a", "b"}`, mm or null) and `slotted` (a profile with slots, whose library's caps of its system come first).
- `build_cut_list` lists the plates apart, in `plates`: `designation` (`Plate 40 x 40 x 5`, a disc's `Plate D46.3 x 5`), `width`, `height`, `thickness`, `area` (mm²), `disc`, `material` (the members' species, if any), `quantity`, `mass` (each, kg, by the members' density), `components` and `members`; the caps are not among its `other` parts. The parts list (`parts_list`) gives each cap that designation, and the cap's body takes its member's material and look.

## Also described in

- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
