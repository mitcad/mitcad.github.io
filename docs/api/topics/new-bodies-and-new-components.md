# New Bodies and New Components

An [extrude](../topics/feature-definitions.md#extrude) and a [revolve](../topics/feature-definitions.md#revolve) take two more operations, which make one of each selected area where `new_body` and `new_component` make one of what touches:

- `new_bodies`: a body of its own for each area. Areas that touch stay apart, each with its own walls on the border they share.
- `new_components`: a component of its own for each area, its body in it. Each is placed as `new_component` places its one and gets a free name (`Component1`, `Component2`, …).

```json
{"type": "extrude",
 "profiles": [{"sketch": "F1", "region": "r{c1}"}, {"sketch": "F1", "region": "r{c2}"}],
 "extent": {"type": "distance", "distance": 4}, "operation": "new_components"}
```

One feature makes all of them: one item of the timeline, one undo step. With one area they make what `new_body` and `new_component` make.

**What an area is.** A profile with its holes; a whole sketch text (one component holds its letters, and each separate solid of it, the dot of an i too, is a body); of `profile_curves` and `profile_edges` each area that the closed loops bound; of thin walls (`thin`) the walls of each profile, or of each run of picked curves or edges that join end to end. A body face as the profile is one area, and a surface has none: both refuse the two (`a body face is one area: choose New Body or New Component`). Every other feature that has an `operation` refuses them too (`only Extrude and Revolve have the operation New Bodies (new_bodies), one for each selected area: use New Body (new_body)`).

**Each area by itself.** Start, extents, tapers, Taper Edges, profile offset, wrap and thin walls act on each area as if it were the only one: with a taper two touching areas narrow each alone, and a `to_object` extent ends each where it meets the object. The bodies are not joined to each other or cut from each other, also where two of them overlap (an outward taper or offset, a revolve whose areas turn into each other). An area that cannot be made, or of which nothing is left, fails the feature (`one of the selected areas cannot be made: …`) with that area as its place. An area that is gone from the sketch warns as a missing profile does, and the others are made; one that a sketch change made a part of another selected area warns too (`a selected area is part of another selected area now and makes no body of its own`).

**Which body is whose.** Each area has a number: `area` in its entry of `profiles`, or, for picked curves and edges, a number for each pick in the definition's `areas`. The document gives them; a definition in a command leaves them out. A profile that an edit keeps keeps its number, wherever it is in the list and also when a sketch change gave its region another name. Its body keeps its uid and its component stays, with their names, materials, looks, joints and later features. A profile that is added makes a new body or component; one that is removed takes its own away. The numbers of removed areas are not used again (`next_area`). A profile that a line cuts in two stays one area: one body where the pieces touch, else a body for each piece, all in the one component.

The edit that removes a profile is refused while its component holds more than the feature made: `Component2 has features or occurrences of its own; delete them first, or keep its profile` (drawings likewise). Deleting one of the components takes its area out of the feature; deleting the feature takes all of them.

**Changing the operation.** The later features follow the bodies between all seven operations ([Features that follow an operation change](../topics/features-that-follow-an-operation-change.md)). A later feature that needs bodies which are now in two components stays where it was and says so. New Body edited to New Bodies keeps the uid of each body for the first of its areas.

**Copies.** A pattern or a mirror of the feature makes a body for each area of each copy, in the pattern's component.

**Answers.** `add_feature`, `edit_feature` and `preview` list the areas in `areas`, one row each: `area` (its number), `profiles` (`sketch`, `region`), `curves` (`sketch`, `curve`) or `edges` (`body`, `edge`), `bodies` (uids; none for an area the sketch has no more), and with `new_components` `component` and `occurrence`. The `timeline` query lists the components in `made_components`.

```json
{"uid": "F2", "areas": [
  {"area": 0, "profiles": [{"sketch": "F1", "region": "r{c1}"}], "bodies": ["F2.b0"], "component": "C1", "occurrence": "O1"},
  {"area": 1, "profiles": [{"sketch": "F1", "region": "r{c2}"}], "bodies": ["F2.b1"], "component": "C2", "occurrence": "O2"}]}
```
