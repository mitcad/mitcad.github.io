# Loft sections matched at their corners

A `loft` without `rails`, `matching` or a `centerline` finds for itself which points of its closed sections meet. The kernel's matching sends rays from each section's centre, which cannot work for a thin curved strip: its centre lies beside it. MitCad matches the sections at their corners instead where the centre of one of them lies outside it, or where the kernel's matching fails (`pair_at_corners`):

- A corner is a vertex where the section turns by more than one degree. The section with the fewest corners has every one of them matched; each other section as many of its own, in order round it, those that lie nearest and turn alike once the section is laid on its neighbour (plane on plane, centre on centre, each by its own length round). The sketches' axes, and how a rim is divided where it runs on smoothly, do not matter.
- A section with more corners keeps them: the others are cut as far along, so the loft has one more side there. Between corners the sections are related by arc length, so that the sides beside a cut which every section runs through smoothly are tangent along it.
- Sections of as many edges each, with their corners at the same places round them, loft edge for edge, of their own edges.
- It applies to solids and surfaces, sections of curves, end conditions, `ruled` and `closed`. Everything else is matched as before.

Where the kernel's matching fails and a section has no corner to match, the loft is refused: `the first profile and the second profile could not be matched with each other; add matching points to say which places on them meet, or choose profiles of a more similar shape` (`section` for a surface).
