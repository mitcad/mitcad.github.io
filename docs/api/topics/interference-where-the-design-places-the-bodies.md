# Interference where the design places the bodies

The `interference` query, a kept interference check and the `analysis_shape` request `interference` check each body where the design places it, as `measure` and `assembly_path` do: a body of a component is moved by its occurrence's transform (nested occurrences' translations and rotations, a flexed joint's position) before the pairs are checked, so moving an occurrence moves its bodies in the check. A component placed twice is two bodies to check, also against each other: two placements of one body can overlap, also in a design with a single body definition.

What the check takes:

- no `bodies`: every placement of every body at the marker (the bodies the check took before, each where it is placed; a machined occurrence's pieces in place of the bodies they stand for);
- a body uid (`"F2.b0"`): every placement of that body; a body of a component placed nowhere is checked where it is made;
- `{"body": "F2.b0", "occurrence": "O1/O4"}`: that one placement (the path by ids or names, as `measure` takes it); an occurrence that does not place the body's component is refused, naming where it is placed.

A placement given twice (also once by its uid and once at an occurrence) is checked once; a kept check refuses such a list ("lists a body more than once"). `bodies` in the answer counts the placements checked. Each pair keeps `a`, `b` (body uids), `names` and `volume`; where a component places either body it adds `occurrences` (the two paths from the root by ids, `""` for a root body) and `occurrence_names` (the same by names), which tell two placements of one body apart. A design with only root bodies answers as before. The minimum volume and a model job's Cancel work as before; where one rigid motion places every body checked (a design whose bodies are all in one placed component, or all in the root) the bodies are checked where they are made, without moved copies.

A kept check stores a body picked at an occurrence as `{"body", "occurrence"}` (ids) and a plain body as its uid, so checks kept before read as they were. While a kept body's occurrence no longer places its component (the occurrence deleted) the body counts as gone ("one of its bodies is not in the design at the timeline marker"). Moving an occurrence to another parent rewrites the kept paths through it.

`analysis_shape` `interference` takes `a` and `b` as uids or `{"body", "occurrence"}` (a uid: its component's only placement) and gives their overlap in the design's coordinates, which the application draws as it is.

The application's Inspect › Interference sends each picked body with its occurrence, keeps it so in the check, shows each side of a pair with its occurrence's names, and draws each pair's overlap where the two placements meet.
